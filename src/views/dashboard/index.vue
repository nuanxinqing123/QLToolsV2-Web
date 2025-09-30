<template>
  <div class="dashboard-container">
    <!-- 顶部统计卡片 -->
    <div class="stats-grid">
      <StatCard
        label="在线服务"
        :value="12"
        :trend="8.6"
        :icon="IconThunderbolt"
        icon-color="#165DFF"
      />
      <StatCard
        label="总面板数"
        :value="45"
        :trend="12.3"
        :icon="IconApps"
        icon-color="#F53F3F"
      />
      <StatCard
        label="活跃CDK"
        :value="23"
        :trend="-2.1"
        :icon="IconGift"
        icon-color="#00B42A"
      />
      <StatCard
        label="今日提交"
        :value="156"
        :trend="15.7"
        :icon="IconCheckCircle"
        icon-color="#14C9C9"
      />
    </div>

    <!-- 中间内容区域 -->
    <div class="content-grid">
      <div class="content-left">
        <TrendChart />
      </div>
      <div class="content-right">
        <ActivityList />
      </div>
    </div>

    <!-- 底部功能区域 -->
    <div class="bottom-grid">
      <ServiceStatus />
      <ResourceUsage />
      <QuickActions />
    </div>
  </div>
</template>

<script lang="ts" setup>
import {
  IconThunderbolt,
  IconApps,
  IconGift,
  IconCheckCircle,
} from '@arco-design/web-vue/es/icon';
import StatCard from './components/stat-card.vue';
import TrendChart from './components/trend-chart.vue';
import ActivityList from './components/activity-list.vue';
import ServiceStatus from './components/service-status.vue';
import ResourceUsage from './components/resource-usage.vue';
import QuickActions from './components/quick-actions.vue';
</script>

<style lang="less" scoped>
.dashboard-container {
  padding: 20px;
  background-color: var(--color-fill-2);
  min-height: 100vh;
}

// 顶部统计卡片网格
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 20px;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

// 中间内容区域网格
.content-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 20px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
}

.content-left,
.content-right {
  min-height: 360px;
}

// 底部功能区域网格
.bottom-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
}
</style>
