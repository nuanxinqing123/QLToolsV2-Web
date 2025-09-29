<template>
  <a-layout-footer class="footer">
    <p><span id="Copyright">Copyright ©&nbsp;{{ new Date().getFullYear() }}&nbsp;All rights reserved. </span><a href="https://github.com/nuanxinqing123/QLTools">QLToolsV2</a></p>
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
</style>
