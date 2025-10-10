<template>
  <div class="activity-list">
    <div class="list-header">
      <h3 class="list-title">最近活动</h3>
      <a-link class="view-all" @click="handleViewAll">查看全部</a-link>
    </div>
    <div class="activity-items">
      <a-empty v-if="activities.length === 0" description="暂无活动记录" />
      <div
        v-for="(item, index) in activities"
        :key="index"
        class="activity-item"
        :class="`activity-${item.status}`"
      >
        <div class="activity-avatar" :class="`avatar-${item.type}`">
          <icon-check-circle v-if="item.type === 'submit'" />
          <icon-user v-else-if="item.type === 'login'" />
          <icon-close-circle v-else-if="item.type === 'error'" />
          <icon-info-circle v-else />
        </div>
        <div class="activity-content">
          <div class="activity-text">{{ item.description }}</div>
          <div class="activity-time">{{ item.time }}</div>
        </div>
        <div class="activity-action">
          <icon-right />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import {
  IconUser,
  IconRight,
  IconCheckCircle,
  IconCloseCircle,
  IconInfoCircle,
} from '@arco-design/web-vue/es/icon';
import { Message } from '@arco-design/web-vue';
import { getRecentActivity, type ActivityItem } from '@/api/dashboard';

// 活动数据
const activities = ref<ActivityItem[]>([]);

// 加载活动数据
const loadActivities = async () => {
  try {
    const { data } = await getRecentActivity();
    activities.value = data.activities || [];
  } catch (error) {
    Message.error('获取最近活动失败');
    console.error('加载最近活动失败:', error);
  }
};

// 查看全部处理
const handleViewAll = () => {
  Message.info('查看全部活动');
};

// 组件挂载时加载数据
onMounted(() => {
  loadActivities();
});
</script>

<style lang="less" scoped>
.activity-list {
  background: var(--color-bg-2);
  border-radius: 8px;
  padding: 20px;
  height: 100%;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.list-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text-1);
  margin: 0;
}

.view-all {
  font-size: 13px;
}

.activity-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.activity-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: var(--color-fill-1);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background: var(--color-fill-2);
    transform: translateX(4px);
  }
}

.activity-avatar {
  width: 40px;
  height: 40px;
  background: var(--color-text-1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  flex-shrink: 0;

  &.avatar-submit {
    background: #00b42a;
  }

  &.avatar-login {
    background: #165dff;
  }

  &.avatar-error {
    background: #f53f3f;
  }
}

.activity-content {
  flex: 1;
  min-width: 0;
}

.activity-text {
  font-size: 14px;
  color: var(--color-text-1);
  margin-bottom: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.activity-time {
  font-size: 12px;
  color: var(--color-text-3);
}

.activity-action {
  color: var(--color-text-3);
  flex-shrink: 0;
}
</style>
