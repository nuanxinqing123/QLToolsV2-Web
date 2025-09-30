<template>
  <div class="stat-card">
    <div class="stat-content">
      <div class="stat-info">
        <div class="stat-label">{{ label }}</div>
        <div class="stat-value">{{ value }}</div>
        <div class="stat-trend" :class="trendClass">
          <icon-arrow-up v-if="trend > 0" />
          <icon-arrow-down v-if="trend < 0" />
          {{ Math.abs(trend) }}% 比昨天
        </div>
      </div>
      <div class="stat-icon" :style="{ color: iconColor }">
        <component :is="icon" :size="32" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { IconArrowUp, IconArrowDown } from '@arco-design/web-vue/es/icon';

// 定义组件属性
interface Props {
  label: string;
  value: number | string;
  trend: number;
  icon: any;
  iconColor?: string;
}

const props = withDefaults(defineProps<Props>(), {
  iconColor: '#165DFF',
});

// 计算趋势样式类
const trendClass = computed(() => {
  return props.trend >= 0 ? 'trend-up' : 'trend-down';
});
</script>

<style lang="less" scoped>
.stat-card {
  background: var(--color-bg-2);
  border-radius: 8px;
  padding: 20px;
  transition: all 0.3s;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    transform: translateY(-2px);
  }
}

.stat-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stat-info {
  flex: 1;
}

.stat-label {
  color: var(--color-text-2);
  font-size: 14px;
  margin-bottom: 8px;
}

.stat-value {
  color: var(--color-text-1);
  font-size: 32px;
  font-weight: 600;
  margin-bottom: 8px;
}

.stat-trend {
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 4px;

  &.trend-up {
    color: rgb(var(--green-6));
  }

  &.trend-down {
    color: rgb(var(--red-6));
  }
}

.stat-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  background: rgba(22, 93, 255, 0.1);
  border-radius: 12px;
}
</style>
