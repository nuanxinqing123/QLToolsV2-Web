<template>
  <div class="activity-list">
    <div class="list-header">
      <h3 class="list-title">最近活动</h3>
      <a-link class="view-all" @click="handleViewAll">查看全部</a-link>
    </div>
    <div class="activity-items">
      <div
        v-for="(item, index) in activities"
        :key="index"
        class="activity-item"
      >
        <div class="activity-avatar">
          <icon-user />
        </div>
        <div class="activity-content">
          <div class="activity-text">{{ item.text }}</div>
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
import { ref } from 'vue';
import { IconUser, IconRight } from '@arco-design/web-vue/es/icon';
import { Message } from '@arco-design/web-vue';

// 活动数据接口
interface Activity {
  text: string;
  time: string;
}

// 模拟活动数据
const activities = ref<Activity[]>([
  { text: '用户提交了新的授权服务 "京东查券"', time: '5分钟前' },
  { text: '生成了新的CDK密钥,有效期30天', time: '15分钟前' },
  { text: '面板 "QL-Panel-01" 状态配置已在线', time: '30分钟前' },
  { text: '创建了新的环境变量 "JD_COOKIE_NEW"', time: '45分钟前' },
  { text: '系统配置已更新', time: '1小时前' },
]);

// 查看全部处理
const handleViewAll = () => {
  Message.info('查看全部活动');
};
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
