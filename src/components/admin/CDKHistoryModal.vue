<template>
  <dialog :class="['modal', { 'modal-open': show }]">
    <div class="modal-box max-w-4xl">
      <!-- 关闭按钮 -->
      <form method="dialog">
        <button 
          class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          @click="closeModal"
        >
          ✕
        </button>
      </form>

      <!-- 标题 -->
      <h3 class="font-bold text-lg mb-6">
        CDK使用历史 - {{ cdk?.key }}
      </h3>

      <!-- CDK信息 -->
      <div v-if="cdk" class="bg-base-200 rounded-lg p-4 mb-6">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span class="text-base-content/70">总次数:</span>
            <span class="font-semibold ml-2">{{ cdk.total_uses }}</span>
          </div>
          <div>
            <span class="text-base-content/70">剩余次数:</span>
            <span class="font-semibold ml-2">{{ cdk.remaining_uses }}</span>
          </div>
          <div>
            <span class="text-base-content/70">状态:</span>
            <span :class="['badge badge-sm ml-2', getStatusBadgeClass(cdk.status)]">
              {{ getStatusText(cdk.status) }}
            </span>
          </div>
          <div>
            <span class="text-base-content/70">过期时间:</span>
            <span class="font-semibold ml-2">{{ formatDate(cdk.expires_at) }}</span>
          </div>
        </div>
      </div>

      <!-- 使用统计 -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div class="stat bg-base-100 shadow rounded-lg">
          <div class="stat-title">总使用次数</div>
          <div class="stat-value text-primary text-2xl">{{ usageStats.totalUsed }}</div>
        </div>
        <div class="stat bg-base-100 shadow rounded-lg">
          <div class="stat-title">今日使用</div>
          <div class="stat-value text-secondary text-2xl">{{ usageStats.todayUsed }}</div>
        </div>
        <div class="stat bg-base-100 shadow rounded-lg">
          <div class="stat-title">使用率</div>
          <div class="stat-value text-accent text-2xl">{{ usageStats.usageRate }}%</div>
        </div>
      </div>

      <!-- 搜索和筛选 -->
      <div class="flex flex-col sm:flex-row gap-4 mb-4">
        <!-- 搜索框 -->
        <div class="form-control flex-1">
          <div class="input-group">
            <input 
              v-model="searchQuery"
              type="text" 
              placeholder="搜索IP地址或环境变量..." 
              class="input input-bordered input-sm flex-1"
              @input="handleSearch"
            />
            <button class="btn btn-square btn-sm">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>

        <!-- 日期筛选 -->
        <div class="form-control">
          <select 
            v-model="dateFilter" 
            class="select select-bordered select-sm"
            @change="handleFilter"
          >
            <option value="">全部时间</option>
            <option value="today">今天</option>
            <option value="week">最近7天</option>
            <option value="month">最近30天</option>
          </select>
        </div>
      </div>

      <!-- 使用历史列表 -->
      <div class="card bg-base-100 shadow">
        <div class="card-body p-0">
          <!-- 加载状态 -->
          <div v-if="loading" class="flex justify-center py-8">
            <span class="loading loading-spinner loading-lg text-primary"></span>
          </div>

          <!-- 数据表格 -->
          <div v-else-if="paginatedHistory.length > 0" class="overflow-x-auto">
            <table class="table table-zebra table-sm">
              <thead>
                <tr>
                  <th>使用时间</th>
                  <th>环境变量</th>
                  <th>IP地址</th>
                  <th>用户代理</th>
                  <th>状态</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="record in paginatedHistory" :key="record.id">
                  <td>
                    <span class="text-sm">{{ formatDateTime(record.used_at) }}</span>
                  </td>
                  <td>
                    <span class="font-mono text-sm">{{ record.env_name }}</span>
                  </td>
                  <td>
                    <span class="font-mono text-sm">{{ record.ip_address }}</span>
                  </td>
                  <td>
                    <span class="text-sm text-base-content/70 max-w-xs truncate block">
                      {{ record.user_agent }}
                    </span>
                  </td>
                  <td>
                    <span :class="['badge badge-sm', record.success ? 'badge-success' : 'badge-error']">
                      {{ record.success ? '成功' : '失败' }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- 空状态 -->
          <div v-else class="text-center py-8">
            <div class="text-4xl mb-4">📋</div>
            <h4 class="text-lg font-semibold mb-2">暂无使用记录</h4>
            <p class="text-base-content/70">该CDK还未被使用过</p>
          </div>

          <!-- 分页 -->
          <div v-if="totalPages > 1" class="flex justify-center py-4">
            <div class="join">
              <button 
                class="join-item btn btn-sm"
                :disabled="currentPage === 1"
                @click="goToPage(currentPage - 1)"
              >
                «
              </button>
              <button 
                v-for="page in visiblePages" 
                :key="page"
                class="join-item btn btn-sm"
                :class="{ 'btn-active': page === currentPage }"
                @click="goToPage(page)"
              >
                {{ page }}
              </button>
              <button 
                class="join-item btn btn-sm"
                :disabled="currentPage === totalPages"
                @click="goToPage(currentPage + 1)"
              >
                »
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 关闭按钮 -->
      <div class="modal-action">
        <button 
          class="btn btn-ghost"
          @click="closeModal"
        >
          关闭
        </button>
        <button 
          class="btn btn-primary"
          @click="exportHistory"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          导出记录
        </button>
      </div>
    </div>

    <!-- 点击背景关闭 -->
    <form method="dialog" class="modal-backdrop">
      <button @click="closeModal">close</button>
    </form>
  </dialog>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import toast from '../../utils/toast'

// CDK数据接口
interface CDK {
  id: number
  key: string
  total_uses: number
  remaining_uses: number
  status: 'valid' | 'exhausted' | 'expired'
  expires_at: string
  created_at: string
  updated_at: string
  remarks?: string
}

// 使用记录接口
interface UsageRecord {
  id: number
  cdk_id: number
  env_name: string
  ip_address: string
  user_agent: string
  used_at: string
  success: boolean
}

// Props 和 Emits
interface Props {
  show: boolean
  cdk?: CDK | null
}

interface Emits {
  (e: 'update:show', value: boolean): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// 响应式数据
const loading = ref(false)
const searchQuery = ref('')
const dateFilter = ref('')
const currentPage = ref(1)
const pageSize = ref(10)

// 模拟使用历史数据
const usageHistory = ref<UsageRecord[]>([
  {
    id: 1,
    cdk_id: 1,
    env_name: 'JD_COOKIE',
    ip_address: '192.168.1.100',
    user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    used_at: '2024-01-20T10:30:00Z',
    success: true
  },
  {
    id: 2,
    cdk_id: 1,
    env_name: 'TAOBAO_COOKIE',
    ip_address: '192.168.1.101',
    user_agent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
    used_at: '2024-01-19T15:20:00Z',
    success: true
  },
  {
    id: 3,
    cdk_id: 1,
    env_name: 'JD_COOKIE',
    ip_address: '192.168.1.102',
    user_agent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_7_1 like Mac OS X)',
    used_at: '2024-01-18T09:15:00Z',
    success: false
  }
])

// 计算属性
const usageStats = computed(() => {
  if (!props.cdk) return { totalUsed: 0, todayUsed: 0, usageRate: 0 }
  
  const totalUsed = props.cdk.total_uses - props.cdk.remaining_uses
  const today = new Date().toDateString()
  const todayUsed = usageHistory.value.filter(record => 
    new Date(record.used_at).toDateString() === today
  ).length
  const usageRate = Math.round((totalUsed / props.cdk.total_uses) * 100)
  
  return { totalUsed, todayUsed, usageRate }
})

const filteredHistory = computed(() => {
  let result = [...usageHistory.value]

  // 搜索过滤
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(record => 
      record.env_name.toLowerCase().includes(query) ||
      record.ip_address.toLowerCase().includes(query) ||
      record.user_agent.toLowerCase().includes(query)
    )
  }

  // 日期过滤
  if (dateFilter.value) {
    const now = new Date()
    const filterDate = new Date()
    
    switch (dateFilter.value) {
      case 'today':
        filterDate.setHours(0, 0, 0, 0)
        break
      case 'week':
        filterDate.setDate(now.getDate() - 7)
        break
      case 'month':
        filterDate.setDate(now.getDate() - 30)
        break
    }
    
    result = result.filter(record => 
      new Date(record.used_at) >= filterDate
    )
  }

  // 按时间倒序排列
  result.sort((a, b) => new Date(b.used_at).getTime() - new Date(a.used_at).getTime())

  return result
})

