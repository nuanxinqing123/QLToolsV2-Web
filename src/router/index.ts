import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { getAccessToken } from '../api/config/interceptors'

// 懒加载页面组件
const HomePage = () => import('../views/HomePage.vue')
const AdminLayout = () => import('../layouts/AdminLayout.vue')
const Dashboard = () => import('../views/admin/Dashboard.vue')
const VariableManagement = () => import('../views/admin/VariableManagement.vue')
const PanelManagement = () => import('../views/admin/PanelManagement.vue')
const CDKManagement = () => import('../views/admin/CDKManagement.vue')
const PluginManagement = () => import('../views/admin/PluginManagement.vue')
const SystemSettings = () => import('../views/admin/SystemSettings.vue')

/**
 * 路由配置
 */
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: HomePage,
    meta: {
      title: 'QLTools V2 - 公开接口服务',
      requiresAuth: false
    }
  },
  {
    path: '/admin',
    component: AdminLayout,
    meta: {
      requiresAuth: true
    },
    children: [
      {
        path: '',
        redirect: '/admin/dashboard'
      },
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: Dashboard,
        meta: {
          title: '仪表盘',
          requiresAuth: true
        }
      },
      {
        path: 'variables',
        name: 'VariableManagement',
        component: VariableManagement,
        meta: {
          title: '变量管理',
          requiresAuth: true
        }
      },
      {
        path: 'panels',
        name: 'PanelManagement',
        component: PanelManagement,
        meta: {
          title: '面板管理',
          requiresAuth: true
        }
      },
      {
        path: 'cdk',
        name: 'CDKManagement',
        component: CDKManagement,
        meta: {
          title: '卡密管理',
          requiresAuth: true
        }
      },
      {
        path: 'plugins',
        name: 'PluginManagement',
        component: PluginManagement,
        meta: {
          title: '插件管理',
          requiresAuth: true
        }
      },
      {
        path: 'settings',
        name: 'SystemSettings',
        component: SystemSettings,
        meta: {
          title: '系统设置',
          requiresAuth: true
        }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    redirect: '/'
  }
]

/**
 * 创建路由实例
 */
const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(_, __, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

/**
 * 路由守卫 - 身份验证检查
 */
router.beforeEach((to, _, next) => {
  // 设置页面标题
  if (to.meta?.title) {
    document.title = to.meta.title as string
  }

  // 检查是否需要身份验证
  if (to.meta?.requiresAuth) {
    const token = getAccessToken()
    if (!token) {
      // 未登录，重定向到首页并显示登录弹窗
      next({ path: '/', query: { showLogin: 'true' } })
      return
    }
  }

  next()
})

export default router
