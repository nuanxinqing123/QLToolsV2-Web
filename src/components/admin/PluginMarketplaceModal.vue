<template>
  <dialog :class="['modal', { 'modal-open': show }]">
    <div class="modal-box max-w-6xl">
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
      <h3 class="font-bold text-lg mb-6">插件市场</h3>

      <!-- 搜索和筛选 -->
      <div class="flex flex-col lg:flex-row gap-4 mb-6">
        <div class="form-control flex-1">
          <div class="input-group">
            <input 
              v-model="searchQuery"
              type="text" 
              placeholder="搜索插件..." 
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

        <div class="form-control">
          <select 
            v-model="categoryFilter" 
            class="select select-bordered select-sm"
            @change="handleFilter"
          >
            <option value="">全部分类</option>
            <option value="automation">自动化</option>
            <option value="notification">通知</option>
            <option value="backup">备份</option>
            <option value="security">安全</option>
            <option value="ui">界面</option>
          </select>
        </div>

        <div class="form-control">
          <select 
            v-model="sortBy" 
            class="select select-bordered select-sm"
            @change="handleSort"
          >
            <option value="popularity">热门度</option>
            <option value="rating">评分</option>
            <option value="updated">更新时间</option>
            <option value="downloads">下载量</option>
          </select>
        </div>
      </div>

      <!-- 插件列表 -->
      <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
        <!-- 加载状态 -->
        <div v-if="loading" class="col-span-full flex justify-center py-8">
          <span class="loading loading-spinner loading-lg text-primary"></span>
        </div>

        <!-- 插件卡片 -->
        <div 
          v-else
          v-for="plugin in filteredPlugins" 
          :key="plugin.id"
          class="card bg-base-100 border hover:shadow-lg transition-shadow"
        >
          <div class="card-body p-4">
            <!-- 插件头部 -->
            <div class="flex items-start gap-3 mb-3">
              <div class="avatar">
                <div class="w-10 h-10 rounded bg-base-200 flex items-center justify-center">
                  <img v-if="plugin.icon" :src="plugin.icon" :alt="plugin.name" class="w-6 h-6" />
                  <span v-else class="text-lg">🔌</span>
                </div>
              </div>
              <div class="flex-1 min-w-0">
                <h4 class="font-semibold text-sm truncate">{{ plugin.name }}</h4>
                <p class="text-xs text-base-content/70">{{ plugin.author }}</p>
              </div>
              <div class="text-right">
                <div class="text-xs text-base-content/70">v{{ plugin.version }}</div>
                <div class="flex items-center gap-1 mt-1">
                  <div class="rating rating-xs">
                    <input 
                      v-for="i in 5" 
                      :key="i"
                      type="radio" 
                      :class="['mask mask-star-2', i <= plugin.rating ? 'bg-orange-400' : 'bg-gray-300']"
                      disabled
                    />
                  </div>
                  <span class="text-xs">({{ plugin.rating }})</span>
                </div>
              </div>
            </div>

            <!-- 插件描述 -->
            <p class="text-xs text-base-content/70 line-clamp-2 mb-3">
              {{ plugin.description }}
            </p>

            <!-- 插件标签 -->
            <div class="flex flex-wrap gap-1 mb-3">
              <div class="badge badge-outline badge-xs">{{ getCategoryText(plugin.category) }}</div>
              <div v-if="plugin.featured" class="badge badge-primary badge-xs">推荐</div>
              <div v-if="plugin.free" class="badge badge-success badge-xs">免费</div>
            </div>

            <!-- 统计信息 -->
            <div class="flex justify-between text-xs text-base-content/70 mb-3">
              <span>{{ formatDownloads(plugin.downloads) }} 下载</span>
              <span>{{ formatDate(plugin.updated_at) }}</span>
            </div>

            <!-- 操作按钮 -->
            <div class="flex gap-2">
              <button 
                class="btn btn-outline btn-xs flex-1"
                @click="viewPluginDetails(plugin)"
              >
                详情
              </button>
              <button 
                class="btn btn-primary btn-xs flex-1"
                @click="installPlugin(plugin)"
                :disabled="plugin.installing || isInstalled(plugin)"
              >
                <span v-if="plugin.installing" class="loading loading-spinner loading-xs mr-1"></span>
                {{ plugin.installing ? '安装中' : (isInstalled(plugin) ? '已安装' : '安装') }}
              </button>
            </div>
          </div>
        </div>

        <!-- 空状态 -->
        <div v-if="!loading && filteredPlugins.length === 0" class="col-span-full text-center py-8">
          <div class="text-4xl mb-4">🔍</div>
          <h4 class="text-lg font-semibold mb-2">未找到插件</h4>
          <p class="text-base-content/70">尝试调整搜索条件或筛选器</p>
        </div>
      </div>

      <!-- 分页 -->
      <div v-if="totalPages > 1" class="flex justify-center mt-6">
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

      <!-- 关闭按钮 -->
      <div class="modal-action">
        <button class="btn btn-ghost" @click="closeModal">
          关闭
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
import { ref, computed, onMounted } from 'vue'
import toast from '../../utils/toast'