const totalPages = computed(() => Math.ceil(filteredHistory.value.length / pageSize.value))

const paginatedHistory = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredHistory.value.slice(start, end)
})

const visiblePages = computed(() => {
  const pages = []
  const start = Math.max(1, currentPage.value - 2)
  const end = Math.min(totalPages.value, currentPage.value + 2)
  
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  
  return pages
})

/**
 * 获取状态徽章样式
 */
const getStatusBadgeClass = (status: string): string => {
  switch (status) {
    case 'valid':
      return 'badge-success'
    case 'exhausted':
      return 'badge-warning'
    case 'expired':
      return 'badge-error'
    default:
      return 'badge-ghost'
  }
}

/**
 * 获取状态文本
 */
const getStatusText = (status: string): string => {
  switch (status) {
    case 'valid':
      return '有效'
    case 'exhausted':
      return '已用完'
    case 'expired':
      return '已过期'
    default:
      return '未知'
  }
}

/**
 * 格式化日期
 */
const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  })
}

/**
 * 格式化日期时间
 */
const formatDateTime = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}

/**
 * 处理搜索
 */
const handleSearch = () => {
  currentPage.value = 1
}

/**
 * 处理筛选
 */
const handleFilter = () => {
  currentPage.value = 1
}

/**
 * 跳转到指定页面
 */
