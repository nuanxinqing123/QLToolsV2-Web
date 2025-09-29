<template>
  <div class="min-h-screen bg-base-200">
    <!-- 顶部导航栏 -->
    <div class="navbar bg-base-100 shadow-lg">
      <div class="navbar-start">
        <!-- 移动端菜单按钮 -->
        <div class="dropdown lg:hidden">
          <div tabindex="0" role="button" class="btn btn-ghost">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul tabindex="0" class="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
            <li v-for="item in menuItems" :key="item.name">
              <router-link 
                :to="item.path" 
                :class="{ 'active': $route.path === item.path }"
              >
                <component :is="item.icon" class="w-4 h-4" />
                {{ item.label }}
              </router-link>
            </li>
          </ul>
        </div>
        
        <!-- Logo -->
        <router-link to="/admin" class="btn btn-ghost text-xl font-bold text-primary">
          QLTools V2 管理后台
        </router-link>
      </div>
      
      <div class="navbar-end">
        <!-- 用户菜单 -->
        <div class="dropdown dropdown-end">
          <div tabindex="0" role="button" class="btn btn-ghost btn-circle avatar">
            <div class="w-8 rounded-full bg-primary text-primary-content flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          </div>
          <ul tabindex="0" class="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
            <li>
              <router-link to="/admin/settings" class="justify-between">
                设置
                <span class="badge">New</span>
              </router-link>
            </li>
            <li><a @click="handleLogout">退出登录</a></li>
          </ul>
        </div>
      </div>
    </div>

    <div class="flex">
      <!-- 侧边栏 -->
      <div class="hidden lg:flex lg:w-64 lg:flex-col">
        <div class="flex flex-col flex-grow pt-5 pb-4 overflow-y-auto bg-base-100 shadow-lg">
          <div class="flex items-center flex-shrink-0 px-4">
            <h2 class="text-lg font-semibold text-base-content">导航菜单</h2>
          </div>
          <nav class="mt-5 flex-1 px-2 space-y-1">
            <router-link
              v-for="item in menuItems"
              :key="item.name"
              :to="item.path"
              :class="[
                'group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors',
                $route.path === item.path
                  ? 'bg-primary text-primary-content'
                  : 'text-base-content hover:bg-base-200'
              ]"
            >
              <component 
                :is="item.icon" 
                :class="[
                  'mr-3 flex-shrink-0 h-5 w-5',
                  $route.path === item.path ? 'text-primary-content' : 'text-base-content/60'
                ]" 
              />
              {{ item.label }}
            </router-link>
          </nav>
        </div>
      </div>

      <!-- 主内容区域 -->
      <div class="flex-1 flex flex-col overflow-hidden">
        <main class="flex-1 relative overflow-y-auto focus:outline-none">
          <div class="py-6">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              <!-- 页面标题 -->
              <div class="mb-6">
                <h1 class="text-2xl font-semibold text-base-content">{{ currentPageTitle }}</h1>
                <div class="text-sm breadcrumbs">
                  <ul>
                    <li><router-link to="/admin">管理后台</router-link></li>
                    <li>{{ currentPageTitle }}</li>
                  </ul>
                </div>
              </div>
              
              <!-- 路由视图 -->
              <RouterView />
            </div>
          </div>
        </main>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

// 路由和状态管理
const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

// 菜单项配置
const menuItems = [
  {
    name: 'dashboard',
    label: '仪表盘',
    path: '/admin/dashboard',
    icon: 'DashboardIcon'
  },
  {
    name: 'variables',
    label: '变量管理',
    path: '/admin/variables',
    icon: 'VariableIcon'
  },
  {
    name: 'panels',
    label: '面板管理',
    path: '/admin/panels',
    icon: 'PanelIcon'
  },
  {
    name: 'cdk',
    label: '卡密管理',
    path: '/admin/cdk',
    icon: 'CDKIcon'
  },
  {
    name: 'plugins',
    label: '插件管理',
    path: '/admin/plugins',
    icon: 'PluginIcon'
  },
  {
    name: 'settings',
    label: '系统设置',
    path: '/admin/settings',
    icon: 'SettingsIcon'
  }
]

// 计算当前页面标题
const currentPageTitle = computed(() => {
  const currentItem = menuItems.find(item => item.path === route.path)
  return currentItem?.label || '管理后台'
})

/**
 * 处理退出登录
 */
const handleLogout = async () => {
  await authStore.logout()
  router.push('/')
}
</script>

<!-- 图标组件定义 -->
<script lang="ts">
// 仪表盘图标
export const DashboardIcon = {
  template: `
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5a2 2 0 012-2h4a2 2 0 012 2v0a2 2 0 01-2 2H10a2 2 0 01-2-2v0z" />
    </svg>
  `
}

// 变量图标
export const VariableIcon = {
  template: `
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
    </svg>
  `
}

// 面板图标
export const PanelIcon = {
  template: `
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
    </svg>
  `
}

// CDK图标
export const CDKIcon = {
  template: `
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
    </svg>
  `
}

// 插件图标
export const PluginIcon = {
  template: `
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
    </svg>
  `
}

// 设置图标
export const SettingsIcon = {
  template: `
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  `
}
</script>

<style scoped>
/* 自定义样式 */
.router-link-active {
  @apply bg-primary text-primary-content;
}
</style>
