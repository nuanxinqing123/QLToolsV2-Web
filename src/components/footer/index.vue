<template>
  <a-layout-footer class="footer">
    <p>
      <span id="Copyright">Copyright ©&nbsp;{{ new Date().getFullYear() }}&nbsp;All rights reserved. </span>
      <a href="https://github.com/nuanxinqing123/QLToolsV2">QLToolsV2</a>
      <span class="divider">|</span>
      <router-link to="/login" class="admin-link">管理员登录</router-link>
    </p>
  </a-layout-footer>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({});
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
