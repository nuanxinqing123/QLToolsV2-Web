<script setup lang="ts">
import { onMounted } from 'vue'
import { useAuthStore } from './stores/auth'

// 初始化认证状态
const authStore = useAuthStore()

onMounted(() => {
  authStore.initAuth()
})
</script>

<template>
  <div class="min-h-screen bg-base-100">
    <!-- 路由视图 -->
    <RouterView />
  </div>
</template>

<style scoped>

</style>
