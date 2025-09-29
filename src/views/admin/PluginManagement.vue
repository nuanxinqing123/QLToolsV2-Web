<template>
  <div class="space-y-6">
    <!-- 页面头部操作 -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h2 class="text-xl font-semibold">插件管理</h2>
        <p class="text-sm text-base-content/70">管理系统插件和扩展功能</p>
      </div>
      <div class="flex gap-2">
        <button 
          class="btn btn-primary btn-sm"
          @click="showInstallModal = true"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          安装插件
        </button>
        <button 
          class="btn btn-outline btn-sm"
          @click="refreshData"
          :disabled="loading"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          刷新
        </button>
        <button 
          class="btn btn-secondary btn-sm"
          @click="showMarketplace = true"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          插件市场
        </button>
      </div>
    </div>

    <!-- 统计卡片 -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div class="stat bg-base-100 shadow rounded-lg">
        <div class="stat-title">总插件数</div>
        <div class="stat-value text-primary">{{ stats.total }}</div>
      </div>
      <div class="stat bg-base-100 shadow rounded-lg">
        <div class="stat-title">已启用</div>
        <div class="stat-value text-success">{{ stats.enabled }}</div>
      </div>
      <div class="stat bg-base-100 shadow rounded-lg">
        <div class="stat-title">已禁用</div>
        <div class="stat-value text-warning">{{ stats.disabled }}</div>
      </div>
      <div class="stat bg-base-100 shadow rounded-lg">
        <div class="stat-title">需要更新</div>
        <div class="stat-value text-info">{{ stats.needUpdate }}</div>
      </div>
    </div>

    <!-- 搜索和筛选 -->
    <div class="card bg-base-100 shadow-sm">
      <div class="card-body p-4">
        <div class="flex flex-col lg:flex-row gap-4">
          <!-- 搜索框 -->
          <div class="form-control flex-1">
            <div class="input-group">
              <input 
                v-model="searchQuery"
                type="text" 
                placeholder="搜索插件名称或描述..." 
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

          <!-- 状态筛选 -->
          <div class="form-control">
            <select 
              v-model="statusFilter" 
              class="select select-bordered select-sm"
              @change="handleFilter"
            >
              <option value="">全部状态</option>
              <option value="enabled">已启用</option>
              <option value="disabled">已禁用</option>
              <option value="error">错误</option>
            </select>
          </div>

          <!-- 类型筛选 -->
          <div class="form-control">
            <select 
              v-model="typeFilter" 
              class="select select-bordered select-sm"
              @change="handleFilter"
            >
              <option value="">全部类型</option>
              <option value="core">核心插件</option>
              <option value="extension">扩展插件</option>
              <option value="theme">主题插件</option>
              <option value="tool">工具插件</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <!-- 插件列表 -->
    <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      <!-- 加载状态 -->
      <div v-if="loading" class="col-span-full flex justify-center py-12">
        <span class="loading loading-spinner loading-lg text-primary"></span>
      </div>

      <!-- 插件卡片 -->
      <div 
        v-else
        v-for="plugin in filteredPlugins" 
        :key="plugin.id"
        class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
      >
        <div class="card-body">
          <!-- 插件头部 -->
          <div class="flex justify-between items-start mb-4">
            <div class="flex items-center gap-3">
              <!-- 插件图标 -->
              <div class="avatar">
                <div class="w-12 h-12 rounded-lg bg-base-200 flex items-center justify-center">
                  <img v-if="plugin.icon" :src="plugin.icon" :alt="plugin.name" class="w-8 h-8" />
                  <span v-else class="text-2xl">🔌</span>
                </div>
              </div>
              <div>
                <h3 class="card-title text-base">{{ plugin.name }}</h3>
                <p class="text-xs text-base-content/70">v{{ plugin.version }}</p>
              </div>
            </div>
            <div class="flex flex-col gap-1">
              <div :class="['badge badge-sm', getStatusBadgeClass(plugin.status)]">
                {{ getStatusText(plugin.status) }}
              </div>
              <div :class="['badge badge-sm', getTypeBadgeClass(plugin.type)]">
                {{ getTypeText(plugin.type) }}
              </div>
            </div>
          </div>

          <!-- 插件描述 -->
          <p class="text-sm text-base-content/70 mb-4 line-clamp-2">
            {{ plugin.description }}
          </p>

          <!-- 插件信息 -->
          <div class="space-y-2 text-xs">
            <div class="flex justify-between">
              <span class="text-base-content/70">作者:</span>
              <span class="font-semibold">{{ plugin.author }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-base-content/70">安装时间:</span>
              <span class="font-semibold">{{ formatDate(plugin.installed_at) }}</span>
            </div>
            <div v-if="plugin.last_updated" class="flex justify-between">
              <span class="text-base-content/70">最后更新:</span>
              <span class="font-semibold">{{ formatDate(plugin.last_updated) }}</span>
            </div>
          </div>

          <!-- 更新提示 -->
          <div v-if="plugin.has_update" class="alert alert-info alert-sm mt-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="stroke-current shrink-0 w-4 h-4">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <span class="text-xs">有新版本 v{{ plugin.latest_version }} 可用</span>
          </div>

          <!-- 操作按钮 -->
          <div class="card-actions justify-end mt-4">
            <button 
              v-if="plugin.has_update"
              class="btn btn-info btn-xs"
              @click="updatePlugin(plugin)"
              :disabled="plugin.updating"
            >
              <span v-if="plugin.updating" class="loading loading-spinner loading-xs mr-1"></span>
              {{ plugin.updating ? '更新中' : '更新' }}
            </button>
            
            <button 
              class="btn btn-ghost btn-xs"
              @click="viewPluginDetails(plugin)"
            >
              详情
            </button>
            
            <button 
              :class="['btn btn-xs', plugin.status === 'enabled' ? 'btn-warning' : 'btn-success']"
              @click="togglePluginStatus(plugin)"
              :disabled="plugin.toggling"
            >
              <span v-if="plugin.toggling" class="loading loading-spinner loading-xs mr-1"></span>
              {{ plugin.toggling ? '处理中' : (plugin.status === 'enabled' ? '禁用' : '启用') }}
            </button>
            
            <div class="dropdown dropdown-end">
              <div tabindex="0" role="button" class="btn btn-ghost btn-xs">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
              </div>
              <ul tabindex="0" class="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-32">
                <li><a @click="configurePlugin(plugin)">配置</a></li>
                <li><a @click="exportPlugin(plugin)">导出</a></li>
                <li><a @click="uninstallPlugin(plugin)" class="text-error">卸载</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- 空状态 -->
      <div v-if="!loading && filteredPlugins.length === 0" class="col-span-full text-center py-12">
        <div class="text-6xl mb-4">🔌</div>
        <h3 class="text-lg font-semibold mb-2">暂无插件</h3>
        <p class="text-base-content/70 mb-4">开始安装您的第一个插件</p>
        <button 
          class="btn btn-primary"
          @click="showInstallModal = true"
        >
          安装插件
        </button>
      </div>
    </div>

    <!-- 安装插件弹窗 -->
    <PluginInstallModal
      v-model:show="showInstallModal"
      @success="handlePluginInstalled"
    />

    <!-- 插件详情弹窗 -->
    <PluginDetailsModal
      v-model:show="showDetailsModal"
      :plugin="selectedPlugin"
    />

    <!-- 插件市场弹窗 -->
    <PluginMarketplaceModal
      v-model:show="showMarketplace"
      @install="handlePluginInstalled"
    />

    <!-- 卸载确认弹窗 -->
    <ConfirmModal
      v-model:show="showUninstallModal"
      title="卸载插件"
      :message="`确定要卸载插件 "${uninstallingPlugin?.name}" 吗？此操作不可撤销。`"
      confirm-text="卸载"
      confirm-class="btn-error"
      type="error"
      @confirm="handleUninstallConfirm"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import PluginInstallModal from '../../components/admin/PluginInstallModal.vue'
import PluginDetailsModal from '../../components/admin/PluginDetailsModal.vue'
import PluginMarketplaceModal from '../../components/admin/PluginMarketplaceModal.vue'
import ConfirmModal from '../../components/common/ConfirmModal.vue'
import toast from '../../utils/toast'

// 插件数据接口
interface Plugin {
  id: number
  name: string
  version: string
  latest_version?: string
  description: string
  author: string
  type: 'core' | 'extension' | 'theme' | 'tool'
  status: 'enabled' | 'disabled' | 'error'
  icon?: string
  installed_at: string
  last_updated?: string
  has_update: boolean
  config?: any
  updating?: boolean
  toggling?: boolean
}

// 响应式数据
const loading = ref(false)
const showInstallModal = ref(false)
const showDetailsModal = ref(false)
const showMarketplace = ref(false)
const showUninstallModal = ref(false)
const selectedPlugin = ref<Plugin | null>(null)
const uninstallingPlugin = ref<Plugin | null>(null)

// 搜索和筛选
const searchQuery = ref('')
const statusFilter = ref('')
const typeFilter = ref('')

// 模拟数据
const plugins = ref<Plugin[]>([
  {
    id: 1,
    name: '自动备份插件',
    version: '1.2.0',
    latest_version: '1.3.0',
    description: '自动备份系统数据和配置文件，支持定时备份和增量备份',
    author: 'QLTools Team',
    type: 'core',
    status: 'enabled',
    icon: '💾',
    installed_at: '2024-01-15T10:30:00Z',
    last_updated: '2024-01-20T15:20:00Z',
    has_update: true
  },
  {
    id: 2,
    name: '通知推送插件',
    version: '2.1.5',
    description: '支持多种通知方式：邮件、微信、钉钉、Telegram等',
    author: 'Community',
    type: 'extension',
    status: 'enabled',
    icon: '📢',
    installed_at: '2024-01-10T09:15:00Z',
    last_updated: '2024-01-18T12:30:00Z',
    has_update: false
  },
  {
    id: 3,
    name: '深色主题',
    version: '1.0.2',
    description: '优雅的深色主题，保护眼睛，提升夜间使用体验',
    author: 'UI Designer',
    type: 'theme',
    status: 'disabled',
    icon: '🌙',
    installed_at: '2024-01-08T14:45:00Z',
    has_update: false
  },
  {
    id: 4,
    name: '日志分析工具',
    version: '0.9.8',
    latest_version: '1.0.0',
    description: '强大的日志分析和可视化工具，帮助快速定位问题',
    author: 'DevOps Team',
    type: 'tool',
    status: 'error',
    icon: '📊',
    installed_at: '2024-01-05T11:20:00Z',
    has_update: true
  }
])

// 计算属性
const stats = computed(() => {
  const total = plugins.value.length
  const enabled = plugins.value.filter(p => p.status === 'enabled').length
  const disabled = plugins.value.filter(p => p.status === 'disabled').length
  const needUpdate = plugins.value.filter(p => p.has_update).length
  
  return { total, enabled, disabled, needUpdate }
})

const filteredPlugins = computed(() => {
  let result = [...plugins.value]

  // 搜索过滤
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(plugin => 
      plugin.name.toLowerCase().includes(query) ||
      plugin.description.toLowerCase().includes(query) ||
      plugin.author.toLowerCase().includes(query)
    )
  }

  // 状态过滤
  if (statusFilter.value) {
    result = result.filter(plugin => plugin.status === statusFilter.value)
  }

  // 类型过滤
  if (typeFilter.value) {
    result = result.filter(plugin => plugin.type === typeFilter.value)
  }

  return result
})

