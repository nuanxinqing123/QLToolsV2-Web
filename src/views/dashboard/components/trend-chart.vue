<template>
  <div class="trend-chart">
    <div class="chart-header">
      <h3 class="chart-title">提交趋势</h3>
    </div>
    <div ref="chartRef" class="chart-container"></div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { Message } from '@arco-design/web-vue';
import { getSubmitTrend } from '@/api/dashboard';
import * as echarts from 'echarts';

// 图表DOM引用
const chartRef = ref<HTMLElement>();
// 图表实例
let chartInstance: echarts.ECharts | null = null;

// 初始化图表
const initChart = () => {
  if (!chartRef.value) return;

  // 创建图表实例
  chartInstance = echarts.init(chartRef.value);

  // 设置初始配置
  const option: echarts.EChartsOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: [],
      axisLabel: {
        color: '#86909c',
      },
      axisLine: {
        lineStyle: {
          color: '#e5e6eb',
        },
      },
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        color: '#86909c',
      },
      splitLine: {
        lineStyle: {
          color: '#e5e6eb',
        },
      },
    },
    series: [
      {
        name: '提交数量',
        type: 'line',
        smooth: true,
        data: [],
        itemStyle: {
          color: '#165DFF',
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(22, 93, 255, 0.3)' },
            { offset: 1, color: 'rgba(22, 93, 255, 0.05)' },
          ]),
        },
      },
    ],
  };

  chartInstance.setOption(option);
};

// 加载趋势数据
const loadTrendData = async () => {
  try {
    const { data } = await getSubmitTrend();
    
    if (chartInstance && data.trend) {
      // 提取日期和数量数据
      const dates = data.trend.map((item) => item.date);
      const counts = data.trend.map((item) => item.count);

      // 更新图表数据
      chartInstance.setOption({
        xAxis: {
          data: dates,
        },
        series: [
          {
            data: counts,
          },
        ],
      });
    }
  } catch (error) {
    Message.error('获取提交趋势失败');
    console.error('加载提交趋势失败:', error);
  }
};

// 组件挂载时初始化
onMounted(() => {
  initChart();
  loadTrendData();

  // 监听窗口大小变化
  window.addEventListener('resize', handleResize);
});

// 组件卸载时清理
onUnmounted(() => {
  if (chartInstance) {
    chartInstance.dispose();
    chartInstance = null;
  }
  window.removeEventListener('resize', handleResize);
});

// 处理窗口大小变化
const handleResize = () => {
  if (chartInstance) {
    chartInstance.resize();
  }
};
</script>

<style lang="less" scoped>
.trend-chart {
  background: var(--color-bg-2);
  border-radius: 8px;
  padding: 20px;
  height: 100%;
}

.chart-header {
  margin-bottom: 20px;
}

.chart-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text-1);
  margin: 0;
}

.chart-container {
  width: 100%;
  height: 280px;
}
</style>