// 市场插件接口
interface MarketplacePlugin {
  id: string
  name: string
  version: string
  description: string
  author: string
  category: string
  icon?: string
  rating: number
  downloads: number
  updated_at: string
  featured: boolean
  free: boolean
  installing?: boolean
}

// Props 和 Emits
interface Props {
  show: boolean
}

interface Emits {
  (e: 'update:show', value: boolean): void
  (e: 'install', plugin: any): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// 响应式数据
const loading = ref(false)
const searchQuery = ref('')
const categoryFilter = ref('')
const sortBy = ref('popularity')
const currentPage = ref(1)
const pageSize = ref(9)

// 已安装插件列表（模拟）
const installedPlugins = ref(['auto-backup', 'notification-push'])

// 模拟市场插件数据
const marketplacePlugins = ref<MarketplacePlugin[]>([
  {
    id: 'auto-backup',
    name: '自动备份插件',
    version: '1.3.0',
    description: '自动备份系统数据和配置文件，支持定时备份和增量备份，确保数据安全。',
    author: 'QLTools Team',
    category: 'backup',
    rating: 4.8,
    downloads: 15420,
    updated_at: '2024-01-20T10:30:00Z',
    featured: true,
    free: true
  },
  {
    id: 'notification-push',
    name: '通知推送插件',
    version: '2.1.5',
    description: '支持多种通知方式：邮件、微信、钉钉、Telegram等，实时推送系统状态。',
    author: 'Community',
    category: 'notification',
    rating: 4.6,
    downloads: 8930,
    updated_at: '2024-01-18T15:20:00Z',
    featured: true,
    free: true
  },
  {
    id: 'security-monitor',
    name: '安全监控插件',
    version: '1.0.5',
    description: '实时监控系统安全状态，检测异常登录和可疑活动，保护系统安全。',
    author: 'Security Team',
    category: 'security',
    rating: 4.4,
    downloads: 5670,
    updated_at: '2024-01-15T09:45:00Z',
    featured: false,
    free: false
  },
  {
    id: 'ui-theme-dark',
    name: '深色主题包',
    version: '2.0.1',
    description: '精美的深色主题集合，包含多种配色方案，提升用户体验。',
    author: 'UI Designer',
    category: 'ui',
    rating: 4.7,
    downloads: 12340,
    updated_at: '2024-01-12T14:30:00Z',
    featured: false,
    free: true
  },
  {
    id: 'task-scheduler',
    name: '任务调度器',
    version: '1.5.2',
    description: '强大的任务调度和自动化工具，支持复杂的调度规则和条件执行。',
    author: 'Automation Team',
    category: 'automation',
    rating: 4.5,
    downloads: 7890,
    updated_at: '2024-01-10T11:15:00Z',
    featured: false,
    free: true
  }
])

// 计算属性
const filteredPlugins = computed(() => {
  let result = [...marketplacePlugins.value]

  // 搜索过滤
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(plugin => 
      plugin.name.toLowerCase().includes(query) ||
      plugin.description.toLowerCase().includes(query) ||
      plugin.author.toLowerCase().includes(query)
    )
  }

  // 分类过滤
  if (categoryFilter.value) {
    result = result.filter(plugin => plugin.category === categoryFilter.value)
  }

  // 排序
  result.sort((a, b) => {
    switch (sortBy.value) {
      case 'rating':
        return b.rating - a.rating
      case 'updated':
        return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
      case 'downloads':
        return b.downloads - a.downloads
      case 'popularity':
      default:
        return (b.downloads * b.rating) - (a.downloads * a.rating)
    }
  })

  return result
})