/**
 * 获取状态徽章样式
 */
const getStatusBadgeClass = (status: string): string => {
  switch (status) {
    case 'enabled':
      return 'badge-success'
    case 'disabled':
      return 'badge-warning'
    case 'error':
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
    case 'enabled':
      return '已启用'
    case 'disabled':
      return '已禁用'
    case 'error':
      return '错误'
    default:
      return '未知'
  }
}

/**
 * 获取类型徽章样式
 */
const getTypeBadgeClass = (type: string): string => {
  switch (type) {
    case 'core':
      return 'badge-primary'
    case 'extension':
      return 'badge-secondary'
    case 'theme':
      return 'badge-accent'
    case 'tool':
      return 'badge-info'
    default:
      return 'badge-ghost'
  }
}

/**
 * 获取类型文本
 */
const getTypeText = (type: string): string => {
  switch (type) {
    case 'core':
      return '核心'
    case 'extension':
      return '扩展'
    case 'theme':
      return '主题'
    case 'tool':
      return '工具'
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
 * 处理搜索
 */
const handleSearch = () => {
  // 搜索逻辑已在计算属性中处理
}

/**
 * 处理筛选
 */
const handleFilter = () => {
  // 筛选逻辑已在计算属性中处理
}

/**
 * 刷新数据
 */
const refreshData = async () => {
  try {
    loading.value = true
    // 这里调用API获取数据
    await new Promise(resolve => setTimeout(resolve, 1000))
    toast.success('数据刷新成功')
  } catch (error) {
    console.error('刷新数据失败:', error)
    toast.error('刷新数据失败')
  } finally {
    loading.value = false
  }
}

/**
 * 更新插件
 */
const updatePlugin = async (plugin: Plugin) => {
  try {
    plugin.updating = true
    // 这里调用API更新插件
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    plugin.version = plugin.latest_version!
    plugin.has_update = false
    plugin.last_updated = new Date().toISOString()
    delete plugin.latest_version
    
    toast.success(`插件 ${plugin.name} 更新成功`)
  } catch (error) {
    console.error('更新插件失败:', error)
    toast.error(`插件 ${plugin.name} 更新失败`)
  } finally {
    plugin.updating = false
  }
}

/**
 * 切换插件状态
 */
const togglePluginStatus = async (plugin: Plugin) => {
  try {
    plugin.toggling = true
    const newStatus = plugin.status === 'enabled' ? 'disabled' : 'enabled'
    
    // 这里调用API切换状态
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    plugin.status = newStatus
    toast.success(`插件 ${plugin.name} 已${newStatus === 'enabled' ? '启用' : '禁用'}`)
  } catch (error) {
    console.error('切换插件状态失败:', error)
    toast.error(`插件 ${plugin.name} 状态切换失败`)
  } finally {
    plugin.toggling = false
  }
}

/**
 * 查看插件详情
 */
const viewPluginDetails = (plugin: Plugin) => {
  selectedPlugin.value = plugin
  showDetailsModal.value = true
}

/**
 * 配置插件
 */
const configurePlugin = (plugin: Plugin) => {
  toast.info(`配置插件 ${plugin.name}`)
  // 这里可以打开插件配置页面
}

/**
 * 导出插件
 */
const exportPlugin = (plugin: Plugin) => {
  try {
    const pluginData = {
      name: plugin.name,
      version: plugin.version,
      description: plugin.description,
      author: plugin.author,
      type: plugin.type,
      config: plugin.config || {}
    }
    
    const blob = new Blob([JSON.stringify(pluginData, null, 2)], { type: 'application/json' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `${plugin.name}_v${plugin.version}.json`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    toast.success(`插件 ${plugin.name} 导出成功`)
  } catch (error) {
    console.error('导出插件失败:', error)
    toast.error('导出插件失败')
  }
}

/**
 * 卸载插件
 */
const uninstallPlugin = (plugin: Plugin) => {
  uninstallingPlugin.value = plugin
  showUninstallModal.value = true
}

/**
 * 确认卸载插件
 */
const handleUninstallConfirm = async () => {
  if (!uninstallingPlugin.value) return

  try {
    // 这里调用API卸载插件
    const index = plugins.value.findIndex(p => p.id === uninstallingPlugin.value!.id)
    if (index > -1) {
      plugins.value.splice(index, 1)
    }
    
    toast.success(`插件 ${uninstallingPlugin.value.name} 卸载成功`)
    showUninstallModal.value = false
    uninstallingPlugin.value = null
  } catch (error) {
    console.error('卸载插件失败:', error)
    toast.error('卸载插件失败')
  }
}

/**
 * 处理插件安装成功
 */
const handlePluginInstalled = (plugin: Plugin) => {
  plugins.value.unshift(plugin)
  showInstallModal.value = false
  showMarketplace.value = false
}

// 组件挂载时加载数据
onMounted(() => {
  refreshData()
})
</script>

<style scoped>
/* 自定义样式 */
.stat {
  padding: 1rem;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
