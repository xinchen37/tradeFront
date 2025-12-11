// import Box from '@mui/material/Box';
import ReactECharts from 'echarts-for-react';

import { theme } from '@/theme/mui-theme';

export default function AccountChart({ timeRange }: { timeRange: string }) {
  console.log('timeRange:', timeRange);

  const option = {
    // 1. 布局与容器
    textStyle: {
      fontFamily: theme.typography.fontFamily,
      fontSize: 12,
      lineHeight: '128%',
      color: theme.palette.text.secondary,
    },
    grid: {
      left: '24px', // 左侧留白
      right: '72px', // 右侧留白
      top: '60px', // 顶部留白（为标题和数值标签留空间）
      bottom: '24px', // 底部留白（为X轴标签留空间）
      containLabel: true, // 确保坐标轴标签在grid内
    },

    // 2. X轴配置（日期轴）
    xAxis: {
      type: 'category',
      data: ['11-09', '11-10', '11-11', '11-12', '11-13', '11-14', '11-15'],
      axisLine: {
        show: false,
      },
      splitLine: {
        show: true,
        lineStyle: {
          type: 'dashed', // 虚线网格
          color: theme.palette.layer.dark,
          width: 1,
        },
      },
      axisTick: {
        show: false,
      },
      axisLabel: {
        margin: 16,
      },
      boundaryGap: false, // 折线从Y轴开始
    },

    // 3. Y轴配置（数值轴）
    yAxis: {
      type: 'value',
      name: 'USD1',
      nameTextStyle: {
        padding: [0, 16, 4, 0], // 调整位置
        align: 'right',
      },
      splitNumber: 5, // 显示6个刻度
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      splitLine: {
        show: true,
        lineStyle: {
          type: 'dashed', // 虚线网格
          color: theme.palette.layer.dark,
          width: 1,
        },
      },
      axisLabel: {
        margin: 16,
        formatter: function (value: number) {
          // 格式化显示，每3位加逗号
          return value.toLocaleString();
        },
      },
    },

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
        data: [250, 300, 700, 350, 100, 1900, 650],
      },
    ],

    // 6. 提示框配置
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

  return <ReactECharts option={option} style={{ flex: 1 }} />;
}
