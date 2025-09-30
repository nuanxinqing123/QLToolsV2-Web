<template>
  <div class="resource-usage">
    <h3 class="usage-title">资源使用</h3>
    <div class="usage-items">
      <div
        v-for="(resource, index) in resources"
        :key="index"
        class="usage-item"
      >
        <div class="resource-info">
          <span class="resource-name">{{ resource.name }}</span>
          <span class="resource-value">{{ resource.value }}%</span>
        </div>
        <a-progress
          :percent="resource.value / 100"
          :color="getProgressColor(resource.value)"
          :show-text="false"
          size="small"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

// 资源使用接口
interface Resource {
  name: string;
  value: number;
}

// 模拟资源数据
const resources = ref<Resource[]>([
  { name: 'CPU', value: 45 },
  { name: '内存', value: 68 },
  { name: '磁盘', value: 32 },
]);

// 根据使用率获取进度条颜色
const getProgressColor = (value: number) => {
  if (value >= 80) return '#f53f3f';
  if (value >= 60) return '#ff7d00';
  return '#00b42a';
};
</script>

<style lang="less" scoped>
.resource-usage {
  background: var(--color-bg-2);
  border-radius: 8px;
  padding: 20px;
}

.usage-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text-1);
  margin: 0 0 16px 0;
}

.usage-items {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.usage-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.resource-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.resource-name {
  font-size: 14px;
  color: var(--color-text-2);
}

.resource-value {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-1);
}
</style>