const goToPage = (page: number) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}

/**
 * 加载使用历史
 */
const loadUsageHistory = async () => {
  if (!props.cdk) return

  try {
    loading.value = true
    // 这里调用API获取使用历史
    // const response = await cdkApi.getUsageHistory(props.cdk.id)
    // usageHistory.value = response.data
    
    await new Promise(resolve => setTimeout(resolve, 1000)) // 模拟加载
  } catch (error) {
    console.error('加载使用历史失败:', error)
    toast.error('加载使用历史失败')
  } finally {
    loading.value = false
  }
}

/**
 * 导出使用记录
 */
const exportHistory = () => {
  try {
    const csvContent = [
      '使用时间,环境变量,IP地址,用户代理,状态',
      ...filteredHistory.value.map(record => [
        formatDateTime(record.used_at),
        record.env_name,
        record.ip_address,
        record.user_agent.replace(/,/g, '，'), // 替换逗号避免CSV格式问题
        record.success ? '成功' : '失败'
      ].join(','))
    ].join('\n')
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `CDK使用记录_${props.cdk?.key}_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    toast.success('使用记录导出成功')
  } catch (error) {
    console.error('导出失败:', error)
    toast.error('导出失败')
  }
}

/**
 * 关闭弹窗
 */
const closeModal = () => {
  emit('update:show', false)
  searchQuery.value = ''
  dateFilter.value = ''
  currentPage.value = 1
}

// 监听弹窗显示状态
watch(() => props.show, (newVal) => {
  if (newVal && props.cdk) {
    loadUsageHistory()
  }
})
</script>

<style scoped>
/* 自定义样式 */
.modal-box {
  max-height: 90vh;
  overflow-y: auto;
}

.stat {
  padding: 1rem;
}

.truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
