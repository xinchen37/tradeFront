// import Box from '@mui/material/Box';
import { useMemo } from 'react';

import ReactECharts from 'echarts-for-react';

// import { usePortfolio } from '@/stores/usePortfolio';
import { theme } from '@/theme/mui-theme';

export default function AccountChart({
  timeRange,
  curTabIndex,
}: {
  timeRange: string;
  curTabIndex: number;
}) {
  console.log('timeRange:', timeRange);
  // const { userOwnPortfolioInfo } = usePortfolio();

  const option = useMemo(() => {
    const seriesDataMap = [
      [250, 300, 700, 350, 100, 1900, 650], // 索引 0 对应的数据
      [100, 200, 300, 400, 500, 600, 700], // 索引 1 对应的数据
      [800, 700, 600, 500, 400, 300, 200], // 索引 2 对应的数据
    ];

    const currentData = seriesDataMap[curTabIndex] || seriesDataMap[0]; // 默认使用第一个数据

    return {
      // 1. 布局与容器
      textStyle: {
        fontFamily: theme.typography.fontFamily,
        fontSize: 12,
        lineHeight: '128%',
        color: theme.palette.text.secondary,
      },
      grid: {
        left: '24px',
        right: '72px',
        top: '60px',
        bottom: '24px',
        containLabel: true,
      },

      // 2. X轴配置（日期轴）
      xAxis: {
        type: 'category',
        data: ['11-09', '11-10', '11-11', '11-12', '11-13', '11-14', '11-15'],
        axisLine: { show: false },
        splitLine: {
          show: true,
          lineStyle: {
            type: 'dashed',
            color: theme.palette.layer.dark,
            width: 1,
          },
        },
        axisTick: { show: false },
        axisLabel: { margin: 16 },
        boundaryGap: false,
      },

      // 3. Y轴配置（数值轴）
      yAxis: {
        type: 'value',
        name: 'USD1',
        nameTextStyle: { padding: [0, 16, 4, 0], align: 'right' },
        splitNumber: 5,
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: {
          show: true,
          lineStyle: {
            type: 'dashed',
            color: theme.palette.layer.dark,
            width: 1,
          },
        },
        axisLabel: {
          margin: 16,
          formatter: function (value: number) {
            return value.toLocaleString();
          },
        },
      },

      // 4. 数据系列
      series: [
        {
          name: 'USD',
          type: 'line',
          smooth: true,
          symbol: 'none',
          lineStyle: {
            width: 2,
            color: theme.palette.primary.main,
            cap: 'round',
          },
          data: currentData, // 使用动态数据
        },
      ],

      // 5. 提示框配置
      tooltip: {
        trigger: 'axis',
        backgroundColor: theme.palette.layer.dark,
        borderColor: 'transparent',
        borderRadius: 6,
        padding: 8,
        textStyle: {
          color: theme.palette.text.primary,
        },
        formatter: function (params: { name: string; value: number }[]) {
          return params[0].name + '<br/>' + 'USD: ' + params[0].value.toLocaleString();
        },
      },
    };
  }, [curTabIndex]); // 依赖 curTabIndex
  return <ReactECharts option={option} style={{ flex: 1 }} />;
}
