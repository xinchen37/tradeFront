import { useCallback, useEffect, useMemo, useState } from 'react';
import { Circle, Group, type KonvaNodeEvents, Layer, Path, Stage, Text } from 'react-konva';

import Box from '@mui/material/Box';

import { throttle } from 'radash';

import { type IDepthItem, useOrderBooks } from '@/hooks/useOrderBooks';
import { useTradePerpSymbol } from '@/hooks/usePerpSymbol';
import { marketDataService } from '@/lib/ws/market-data';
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

export default function DepthChart(props: DepthChartProps) {
  const {
    xScaleHeight: marginY = 25,
    yScaleWidth: marginX = 50,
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

  const [curPrice, setCurPrice] = useState(0);

  const { orderBooks: depthData } = useOrderBooks();

  const halfScaleSize = 4;
  const minVisibleCount = 10;
  const maxVisibleCount = Math.max(depthData.asks.length, depthData.bids.length);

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

  const [mouseX, setMouseX] = useState(0);

  const [visibleCount, setVisibleCount] = useState(20);

  const chartWidth = wrapSize.width - marginX;
  const chartHeight = wrapSize.height - marginY;
  const chartHalfWidth = chartWidth / 2;

  /**
   * 图中可见数据
   */
  const visibleBids = useMemo(() => {
    return depthData.bids.filter((item) => item.price < curPrice).slice(0, visibleCount);
  }, [depthData, visibleCount, curPrice]);

  const visibleAsks = useMemo(() => {
    return depthData.asks.filter((item) => item.price > curPrice).slice(-visibleCount);
  }, [depthData, visibleCount, curPrice]);

  /**
   * y轴 最大值
   */
  const maxY = useMemo(() => {
    const max = isPricedByUSD
      ? Decimal.max(visibleBids.at(-1)?.totalPrice ?? 0, visibleAsks.at(0)?.totalPrice ?? 0)
      : Decimal.max(visibleBids.at(-1)?.totalQuantity ?? 0, visibleAsks.at(0)?.totalQuantity ?? 0);

    return Decimal.mul(max, 1.5);
  }, [visibleBids, visibleAsks, isPricedByUSD]);

  const xScaleHalfRange = useMemo(() => {
    let halfRange = 0;

    if (visibleBids.length) {
      halfRange = Math.max(halfRange, Math.abs(curPrice - visibleBids.at(-1)!.price));
    }
    if (visibleAsks.length) {
      halfRange = Math.max(halfRange, Math.abs(visibleAsks.at(0)!.price - curPrice));
    }
    return halfRange * 1.05;
  }, [visibleBids, visibleAsks, curPrice]);

  const xScale = useMemo(() => {
    const interval = xScaleHalfRange / halfScaleSize;

    const buyScales = Array.from({ length: halfScaleSize - 1 }).map((_, i) => {
      return interval ? curPrice - (halfScaleSize - i - 1) * interval : 0;
    });
    const sellScales = Array.from({ length: halfScaleSize - 1 }).map((_, i) => {
      return interval ? curPrice + interval * (i + 1) : 0;
    });
    return [...buyScales, curPrice, ...sellScales];
  }, [xScaleHalfRange, curPrice]);

  const yScale = useMemo(() => {
    const size = 10;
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
    const calcGroup = (list: IDepthItem[], reverse: boolean) => {
      if (!list.length || !maxY) return null;

      let path = '';
      const data = (!reverse ? list.toReversed() : list).map((p, i) => {
        // const x = Number(
        //   (((p.price - curPrice) / xScaleHalfRange) * chartHalfWidth + chartHalfWidth).toFixed(2),
        // );
        const x = Number(
          Decimal.sub(p.price, curPrice)
            .div(xScaleHalfRange)
            .mul(chartHalfWidth)
            .add(chartHalfWidth)
            .toFixed(2),
        );
        const y = Number(
          Decimal.max(
            maxY
              .sub(isPricedByUSD ? p.totalPrice : p.totalQuantity)
              .div(maxY)
              .mul(chartHeight)
              .toFixed(2),

            marginY,
          ).toFixed(2),
        );
        // const relativePrice = curPrice - (p.price - curPrice);
        const relativePrice = Decimal.sub(curPrice, Decimal.sub(p.price, curPrice)).toFixed(
          fractionDigits,
        );

        if (i === 0) {
          path += `M${x} ${chartHeight} V${y} `;
        } else if (i === list.length - 1) {
          path += `H${x} V${y} H${reverse ? -1 : chartWidth + 1} V${chartHeight}`;
        } else {
          path += `H${x} V${y} `;
        }
        return { ...p, x, y, relativePrice };
      });

      return { data, path };
    };

    return {
      bids: calcGroup(visibleBids, true),
      asks: calcGroup(visibleAsks, false),
    };
  }, [
    visibleBids,
    visibleAsks,
    chartWidth,
    chartHeight,
    chartHalfWidth,
    curPrice,
    marginY,
    maxY,
    xScaleHalfRange,
    isPricedByUSD,
    fractionDigits,
  ]);

  const mousePath = useMemo(() => {
    if (!mouseX) return null;
    const limitedMouseX = Math.min(mouseX, chartWidth);
    const mouseXToHalf = Math.abs(limitedMouseX - chartHalfWidth);

    const [leftX, rightX] =
      limitedMouseX > chartHalfWidth
        ? [chartHalfWidth - mouseXToHalf, limitedMouseX]
        : [limitedMouseX, chartHalfWidth + mouseXToHalf];

    const left = calculatedData.bids?.data.findLast((p) => leftX < p.x);

    const right = calculatedData.asks?.data.findLast((p) => rightX > p.x);

    const leftDistance = Math.abs(left ? leftX - left?.x : leftX);
    const rightDistance = Math.abs(right ? rightX - right?.x : rightX);

    if (leftDistance === rightDistance) {
      return {
        left,
        right,
      };
    } else if (leftDistance < rightDistance) {
      // 左侧更近，找出右侧对应点
      const rightX = left ? chartHalfWidth - (left.x - chartHalfWidth) : (right?.x ?? 0);
      // const rightPrice = left ?
      return {
        left,
        right: right ? { ...right, x: rightX, price: left!.relativePrice } : null,
      };
    } else {
      // 右侧更近，找出左侧对应点
      const leftX = right ? chartHalfWidth + (chartHalfWidth - right.x) : (left?.x ?? 0);
      return {
        left: left ? { ...left, x: leftX, price: right!.relativePrice } : null,
        right,
      };
    }
  }, [mouseX, chartHalfWidth, calculatedData, chartWidth]);

  const handleMouseMove = useMemo(() => {
    const callback: KonvaNodeEvents['onMouseMove'] = (e) => {
      e.evt.preventDefault();
      setMouseX(e.evt.offsetX);
    };
    return throttle({ interval: 30 }, callback);
  }, [setMouseX]);

  const handleWheel = useMemo(() => {
    const callback: KonvaNodeEvents['onWheel'] = (e) => {
      e.evt.preventDefault();
      const isUp = e.evt.deltaY > 0;
      setVisibleCount((count) =>
        isUp ? Math.min(count + 2, maxVisibleCount) : Math.max(count - 2, minVisibleCount),
      );
    };
    return callback;
  }, [maxVisibleCount]);

  const calcRange = useCallback(
    (p: Decimal.Value) => {
      const result = Decimal.sub(p, curPrice).div(curPrice);
      return result.gt(0)
        ? '+' + Number(result.toFixed(4)).toPercent(2)
        : Number(result.toFixed(4)).toPercent(2);
    },
    [curPrice],
  );

  useEffect(() => {
    const subs = [marketDataService.latestTradeDeal$.subscribe((data) => setCurPrice(data.price))];
    return () => subs.forEach((sub) => sub.unsubscribe());
  }, []);

  useEffect(() => {
    setVisibleCount((v) => (v ? v : Math.max(depthData.asks.length, depthData.bids.length)));
  }, [depthData]);

  return (
    <ResizableContainer onChange={setWrapSize} className="relative h-full w-full">
      <Stage
        width={wrapSize.width}
        height={wrapSize.height}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setMouseX(0)}
        onWheel={handleWheel}
      >
        <Layer>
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
          {mousePath?.left && (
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
              <Path data={`M0 0 H${mousePath.left.x} V${chartHeight} H0 Z`} fill={'#00000020'} />
              <Circle x={mousePath.left.x} y={mousePath.left.y} radius={3} fill={buyColor.stroke} />
            </Group>
          )}
          {mousePath?.right && (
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
              data={`M0 ${chartHeight} L${chartWidth + marginX} ${chartHeight} L${chartWidth + marginX} ${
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
                      data={`M${(chartWidth / (halfScaleSize * 2)) * (i + 1)} ${chartHeight} L${
                        (chartWidth / (halfScaleSize * 2)) * (i + 1)
                      } ${chartHeight + 4} Z`}
                    />
                    <Text
                      text={v.toFixed(fractionDigits)}
                      fill={theme.palette.text.secondary}
                      fontSize={12}
                      x={(chartWidth / (halfScaleSize * 2)) * (i + 1)}
                      y={chartHeight + 4 + 2}
                      width={chartWidth / (halfScaleSize * 2)}
                      align="center"
                      offsetX={chartWidth / (halfScaleSize * 4)}
                    />
                  </>
                ) : null}
              </Group>
            ))}
          </>

          <>
            <Path
              data={`M${chartWidth} 0 L${chartWidth + marginX} 0 L${
                chartWidth + marginX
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
                  text={formatNumber(v.curYScale, { decimals: qtyFractionDigits })}
                  fill={theme.palette.text.secondary}
                  fontSize={12}
                  x={chartWidth + 4 + 2}
                  y={+v.y - 5}
                  verticalAlign="middle"
                />
              </Group>
            ))}
          </>
        </Layer>
      </Stage>
      <Box className="pointer-events-none absolute inset-0">
        {mousePath?.left && (
          <ChartFloatTip
            sx={{ top: mousePath.left.y, left: mousePath.left.x }}
            className={
              Math.abs(mousePath.left.x - chartHalfWidth) >= 160
                ? `translate-x-2.5`
                : `-translate-x-[calc(100%+10px)]`
            }
            range={calcRange(mousePath.left.price)}
            price={formatNumber(mousePath.left.price, { decimals: fractionDigits })}
            amount={formatNumber(mousePath.left.totalQuantity, { decimals: qtyFractionDigits })}
          />
        )}
        {mousePath?.right && (
          <ChartFloatTip
            sx={{ top: mousePath.right.y, left: mousePath.right.x }}
            className={
              Math.abs(mousePath.right.x - chartHalfWidth) < 160
                ? `translate-x-2.5`
                : `-translate-x-[calc(100%+10px)]`
            }
            range={calcRange(mousePath.right.price)}
            price={formatNumber(mousePath.right.price, { decimals: fractionDigits })}
            amount={formatNumber(mousePath.right.totalQuantity, { decimals: qtyFractionDigits })}
          />
        )}
      </Box>
    </ResizableContainer>
  );
}
