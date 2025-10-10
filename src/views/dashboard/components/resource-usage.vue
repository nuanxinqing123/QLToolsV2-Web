<template>
  <div class="resource-usage">
    <h3 class="usage-title">资源使用</h3>
    <div class="usage-items">
      <div class="usage-item">
        <div class="resource-info">
          <span class="resource-name">CPU</span>
          <span class="resource-value">{{ resourceData.cpu.used }} / {{ resourceData.cpu.total }}</span>
        </div>
        <a-progress
          :percent="resourceData.cpu.percentage / 100"
          :color="getProgressColor(resourceData.cpu.percentage)"
          :show-text="false"
          size="small"
        />
        <div class="resource-percentage">{{ resourceData.cpu.percentage.toFixed(1) }}%</div>
      </div>
      <div class="usage-item">
        <div class="resource-info">
          <span class="resource-name">内存</span>
          <span class="resource-value">{{ resourceData.memory.used }} / {{ resourceData.memory.total }}</span>
        </div>
        <a-progress
          :percent="resourceData.memory.percentage / 100"
          :color="getProgressColor(resourceData.memory.percentage)"
          :show-text="false"
          size="small"
        />
        <div class="resource-percentage">{{ resourceData.memory.percentage.toFixed(1) }}%</div>
      </div>
      <div class="usage-item">
        <div class="resource-info">
          <span class="resource-name">磁盘</span>
          <span class="resource-value">{{ resourceData.disk.used }} / {{ resourceData.disk.total }}</span>
        </div>
        <a-progress
          :percent="resourceData.disk.percentage / 100"
          :color="getProgressColor(resourceData.disk.percentage)"
          :show-text="false"
          size="small"
        />
        <div class="resource-percentage">{{ resourceData.disk.percentage.toFixed(1) }}%</div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import { Message } from '@arco-design/web-vue';
import { getResourceUsage, type ResourceUsageResponse } from '@/api/dashboard';

// 资源使用数据
const resourceData = ref<ResourceUsageResponse>({
  cpu: { used: '0', total: '0', percentage: 0 },
  memory: { used: '0', total: '0', percentage: 0 },
  disk: { used: '0', total: '0', percentage: 0 },
});

// 加载资源使用数据
const loadResourceUsage = async () => {
  try {
    const { data } = await getResourceUsage();
    resourceData.value = data;
  } catch (error) {
    Message.error('获取资源使用情况失败');
    console.error('加载资源使用情况失败:', error);
  }
};

// 根据使用率获取进度条颜色
const getProgressColor = (value: number) => {
  if (value >= 80) return '#f53f3f';
  if (value >= 60) return '#ff7d00';
  return '#00b42a';
};

// 组件挂载时加载数据
onMounted(() => {
  loadResourceUsage();
});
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
  font-size: 12px;
  color: var(--color-text-3);
}

.resource-percentage {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-1);
  text-align: right;
  margin-top: 4px;
}
</style>
