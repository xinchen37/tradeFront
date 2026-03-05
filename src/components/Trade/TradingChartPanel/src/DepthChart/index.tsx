import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Circle, Group, type KonvaNodeEvents, Layer, Path, Stage, Text } from 'react-konva';

import Box from '@mui/material/Box';

import { type IDepthItem, useDepthData } from '@/hooks/market/useDepthData';
import { useTradePerpSymbol } from '@/hooks/market/usePerpSymbol';
import { useGlobalData } from '@/stores/useGlobalData';
import { theme } from '@/theme/mui-theme';
import { Decimal, formatNumber } from '@/utils';

import ChartFloatTip from './ChartFloatTip';
import { ResizableContainer, type Size } from './ResizableContainer';

export interface Digits {
  // curPrice: number;
  /** x 轴精度 */
  fractionDigits?: number;
  /** y 轴精度 */
  qtyFractionDigits?: number;
}

export interface PathColor {
  stroke: string;
  fill: string;
}

export type DepthChartProps = {
  xScaleHeight?: number;
  yScaleWidth?: number;
  buyColor?: PathColor;
  sellColor?: PathColor;
};

type SideChartPoint = IDepthItem & {
  x: number;
  y: number;
  mirroredPrice: number;
};

type SidePath = {
  data: SideChartPoint[];
  path: string;
};

type MousePath = {
  left: SideChartPoint | null;
  right: SideChartPoint | null;
};

const HALF_SCALE_SIZE = 4;
const MIN_VISIBLE_COUNT = 10;
const DEFAULT_VISIBLE_COUNT = 20;

const Y_AXIS_UNITS = [
  { threshold: 1_000_000_000_000, suffix: 'T' },
  { threshold: 1_000_000_000, suffix: 'B' },
  { threshold: 1_000_000, suffix: 'M' },
  { threshold: 1_000, suffix: 'K' },
] as const;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const isValidDepthItem = (item: IDepthItem) =>
  Number.isFinite(item.price) &&
  Number.isFinite(item.quantity) &&
  Number(item.price) > 0 &&
  Number(item.quantity) >= 0;

const findNearestPoint = (points: SideChartPoint[], x: number): SideChartPoint | null => {
  if (!points.length) return null;
  let nearest = points[0];
  let minDistance = Math.abs(points[0].x - x);
  for (let i = 1; i < points.length; i += 1) {
    const distance = Math.abs(points[i].x - x);
    if (distance < minDistance) {
      minDistance = distance;
      nearest = points[i];
    }
  }
  return nearest;
};

const formatYAxisTick = (value: Decimal.Value, decimals: number): string => {
  const raw = Number(value);
  if (!Number.isFinite(raw)) return '--';

  const abs = Math.abs(raw);
  const unit = Y_AXIS_UNITS.find((item) => abs >= item.threshold);

  if (!unit) {
    return formatNumber(raw, {
      decimals,
      fixedDecimals: true,
      thousandsSeparator: '',
    });
  }

  const scaled = Decimal.div(raw, unit.threshold).toNumber();
  return `${formatNumber(scaled, {
    decimals,
    fixedDecimals: true,
    thousandsSeparator: '',
  })}${unit.suffix}`;
};

const buildSidePath = ({
  list,
  reverse,
  chartHeight,
  chartWidth,
  chartHalfWidth,
  curPrice,
  xScaleHalfRange,
  maxY,
  isPricedByUSD,
}: {
  list: IDepthItem[];
  reverse: boolean;
  chartHeight: number;
  chartWidth: number;
  chartHalfWidth: number;
  curPrice: number;
  xScaleHalfRange: number;
  maxY: number;
  isPricedByUSD: boolean;
}): SidePath | null => {
  if (!list.length || chartHeight <= 0 || chartWidth <= 0 || xScaleHalfRange <= 0 || maxY <= 0) {
    return null;
  }

  const ordered = reverse ? list : [...list].reverse();
  const points: SideChartPoint[] = [];
  let path = '';

  for (let index = 0; index < ordered.length; index += 1) {
    const point = ordered[index];
    const x = Number(
      Decimal.sub(point.price, curPrice)
        .div(xScaleHalfRange)
        .mul(chartHalfWidth)
        .add(chartHalfWidth)
        .toFixed(2),
    );

    const value = Number(isPricedByUSD ? point.totalPrice : point.totalQuantity);
    const safeValue = clamp(value, 0, maxY);
    const y = Number(Decimal.sub(1, Decimal.div(safeValue, maxY)).mul(chartHeight).toFixed(2));

    if (index === 0) {
      path += `M${x} ${chartHeight} V${y} `;
    } else if (index === ordered.length - 1) {
      path += `H${x} V${y} H${reverse ? -1 : chartWidth + 1} V${chartHeight} Z`;
    } else {
      path += `H${x} V${y} `;
    }

    points.push({
      ...point,
      x,
      y,
      mirroredPrice: Number(Decimal.mul(curPrice, 2).sub(point.price).toFixed(10)),
    });
  }

  return { data: points, path };
};

