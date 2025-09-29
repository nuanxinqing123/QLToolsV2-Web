<template>
  <div class="space-y-6">
    <!-- 统计卡片 -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <!-- 在线服务数 -->
      <div class="stat bg-base-100 shadow-lg rounded-lg">
        <div class="stat-figure text-primary">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="inline-block w-8 h-8 stroke-current">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
          </svg>
        </div>
        <div class="stat-title">在线服务</div>
        <div class="stat-value text-primary">{{ stats.onlineServices }}</div>
        <div class="stat-desc">{{ stats.onlineServicesChange }}% 比昨天</div>
      </div>

      <!-- 总面板数 -->
      <div class="stat bg-base-100 shadow-lg rounded-lg">
        <div class="stat-figure text-secondary">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="inline-block w-8 h-8 stroke-current">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"></path>
          </svg>
        </div>
        <div class="stat-title">总面板数</div>
        <div class="stat-value text-secondary">{{ stats.totalPanels }}</div>
        <div class="stat-desc">{{ stats.totalPanelsChange }}% 比昨天</div>
      </div>

      <!-- 活跃CDK -->
      <div class="stat bg-base-100 shadow-lg rounded-lg">
        <div class="stat-figure text-accent">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="inline-block w-8 h-8 stroke-current">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"></path>
          </svg>
        </div>
        <div class="stat-title">活跃CDK</div>
        <div class="stat-value text-accent">{{ stats.activeCDK }}</div>
        <div class="stat-desc">{{ stats.activeCDKChange }}% 比昨天</div>
      </div>

      <!-- 今日提交 -->
      <div class="stat bg-base-100 shadow-lg rounded-lg">
        <div class="stat-figure text-success">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="inline-block w-8 h-8 stroke-current">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"></path>
          </svg>
        </div>
        <div class="stat-title">今日提交</div>
        <div class="stat-value text-success">{{ stats.todaySubmissions }}</div>
        <div class="stat-desc">{{ stats.todaySubmissionsChange }}% 比昨天</div>
      </div>
    </div>

    <!-- 图表和最近活动 -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- 提交趋势图表 -->
      <div class="card bg-base-100 shadow-lg">
        <div class="card-body">
          <h2 class="card-title">提交趋势</h2>
          <div class="h-64 flex items-center justify-center">
            <!-- 这里可以集成图表库，暂时用占位符 -->
            <div class="text-center">
              <div class="text-4xl mb-4">📊</div>
              <p class="text-base-content/60">图表组件待集成</p>
              <p class="text-sm text-base-content/40">可使用 Chart.js 或 ECharts</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 最近活动 -->
      <div class="card bg-base-100 shadow-lg">
        <div class="card-body">
          <h2 class="card-title">最近活动</h2>
          <div class="space-y-4">
            <div v-for="activity in recentActivities" :key="activity.id" class="flex items-start space-x-3">
              <div :class="['avatar placeholder', getActivityColor(activity.type)]">
                <div class="bg-neutral text-neutral-content rounded-full w-8">
                  <span class="text-xs">{{ activity.icon }}</span>
                </div>
              </div>
              <div class="flex-1">
                <p class="text-sm">{{ activity.description }}</p>
                <p class="text-xs text-base-content/60">{{ formatTime(activity.timestamp) }}</p>
              </div>
            </div>
          </div>
          
          <!-- 查看更多 -->
          <div class="card-actions justify-end mt-4">
            <button class="btn btn-ghost btn-sm">查看全部</button>
          </div>
        </div>
      </div>
    </div>

    <!-- 系统状态 -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- 服务状态 -->
      <div class="card bg-base-100 shadow-lg">
        <div class="card-body">
          <h2 class="card-title">服务状态</h2>
          <div class="space-y-3">
            <div v-for="service in systemStatus.services" :key="service.name" class="flex justify-between items-center">
              <span class="text-sm">{{ service.name }}</span>
              <div :class="['badge', service.status === 'online' ? 'badge-success' : 'badge-error']">
                {{ service.status === 'online' ? '在线' : '离线' }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 资源使用 -->
      <div class="card bg-base-100 shadow-lg">
        <div class="card-body">
          <h2 class="card-title">资源使用</h2>
          <div class="space-y-4">
            <!-- CPU使用率 -->
            <div>
              <div class="flex justify-between text-sm mb-1">
                <span>CPU</span>
                <span>{{ systemStatus.cpu }}%</span>
              </div>
              <progress class="progress progress-primary w-full" :value="systemStatus.cpu" max="100"></progress>
            </div>
            
            <!-- 内存使用率 -->
            <div>
              <div class="flex justify-between text-sm mb-1">
                <span>内存</span>
                <span>{{ systemStatus.memory }}%</span>
              </div>
              <progress class="progress progress-secondary w-full" :value="systemStatus.memory" max="100"></progress>
            </div>
            
            <!-- 磁盘使用率 -->
            <div>
              <div class="flex justify-between text-sm mb-1">
                <span>磁盘</span>
                <span>{{ systemStatus.disk }}%</span>
              </div>
              <progress class="progress progress-accent w-full" :value="systemStatus.disk" max="100"></progress>
            </div>
          </div>
        </div>
      </div>

      <!-- 快速操作 -->
      <div class="card bg-base-100 shadow-lg">
        <div class="card-body">
          <h2 class="card-title">快速操作</h2>
          <div class="space-y-2">
            <router-link to="/admin/variables" class="btn btn-outline btn-sm w-full justify-start">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              添加变量
            </router-link>
            
            <router-link to="/admin/panels" class="btn btn-outline btn-sm w-full justify-start">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
              </svg>
              管理面板
            </router-link>
            
            <router-link to="/admin/cdk" class="btn btn-outline btn-sm w-full justify-start">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
              生成CDK
            </router-link>
            
            <router-link to="/admin/settings" class="btn btn-outline btn-sm w-full justify-start">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              系统设置
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

// 响应式数据
const stats = ref({
  onlineServices: 12,
  onlineServicesChange: 8.5,
  totalPanels: 45,
  totalPanelsChange: 12.3,
  activeCDK: 23,
  activeCDKChange: -2.1,
  todaySubmissions: 156,
  todaySubmissionsChange: 15.7
})

const recentActivities = ref([
  {
    id: 1,
    type: 'submit',
    icon: '📝',
    description: '用户提交了新的变量到服务 "京东签到"',
    timestamp: new Date(Date.now() - 5 * 60 * 1000) // 5分钟前
  },
  {
    id: 2,
    type: 'cdk',
    icon: '🔑',
    description: '生成了新的CDK密钥，有效期30天',
    timestamp: new Date(Date.now() - 15 * 60 * 1000) // 15分钟前
  },
  {
    id: 3,
    type: 'panel',
    icon: '🖥️',
    description: '面板 "QL-Panel-01" 状态更新为在线',
    timestamp: new Date(Date.now() - 30 * 60 * 1000) // 30分钟前
  },
  {
    id: 4,
    type: 'variable',
    icon: '⚙️',
    description: '创建了新的环境变量 "JD_COOKIE_NEW"',
    timestamp: new Date(Date.now() - 45 * 60 * 1000) // 45分钟前
  },
  {
    id: 5,
    type: 'system',
    icon: '🔧',
    description: '系统配置已更新',
    timestamp: new Date(Date.now() - 60 * 60 * 1000) // 1小时前
  }
])

const systemStatus = ref({
  services: [
    { name: 'API服务', status: 'online' },
    { name: '数据库', status: 'online' },
    { name: 'Redis缓存', status: 'online' },
    { name: '文件存储', status: 'online' }
  ],
  cpu: 45,
  memory: 62,
  disk: 38
})

/**
 * 获取活动类型对应的颜色
 */
const getActivityColor = (type: string): string => {
  const colors = {
    submit: 'text-primary',
    cdk: 'text-secondary',
    panel: 'text-accent',
    variable: 'text-info',
    system: 'text-warning'
  }
  return colors[type as keyof typeof colors] || 'text-neutral'
}

/**
 * 格式化时间
 */
const formatTime = (timestamp: Date): string => {
  const now = new Date()
  const diff = now.getTime() - timestamp.getTime()
  const minutes = Math.floor(diff / (1000 * 60))
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (minutes < 1) {
    return '刚刚'
  } else if (minutes < 60) {
    return `${minutes}分钟前`
  } else if (hours < 24) {
    return `${hours}小时前`
  } else {
    return `${days}天前`
  }
}

/**
 * 加载仪表盘数据
 */
const loadDashboardData = async () => {
  try {
    // 这里可以调用API获取实际数据
    // const response = await dashboardApi.getStats()
    // stats.value = response.data
    
    console.log('加载仪表盘数据...')
  } catch (error) {
    console.error('加载仪表盘数据失败:', error)
  }
}

// 组件挂载时加载数据
onMounted(() => {
  loadDashboardData()
})
</script>

<style scoped>
/* 自定义样式 */
.stat {
  padding: 1.5rem;
}

.progress {
  height: 0.5rem;
}
</style>
