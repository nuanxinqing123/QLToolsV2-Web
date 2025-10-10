<template>
  <a-layout-footer class="footer">
    <p>
      <span id="Copyright">Copyright ©&nbsp;{{ new Date().getFullYear() }}&nbsp;All rights reserved. </span>
      <a href="https://github.com/nuanxinqing123/QLToolsV2">QLToolsV2</a>
      <span class="divider">|</span>
      <a href="javascript:void(0)" @click="handleAdminClick" class="admin-link">管理员登录</a>
    </p>
  </a-layout-footer>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { isLogin } from '@/utils/auth';

export default defineComponent({
  setup() {
    const router = useRouter();
    const route = useRoute();

    // 处理管理员登录链接点击事件
    const handleAdminClick = () => {
      if (isLogin()) {
        // 如果已登录，跳转到工作台
        router.push({ name: 'workplace' });
      } else {
        // 如果未登录，跳转到登录页，并保存当前页面作为重定向目标
        router.push({
          name: 'login',
          query: route.name !== 'login' ? { redirect: route.name as string } : {}
        });
      }
    };

    return {
      handleAdminClick,
    };
  },
});
</script>

<style lang="less" scoped>
.footer {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  color: var(--color-text-2);
  text-align: center;
}

.divider {
  margin: 0 8px;
  color: var(--color-text-3);
}

.admin-link {
  color: var(--color-text-2);
  text-decoration: none;
  transition: color 0.2s ease;
  
  &:hover {
    color: var(--color-primary-6);
    text-decoration: underline;
  }
}
</style>