export default function DepthChart(props: DepthChartProps) {
  const {
    xScaleHeight: marginY = 25,
    yScaleWidth: minYAxisWidth = 65,
    buyColor = {
      fill: theme.palette.long.main + '33', // 0.4透明度
      stroke: theme.palette.long.main,
    },
    sellColor = {
      fill: theme.palette.short.main + '33', // 0.4透明度
      stroke: theme.palette.short.main,
    },
  } = { ...props };

  const { perpSymbolInfo } = useTradePerpSymbol();

  const { isPricedByUSD } = useGlobalData();

  const { depthData, midPrice: curPrice } = useDepthData();

  const maxVisibleCount = Math.max(depthData.asks.length, depthData.bids.length, MIN_VISIBLE_COUNT);

  const { fractionDigits = 2, qtyFractionDigits = 4 } = useMemo(() => {
    if (perpSymbolInfo) {
      return {
        fractionDigits: perpSymbolInfo.priceDecimal,
        qtyFractionDigits: isPricedByUSD
          ? perpSymbolInfo.priceDecimal
          : perpSymbolInfo.quantityDecimal,
      };
    } else {
      return {};
    }
  }, [perpSymbolInfo, isPricedByUSD]);

  const [wrapSize, setWrapSize] = useState<Size>({ width: 0, height: 0 });
  const [renderError, setRenderError] = useState<string | null>(null);

  // Track mouse updates by rAF to avoid high-frequency state churn from Konva events.
  const [mouseX, setMouseX] = useState<number | null>(null);
  const [mouseY, setMouseY] = useState<number | null>(null);
  const mouseFrameRef = useRef<number | null>(null);
  const latestMouseXRef = useRef(0);
  const latestMouseYRef = useRef(0);
  const [visibleCount, setVisibleCount] = useState(DEFAULT_VISIBLE_COUNT);

  const chartHeight = Math.max(wrapSize.height - marginY, 0);

  const safeDepthData = useMemo(
    () => ({
      bids: depthData.bids.filter(isValidDepthItem),
      asks: depthData.asks.filter(isValidDepthItem),
    }),
    [depthData],
  );

  /**
   * 图中可见数据
   */
  const visibleBids = useMemo(() => {
    return safeDepthData.bids.slice(0, visibleCount);
  }, [safeDepthData.bids, visibleCount]);

  const visibleAsks = useMemo(() => {
    return safeDepthData.asks.slice(-visibleCount);
  }, [safeDepthData.asks, visibleCount]);

  /**
   * y轴 最大值
   */
  const maxY = useMemo(() => {
    const max = Number(
      isPricedByUSD
        ? Decimal.max(visibleBids.at(-1)?.totalPrice ?? 0, visibleAsks.at(0)?.totalPrice ?? 0)
        : Decimal.max(
            visibleBids.at(-1)?.totalQuantity ?? 0,
            visibleAsks.at(0)?.totalQuantity ?? 0,
          ),
    );
    if (!Number.isFinite(max) || max <= 0) return 0;
    return Number(Decimal.mul(max, 1.5).toFixed(10));
  }, [visibleBids, visibleAsks, isPricedByUSD]);

  /**
   * Y 轴宽度根据当前展示数值动态扩展，避免标签被截断
   */
  const yAxisWidth = useMemo(() => {
    const candidates = [0, 0.25, 0.5, 0.75, 1].map((ratio) => Number(Decimal.mul(maxY, ratio)));
    const maxTextLength = candidates.reduce((max, value) => {
      const text = formatYAxisTick(value, qtyFractionDigits);
      return Math.max(max, text.length);
    }, 0);
    const estimatedWidth = maxTextLength * 8 + 16;
    return Math.max(minYAxisWidth, estimatedWidth);
  }, [maxY, minYAxisWidth, qtyFractionDigits]);

  const chartWidth = Math.max(wrapSize.width - yAxisWidth, 0);
  const chartHalfWidth = chartWidth / 2;
  const canRenderChart = chartWidth > 0 && chartHeight > 0;

  const xScaleHalfRange = useMemo(() => {
    let halfRange = 0;

    if (visibleBids.length) {
      halfRange = Math.max(halfRange, Math.abs(curPrice - visibleBids.at(-1)!.price));
    }
    if (visibleAsks.length) {
      halfRange = Math.max(halfRange, Math.abs(visibleAsks.at(0)!.price - curPrice));
    }
    return Number(Decimal.mul(halfRange, 1.05).toFixed(10));
  }, [visibleBids, visibleAsks, curPrice]);

  const xScale = useMemo(() => {
    if (!curPrice || xScaleHalfRange <= 0) return [];
    const interval = xScaleHalfRange / HALF_SCALE_SIZE;

    const buyScales = Array.from({ length: HALF_SCALE_SIZE - 1 }).map((_, i) => {
      return interval ? curPrice - (HALF_SCALE_SIZE - i - 1) * interval : 0;
    });
    const sellScales = Array.from({ length: HALF_SCALE_SIZE - 1 }).map((_, i) => {
      return interval ? curPrice + interval * (i + 1) : 0;
    });
    return [...buyScales, curPrice, ...sellScales];
  }, [xScaleHalfRange, curPrice]);

  const yScale = useMemo(() => {
    const size = 10;
    if (maxY <= 0 || chartHeight <= 0) return [];
    const interval = Decimal.div(maxY, size);
    const singleScaleHeight = chartHeight / size;
    return Array.from({ length: size })
      .map((_, i) => {
        const curYScale = Decimal.mul(interval, i);
        const scaleHeight = singleScaleHeight * i;
        const y = Number((chartHeight - scaleHeight).toFixed(qtyFractionDigits));
        return {
          y,
          curYScale,
        };
      })
      .filter((i) => i.curYScale.gt(0));
  }, [maxY, chartHeight, qtyFractionDigits]);

  const calculatedData = useMemo(() => {
    try {
      if (!canRenderChart || !curPrice || !xScaleHalfRange || !maxY) {
        return { bids: null, asks: null };
      }

      return {
        bids: buildSidePath({
          list: visibleBids,
          reverse: true,
          chartHeight,
          chartWidth,
          chartHalfWidth,
          curPrice,
          xScaleHalfRange,
          maxY,
          isPricedByUSD,
        }),
        asks: buildSidePath({
          list: visibleAsks,
          reverse: false,
          chartHeight,
          chartWidth,
          chartHalfWidth,
          curPrice,
          xScaleHalfRange,
          maxY,
          isPricedByUSD,
        }),
      };
    } catch {
      return { bids: null, asks: null };
    }
  }, [
    canRenderChart,
    visibleBids,
    visibleAsks,
    chartWidth,
    chartHeight,
    chartHalfWidth,
    curPrice,
    maxY,
    xScaleHalfRange,
    isPricedByUSD,
  ]);

  useEffect(() => {
    if (calculatedData.bids || calculatedData.asks) {
      setRenderError(null);
      return;
    }
    if (!safeDepthData.bids.length && !safeDepthData.asks.length) {
      setRenderError('暂无深度数据');
      return;
    }
    setRenderError('深度图渲染异常');
  }, [calculatedData, safeDepthData]);

  const mousePath = useMemo<MousePath | null>(() => {
    if (mouseX === null || !canRenderChart) return null;
    const limitedMouseX = clamp(mouseX, 0, chartWidth);
    const mouseXToHalf = Math.abs(limitedMouseX - chartHalfWidth);

    const [leftX, rightX] =
      limitedMouseX > chartHalfWidth
        ? [chartHalfWidth - mouseXToHalf, limitedMouseX]
        : [limitedMouseX, chartHalfWidth + mouseXToHalf];

    const left = findNearestPoint(calculatedData.bids?.data ?? [], leftX);
    const right = findNearestPoint(calculatedData.asks?.data ?? [], rightX);

    if (!left && !right) return null;

    const leftDistance = left ? Math.abs(left.x - leftX) : Number.POSITIVE_INFINITY;
    const rightDistance = right ? Math.abs(right.x - rightX) : Number.POSITIVE_INFINITY;

    if (leftDistance <= rightDistance) {
      if (!left) return { left: null, right };
      const mirroredX = chartHalfWidth + (chartHalfWidth - left.x);
      return {
        left,
        right: right ? { ...right, x: mirroredX, price: left.mirroredPrice } : null,
      };
    }

    if (!right) return { left, right: null };
    const mirroredX = chartHalfWidth - (right.x - chartHalfWidth);
    return {
      left: left ? { ...left, x: mirroredX, price: right.mirroredPrice } : null,
      right,
    };
  }, [
    canRenderChart,
    chartHalfWidth,
    calculatedData.asks,
    calculatedData.bids,
    chartWidth,
    mouseX,
  ]);

  const isMouseInPlotArea = useMemo(() => {
    if (mouseX === null || mouseY === null) return false;
    return mouseX >= 0 && mouseX <= chartWidth && mouseY >= 0 && mouseY <= chartHeight;
  }, [mouseX, mouseY, chartWidth, chartHeight]);
  const shouldShowCursorOverlay = isMouseInPlotArea;

  const handleMouseMove = useCallback<NonNullable<KonvaNodeEvents['onMouseMove']>>(
    (event) => {
      event.evt.preventDefault();
      latestMouseXRef.current = event.evt.offsetX;
      latestMouseYRef.current = event.evt.offsetY;

      if (mouseFrameRef.current !== null) return;
      mouseFrameRef.current = requestAnimationFrame(() => {
        mouseFrameRef.current = null;
        setMouseX(latestMouseXRef.current);
        setMouseY(latestMouseYRef.current);
      });
    },
    [setMouseX, setMouseY],
  );

  const handleWheel = useCallback<NonNullable<KonvaNodeEvents['onWheel']>>(
    (event) => {
      event.evt.preventDefault();
      const isUp = event.evt.deltaY > 0;
      setVisibleCount((count) =>
        isUp
          ? Math.min(count + 2, maxVisibleCount)
          : Math.max(count - 2, Math.min(MIN_VISIBLE_COUNT, maxVisibleCount)),
      );
    },
    [maxVisibleCount],
  );

  useEffect(() => {
    setVisibleCount((current) =>
      clamp(
        current || DEFAULT_VISIBLE_COUNT,
        Math.min(MIN_VISIBLE_COUNT, maxVisibleCount),
        maxVisibleCount,
      ),
    );
  }, [maxVisibleCount]);

  useEffect(
    () => () => {
      if (mouseFrameRef.current !== null) {
        cancelAnimationFrame(mouseFrameRef.current);
        mouseFrameRef.current = null;
      }
    },
    [],
  );

  return (
    <ResizableContainer onChange={setWrapSize} className="relative h-full w-full">
      <Stage
        width={wrapSize.width}
        height={wrapSize.height}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          setMouseX(null);
          setMouseY(null);
        }}
        onWheel={handleWheel}
      >
        <Layer>
          {!canRenderChart ? null : (
            <>
              {calculatedData.bids && (
                <Path
                  data={calculatedData.bids.path}
                  fill={buyColor.fill}
                  stroke={buyColor.stroke}
                  strokeWidth={1}
                />
              )}
              {calculatedData.asks && (
                <Path
                  data={calculatedData.asks.path}
                  fill={sellColor.fill}
                  stroke={sellColor.stroke}
                  strokeWidth={1}
                />
              )}

              <Path
                data={`M${chartHalfWidth} 0 L${chartHalfWidth} ${chartHeight}`}
                stroke={theme.palette.layer.dark}
                // stroke={theme.palette.primary.main}
                strokeWidth={1}
              />
              {shouldShowCursorOverlay && mousePath?.left && (
                <Group>
                  <Path
                    data={`M0 ${mousePath.left.y} L${chartHalfWidth} ${mousePath.left.y}`}
                    stroke={buyColor.stroke}
                    dash={[2, 4]}
                    strokeWidth={0.5}
                  />
                  <Path
                    data={`M${mousePath.left.x} 0 L${mousePath.left.x} ${chartHeight}`}
                    stroke={buyColor.stroke}
                    dash={[2, 4]}
                    strokeWidth={0.5}
                  />
                  <Path
                    data={`M0 0 H${mousePath.left.x} V${chartHeight} H0 Z`}
                    fill={'#00000020'}
                  />
                  <Circle
                    x={mousePath.left.x}
                    y={mousePath.left.y}
                    radius={3}
                    fill={buyColor.stroke}
                  />
                </Group>
              )}
              {shouldShowCursorOverlay && mousePath?.right && (
                <Group>
                  <Path
                    data={`M${chartHalfWidth} ${mousePath.right.y} L${chartWidth} ${mousePath.right.y}`}
                    stroke={sellColor.stroke}
                    dash={[2, 4]}
                    strokeWidth={0.5}
                  />
                  <Path
                    data={`M${mousePath.right.x} 0 L${mousePath.right.x} ${chartHeight}`}
                    stroke={sellColor.stroke}
                    dash={[2, 4]}
                    strokeWidth={0.5}
                  />
                  <Path
                    data={`M${mousePath.right.x} 0 H${chartWidth} V${chartHeight} H${mousePath.right.x} Z`}
                    fill={'#00000020'}
                  />
                  <Circle
                    x={mousePath.right.x}
                    y={mousePath.right.y}
                    radius={3}
                    fill={sellColor.stroke}
                  />
                </Group>
              )}
              <>
                <Path
                  data={`M0 ${chartHeight} L${chartWidth + yAxisWidth} ${chartHeight} L${chartWidth + yAxisWidth} ${
                    chartHeight + marginY
                  } L${0} ${chartHeight + marginY} Z`}
                  fill={theme.palette.background.default}
                />
                {xScale.map((v, i) => (
                  <Group key={i}>
                    {v > 0 ? (
                      <>
                        <Path
                          stroke={theme.palette.text.secondary}
                          strokeWidth={1}
                          data={`M${(chartWidth / (HALF_SCALE_SIZE * 2)) * (i + 1)} ${chartHeight} L${
                            (chartWidth / (HALF_SCALE_SIZE * 2)) * (i + 1)
                          } ${chartHeight + 4} Z`}
                        />
                        <Text
                          text={v.toFixed(fractionDigits)}
                          fill={theme.palette.text.secondary}
                          fontSize={12}
                          x={(chartWidth / (HALF_SCALE_SIZE * 2)) * (i + 1)}
                          y={chartHeight + 4 + 2}
                          width={chartWidth / (HALF_SCALE_SIZE * 2)}
                          align="center"
                          offsetX={chartWidth / (HALF_SCALE_SIZE * 4)}
                        />
                      </>
                    ) : null}
                  </Group>
                ))}
              </>

              <>
                <Path
                  data={`M${chartWidth} 0 L${chartWidth + yAxisWidth} 0 L${
                    chartWidth + yAxisWidth
                  } ${chartHeight} L${chartWidth} ${chartHeight} Z`}
                  fill={theme.palette.background.default}
                />
                {yScale.map((v, i) => (
                  <Group key={i}>
                    <Path
                      data={`M${chartWidth} ${v.y} L${chartWidth + 4} ${v.y} Z`}
                      stroke={theme.palette.text.secondary}
                      strokeWidth={1}
                    />
                    <Text
                      text={formatYAxisTick(v.curYScale, qtyFractionDigits)}
                      fill={theme.palette.text.secondary}
                      fontSize={12}
                      x={chartWidth + 2 + 2}
                      y={+v.y - 5}
                      verticalAlign="middle"
                    />
                  </Group>
                ))}
              </>
            </>
          )}

          {renderError ? (
            <Text
              text={renderError}
              fill={theme.palette.text.secondary}
              fontSize={13}
              x={16}
              y={16}
            />
          ) : null}
        </Layer>
      </Stage>
      <Box className="pointer-events-none absolute inset-0">
        {shouldShowCursorOverlay && mousePath?.left && (
          <ChartFloatTip
            style={{ top: mousePath.left.y, left: mousePath.left.x }}
            className={
              Math.abs(mousePath.left.x - chartHalfWidth) >= 160
                ? `translate-x-2.5`
                : `-translate-x-[calc(100%+10px)]`
            }
            priceColor="long"
            price={formatNumber(mousePath.left.price, { decimals: fractionDigits })}
            cumulative={formatNumber(
              isPricedByUSD ? mousePath.left.totalPrice : mousePath.left.totalQuantity,
              { decimals: qtyFractionDigits },
            )}
            cumulativeLabel={isPricedByUSD ? '累计金额' : '累计数量'}
          />
        )}
        {shouldShowCursorOverlay && mousePath?.right && (
          <ChartFloatTip
            style={{ top: mousePath.right.y, left: mousePath.right.x }}
            className={
              Math.abs(mousePath.right.x - chartHalfWidth) < 160
                ? `translate-x-2.5`
                : `-translate-x-[calc(100%+10px)]`
            }
            priceColor="short"
            price={formatNumber(mousePath.right.price, { decimals: fractionDigits })}
            cumulative={formatNumber(
              isPricedByUSD ? mousePath.right.totalPrice : mousePath.right.totalQuantity,
              { decimals: qtyFractionDigits },
            )}
            cumulativeLabel={isPricedByUSD ? '累计金额' : '累计数量'}
          />
        )}
      </Box>
    </ResizableContainer>
  );
}
