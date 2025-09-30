<template>
  <div class="quick-actions">
    <h3 class="actions-title">快速操作</h3>
    <div class="actions-list">
      <a-button
        v-for="(action, index) in actions"
        :key="index"
        type="outline"
        size="medium"
        class="action-button"
        @click="handleAction(action)"
      >
        <template #icon>
          <component :is="action.icon" />
        </template>
        {{ action.label }}
      </a-button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import {
  IconPlus,
  IconRefresh,
  IconSettings,
  IconFile,
} from '@arco-design/web-vue/es/icon';
import { Message } from '@arco-design/web-vue';

// 快速操作接口
interface Action {
  label: string;
  icon: any;
  key: string;
}

// 快速操作列表
const actions = ref<Action[]>([
  { label: '添加面板', icon: IconPlus, key: 'add' },
  { label: '刷新数据', icon: IconRefresh, key: 'refresh' },
  { label: '系统设置', icon: IconSettings, key: 'settings' },
  { label: '查看日志', icon: IconFile, key: 'logs' },
]);

// 处理操作点击
const handleAction = (action: Action) => {
  Message.info(`执行操作: ${action.label}`);
};
</script>

<style lang="less" scoped>
.quick-actions {
  background: var(--color-bg-2);
  border-radius: 8px;
  padding: 20px;
}

.actions-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text-1);
  margin: 0 0 16px 0;
}

.actions-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.action-button {
  width: 100%;
  justify-content: flex-start;
}
</style>
