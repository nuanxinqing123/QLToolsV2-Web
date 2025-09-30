<template>
  <div class="trend-chart">
    <div class="chart-header">
      <h3 class="chart-title">提交趋势</h3>
    </div>
    <div class="chart-placeholder">
      <div class="placeholder-icon">📊</div>
      <div class="placeholder-text">图表组件待集成</div>
      <div class="placeholder-hint">可使用 Chart.js 或 ECharts</div>
    </div>
  </div>
</template>

<script lang="ts" setup>
// 趋势图表组件
// TODO: 集成图表库(Chart.js 或 ECharts)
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

.chart-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 280px;
  background: var(--color-fill-2);
  border-radius: 8px;
}

.placeholder-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.placeholder-text {
  font-size: 16px;
  color: var(--color-text-2);
  margin-bottom: 8px;
}

.placeholder-hint {
  font-size: 13px;
  color: var(--color-text-3);
}
</style>
