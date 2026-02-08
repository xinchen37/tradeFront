import { useCallback, useEffect, useMemo, useState } from 'react';

import { Box, Typography } from '@mui/material';

import { COIN } from '@/common/config';
import { MARGIN_TYPE } from '@/common/trade';
import TooltipSelect from '@/components/Tooltip/TooltipSelect';
import { usePositionsMargin } from '@/hooks/usePositionsMargin';
import { Decimal, formatNumber } from '@/utils/number';

type Props = {
  isLogin: boolean;
};

type GaugeProps = {
  percent: number;
  size?: number;
};

function mapPercent(value: number, fromMin = 1, fromMax = 100, toMin = 20, toMax = 80) {
  const clamped = Math.max(fromMin, Math.min(value, fromMax));
  return ((clamped - fromMin) / (fromMax - fromMin)) * (toMax - toMin) + toMin;
}

export function RiskGauge({ percent, size = 64 }: GaugeProps) {
  const mapped = mapPercent(percent);
  console.log(mapped, 'mapped mapped');
  const angle = -90 + Math.max(0, Math.min(mapped, 100)) * 3.6;

  return (
    <svg width={size} height={size} viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M1.87164 13.1423C0.895834 11.9794 0.271053 10.5628 0.0702757 9.05805C-0.130502 7.5533 0.101013 6.02247 0.73778 4.64438C1.37455 3.26629 2.39028 2.09783 3.66633 1.27547C4.94239 0.453105 6.4261 0.0107932 7.94415 0.000194957C9.4622 -0.0104033 10.9519 0.411149 12.2394 1.21562C13.5268 2.02008 14.5587 3.17425 15.2147 4.54331C15.8706 5.91238 16.1235 7.43982 15.9437 8.94723C15.764 10.4546 15.159 11.8798 14.1996 13.0562L11.9677 11.236C12.5818 10.4831 12.9689 9.57097 13.084 8.60623C13.199 7.64148 13.0372 6.66392 12.6174 5.78772C12.1976 4.91152 11.5371 4.17285 10.7132 3.65799C9.88924 3.14314 8.93581 2.87334 7.96426 2.88012C6.9927 2.88691 6.04313 3.16999 5.22645 3.6963C4.40978 4.22261 3.75971 4.97043 3.35218 5.85241C2.94465 6.73438 2.79648 7.71411 2.92498 8.67715C3.05347 9.6402 3.45333 10.5468 4.07785 11.2911L1.87164 13.1423Z"
        fill="url(#gaugeGradient)"
      />

      <g
        id="needle"
        transform={`rotate(${angle} 8 9.6)`}
        style={{ transition: 'transform 0.4s ease-out' }}
      >
        <path
          d="M8 8.01978C8.82843 8.01978 9.5 8.69135 9.5 9.51978C9.5 10.3482 8.82843 11.0198 8 11.0198C7.46136 11.0198 6.99012 10.7352 6.72559 10.3088L4.75 9.51978L6.72559 8.72974C6.9902 8.30379 7.46165 8.01978 8 8.01978Z"
          fill="#999999"
        />
      </g>

      <defs>
        <linearGradient
          id={'gaugeGradient'}
          x1="0"
          y1="8"
          x2="16"
          y2="8"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#00C34D" />
          <stop offset="50%" stopColor="#FFDE00" />
          <stop offset="100%" stopColor="#FF397D" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const MarginOverview = ({ isLogin }: Props) => {
  const {
    crossPositions,
    isolatedPositions,
    activePositions,
    symbol,
    getMaintenanceMargin,
    getMarginBalance,
    getMarginRate,
  } = usePositionsMargin();

  const [value, setValue] = useState('');

  const isPosition = useMemo(() => {
    if (!isLogin) return false;
    return activePositions.length > 0;
  }, [activePositions, isLogin]);

  const positionsMenus = useMemo(() => {
    const menus = isolatedPositions.map((el) => {
      return {
        name: `${el.symbol} Iso.`,
        value: el.symbol,
      };
    });
    if (crossPositions.length > 0) {
      menus.push({
        name: `${COIN} Cro.`,
        value: COIN,
      });
    }
    return menus;
  }, [isolatedPositions, crossPositions]);

  const position = useMemo(() => {
    if (value === COIN) {
      return crossPositions.find((el) => el.symbol === symbol) || crossPositions[0];
    } else {
      return isolatedPositions.find((el) => el.symbol === symbol) || isolatedPositions[0];
    }
  }, [value, isolatedPositions, crossPositions, symbol]);

  // 维持保证金
  const maintenanceMargin = useMemo(() => {
    if (!position) return '';
    const result = getMaintenanceMargin(position);
    return result;
  }, [getMaintenanceMargin, position]);

  // 保证金风险比率
  const marginRate = useMemo(() => {
    if (!position) return '0';
    const result = getMarginRate(position);
    return Decimal.mul(result || '0', 100).toFixed(2);
  }, [getMarginRate, position]);

  // 保证金余额
  const marginBalance = useMemo(() => {
    if (!position) return '';
    const result = getMarginBalance(position);
    return result;
  }, [getMarginBalance, position]);

  const initPosition = useCallback(() => {
    if (!isLogin) {
      return '';
    }
    if (activePositions.length <= 0) return '';
    const position = activePositions.find((el) => el.symbol === symbol) || activePositions[0];

    if (position?.marginType === MARGIN_TYPE.cross) return COIN;
    return position?.symbol;
  }, [symbol, activePositions, isLogin]);

  useEffect(() => {
    if (isLogin && symbol) {
      const val = initPosition();
      setValue(val);
    }
  }, [isLogin, symbol, initPosition]);

  return (
    <Box className="flex flex-col gap-y-4">
      <Box className="flex justify-between">
        {isLogin && isPosition && value ? (
          // <Typography variant="button">USD1 Cross</Typography>
          <TooltipSelect
            value={value}
            menus={positionsMenus}
            onChange={(v) => {
              setValue(`${v}`);
            }}
          />
        ) : (
          <Typography variant="button">Margin</Typography>
        )}
      </Box>
      <Box className="flex justify-between">
        <Typography variant="subtitle2" color="textSecondary">
          Margin Ratio
        </Typography>
        <Box className="flex gap-x-1">
          {isPosition && value ? (
            <Box className="gpx-2 flex items-center">
              <RiskGauge percent={Number(marginRate)} size={16} />
              <Typography
                variant="subtitle2"
                color={
                  Number(marginRate) < 50 ? 'long' : Number(marginRate) < 80 ? 'warning' : 'error'
                }
              >
                {marginRate}%
              </Typography>
            </Box>
          ) : (
            <Typography variant="subtitle2" color="long">
              -
            </Typography>
          )}
        </Box>
      </Box>
      <Box className="flex justify-between">
        <Typography variant="subtitle2" color="textSecondary">
          Maintenance Margin
        </Typography>
        <Box className="flex gap-x-1">
          {isPosition && value ? (
            <Typography variant="subtitle2">
              {formatNumber(maintenanceMargin ?? '0', { decimals: 2 })}
            </Typography>
          ) : (
            <Typography variant="subtitle2">-</Typography>
          )}
        </Box>
      </Box>
      <Box className="flex justify-between">
        <Typography variant="subtitle2" color="textSecondary">
          Margin balance
        </Typography>
        <Box className="flex gap-x-1">
          {isPosition && value ? (
            <Typography variant="subtitle2">
              {formatNumber(marginBalance ?? '0', { decimals: 2 })}
            </Typography>
          ) : (
            <Typography variant="subtitle2">-</Typography>
          )}
        </Box>
      </Box>
    </Box>
  );
};
export default MarginOverview;
