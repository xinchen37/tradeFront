import { useMemo } from 'react';

import ReactECharts from 'echarts-for-react';

import { usePortfolio } from '@/stores/usePortfolio';
import { theme } from '@/theme/mui-theme';

interface SnapshotItem {
  time: string; // 时间字段
  amount: string; // 数值字段
}
export default function AccountChart({
  // timeRange,
  curTabIndex,
}: {
  // timeRange: string;
  curTabIndex: number;
}) {
  const { userOwnPortfolioInfo } = usePortfolio();

  const option = useMemo(() => {
    // 根据 curTabIndex 决定使用的数据源
    const dataSource =
      curTabIndex === 0
        ? userOwnPortfolioInfo?.accountSnapshotList || []
        : userOwnPortfolioInfo?.pnlSnapshotList || [];

    // 检查数据是否为空，并提供默认值
    const isEmpty = !dataSource || dataSource.length === 0;
    const xAxisData = isEmpty
      ? ['00:00', '06:00', '12:00', '18:00', '24:00'] // 默认时间点
      : dataSource.map((item: SnapshotItem) => item.time);
    const seriesData = isEmpty
      ? [0, 0, 0, 0, 0] // 默认数值
      : dataSource.map((item: SnapshotItem) => item.amount);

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

      // 2. X轴配置（时间轴）
      xAxis: {
        type: 'category',
        data: xAxisData, // 使用动态生成的时间范围或默认值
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
        name: 'USD',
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
          data: seriesData, // 使用动态数据或默认值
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
  }, [curTabIndex, userOwnPortfolioInfo]); // 监听 curTabIndex 和 userOwnPortfolioInfo 变化

  return (
    <ReactECharts
      option={option}
      style={{ flex: 1 }}
      notMerge={true} // 强制刷新图表
      lazyUpdate={true} // 性能优化
    />
  );
}
