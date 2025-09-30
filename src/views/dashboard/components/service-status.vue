<template>
  <div class="service-status">
    <h3 class="status-title">服务状态</h3>
    <div class="status-items">
      <div
        v-for="(service, index) in services"
        :key="index"
        class="status-item"
      >
        <div class="service-info">
          <span class="service-name">{{ service.name }}</span>
        </div>
        <a-tag :color="service.status === 'online' ? 'green' : 'red'" size="small">
          {{ service.status === 'online' ? '在线' : '离线' }}
        </a-tag>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

// 服务状态接口
interface Service {
  name: string;
  status: 'online' | 'offline';
}

// 模拟服务数据
const services = ref<Service[]>([
  { name: 'API服务', status: 'online' },
  { name: '数据库', status: 'online' },
  { name: '缓存服务', status: 'online' },
]);
</script>

<style lang="less" scoped>
.service-status {
  background: var(--color-bg-2);
  border-radius: 8px;
  padding: 20px;
}

.status-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text-1);
  margin: 0 0 16px 0;
}

.status-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.status-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
  background: var(--color-fill-1);
  border-radius: 6px;
}

.service-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.service-name {
  font-size: 14px;
  color: var(--color-text-1);
}
</style>