const totalPages = computed(() => Math.ceil(filteredPlugins.value.length / pageSize.value))

const paginatedPlugins = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredPlugins.value.slice(start, end)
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
 * 获取分类文本
 */
const getCategoryText = (category: string): string => {
  const categories = {
    automation: '自动化',
    notification: '通知',
    backup: '备份',
    security: '安全',
    ui: '界面'
  }
  return categories[category as keyof typeof categories] || category
}

/**
 * 格式化下载量
 */
const formatDownloads = (downloads: number): string => {
  if (downloads >= 10000) {
    return Math.floor(downloads / 1000) + 'k'
  }
  return downloads.toString()
}

/**
 * 格式化日期
 */
const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  const now = new Date()
  const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))
  
  if (diffDays === 0) {
    return '今天'
  } else if (diffDays < 30) {
    return `${diffDays}天前`
  } else {
    return date.toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' })
  }
}

/**
 * 检查插件是否已安装
 */
const isInstalled = (plugin: MarketplacePlugin): boolean => {
  return installedPlugins.value.includes(plugin.id)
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
 * 处理排序
 */
const handleSort = () => {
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
 * 查看插件详情
 */
const viewPluginDetails = (plugin: MarketplacePlugin) => {
  toast.info(`查看插件详情: ${plugin.name}`)
}

/**
 * 安装插件
 */
const installPlugin = async (plugin: MarketplacePlugin) => {
  if (isInstalled(plugin)) {
    toast.warning('插件已安装')
    return
  }

  try {
    plugin.installing = true
    
    // 模拟安装过程
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // 添加到已安装列表
    installedPlugins.value.push(plugin.id)
    
    // 创建插件对象
    const newPlugin = {
      id: Date.now(),
      name: plugin.name,
      version: plugin.version,
      description: plugin.description,
      author: plugin.author,
      type: 'extension',
      status: 'enabled',
      installed_at: new Date().toISOString(),
      has_update: false
    }
    
    toast.success(`插件 ${plugin.name} 安装成功`)
    emit('install', newPlugin)
  } catch (error) {
    console.error('安装插件失败:', error)
    toast.error('安装插件失败')
  } finally {
    plugin.installing = false
  }
}

/**
 * 加载市场数据
 */
const loadMarketplaceData = async () => {
  try {
    loading.value = true
    // 这里调用API获取市场数据
    await new Promise(resolve => setTimeout(resolve, 1000))
  } catch (error) {
    console.error('加载市场数据失败:', error)
    toast.error('加载市场数据失败')
  } finally {
    loading.value = false
  }
}

/**
 * 关闭弹窗
 */
const closeModal = () => {
  emit('update:show', false)
  searchQuery.value = ''
  categoryFilter.value = ''
  currentPage.value = 1
}

// 组件挂载时加载数据
onMounted(() => {
  if (props.show) {
    loadMarketplaceData()
  }
})
</script>

<style scoped>
/* 自定义样式 */
.modal-box {
  max-height: 90vh;
  overflow-y: auto;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
