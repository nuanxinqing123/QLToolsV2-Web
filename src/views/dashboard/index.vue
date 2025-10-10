<template>
  <div class="dashboard-container">
    <!-- 顶部统计卡片 -->
    <div class="stats-grid">
      <StatCard
        label="在线服务"
        :value="overviewData.online_services"
        :trend="0"
        :icon="IconThunderbolt"
        icon-color="#165DFF"
      />
      <StatCard
        label="总面板数"
        :value="overviewData.total_panels"
        :trend="0"
        :icon="IconApps"
        icon-color="#F53F3F"
      />
      <StatCard
        label="活跃CDK"
        :value="overviewData.active_cdk"
        :trend="0"
        :icon="IconGift"
        icon-color="#00B42A"
      />
      <StatCard
        label="今日提交"
        :value="overviewData.today_submit"
        :trend="0"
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
import { ref, onMounted } from 'vue';
import {
  IconThunderbolt,
  IconApps,
  IconGift,
  IconCheckCircle,
} from '@arco-design/web-vue/es/icon';
import { Message } from '@arco-design/web-vue';
import StatCard from './components/stat-card.vue';
import TrendChart from './components/trend-chart.vue';
import ActivityList from './components/activity-list.vue';
import ServiceStatus from './components/service-status.vue';
import ResourceUsage from './components/resource-usage.vue';
import QuickActions from './components/quick-actions.vue';
import { getOverview, type OverviewResponse } from '@/api/dashboard';

// 数据总览数据
const overviewData = ref<OverviewResponse>({
  online_services: 0,
  total_panels: 0,
  active_cdk: 0,
  today_submit: 0,
});

// 加载数据总览
const loadOverview = async () => {
  try {
    const { data } = await getOverview();
    overviewData.value = data;
  } catch (error) {
    Message.error('获取数据总览失败');
    console.error('加载数据总览失败:', error);
  }
};

// 组件挂载时加载数据
onMounted(() => {
  loadOverview();
});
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
