<template>
  <div class="space-y-6">
    <!-- 页面头部操作 -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h2 class="text-xl font-semibold">面板管理</h2>
        <p class="text-sm text-base-content/70">管理青龙面板连接和状态</p>
      </div>
      <div class="flex gap-2">
        <button 
          class="btn btn-primary btn-sm"
          @click="showCreateModal = true"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          添加面板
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
          @click="testAllConnections"
          :disabled="testing"
        >
          <span v-if="testing" class="loading loading-spinner loading-sm mr-1"></span>
          <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {{ testing ? '测试中' : '测试连接' }}
        </button>
      </div>
    </div>

    <!-- 统计卡片 -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div class="stat bg-base-100 shadow rounded-lg">
        <div class="stat-title">总面板数</div>
        <div class="stat-value text-primary">{{ stats.total }}</div>
      </div>
      <div class="stat bg-base-100 shadow rounded-lg">
        <div class="stat-title">在线面板</div>
        <div class="stat-value text-success">{{ stats.online }}</div>
      </div>
      <div class="stat bg-base-100 shadow rounded-lg">
        <div class="stat-title">离线面板</div>
        <div class="stat-value text-error">{{ stats.offline }}</div>
      </div>
      <div class="stat bg-base-100 shadow rounded-lg">
        <div class="stat-title">总容器数</div>
        <div class="stat-value text-info">{{ stats.totalContainers }}</div>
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
                placeholder="搜索面板名称或地址..." 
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
              <option value="online">在线</option>
              <option value="offline">离线</option>
              <option value="error">错误</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <!-- 面板列表 -->
    <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      <!-- 加载状态 -->
      <div v-if="loading" class="col-span-full flex justify-center py-12">
        <span class="loading loading-spinner loading-lg text-primary"></span>
      </div>

      <!-- 面板卡片 -->
      <div 
        v-else
        v-for="panel in filteredPanels" 
        :key="panel.id"
        class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
      >
        <div class="card-body">
          <!-- 面板头部 -->
          <div class="flex justify-between items-start mb-4">
            <div>
              <h3 class="card-title text-lg">{{ panel.name }}</h3>
              <p class="text-sm text-base-content/70">{{ panel.host }}</p>
            </div>
            <div :class="['badge', getStatusBadgeClass(panel.status)]">
              {{ getStatusText(panel.status) }}
            </div>
          </div>

          <!-- 面板信息 -->
          <div class="space-y-2 text-sm">
            <div class="flex justify-between">
              <span class="text-base-content/70">容器数量:</span>
              <span class="font-semibold">{{ panel.container_count }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-base-content/70">最后同步:</span>
              <span class="font-semibold">{{ formatTime(panel.last_sync) }}</span>
            </div>
            <div v-if="panel.version" class="flex justify-between">
              <span class="text-base-content/70">版本:</span>
              <span class="font-semibold">{{ panel.version }}</span>
            </div>
          </div>

          <!-- 备注信息 -->
          <div v-if="panel.remarks" class="mt-3 p-2 bg-base-200 rounded text-sm">
            {{ panel.remarks }}
          </div>

          <!-- 操作按钮 -->
          <div class="card-actions justify-end mt-4">
            <button 
              class="btn btn-ghost btn-xs"
              @click="testConnection(panel)"
              :disabled="panel.testing"
            >
              <span v-if="panel.testing" class="loading loading-spinner loading-xs mr-1"></span>
              {{ panel.testing ? '测试中' : '测试连接' }}
            </button>
            <button 
              class="btn btn-ghost btn-xs"
              @click="syncPanel(panel)"
              :disabled="panel.syncing"
            >
              <span v-if="panel.syncing" class="loading loading-spinner loading-xs mr-1"></span>
              {{ panel.syncing ? '同步中' : '同步' }}
            </button>
            <div class="dropdown dropdown-end">
              <div tabindex="0" role="button" class="btn btn-ghost btn-xs">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
              </div>
              <ul tabindex="0" class="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-32">
                <li><a @click="editPanel(panel)">编辑</a></li>
                <li><a @click="deletePanel(panel)" class="text-error">删除</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- 空状态 -->
      <div v-if="!loading && filteredPanels.length === 0" class="col-span-full text-center py-12">
        <div class="text-6xl mb-4">🖥️</div>
        <h3 class="text-lg font-semibold mb-2">暂无面板</h3>
        <p class="text-base-content/70 mb-4">开始添加您的第一个青龙面板</p>
        <button 
          class="btn btn-primary"
          @click="showCreateModal = true"
        >
          添加面板
        </button>
      </div>
    </div>

    <!-- 创建/编辑面板弹窗 -->
    <PanelModal
      v-model:show="showCreateModal"
      :panel="editingPanel"
      @success="handlePanelSuccess"
    />

    <!-- 删除确认弹窗 -->
    <ConfirmModal
      v-model:show="showDeleteModal"
      title="删除面板"
      :message="`确定要删除面板 "${deletingPanel?.name}" 吗？此操作不可撤销。`"
      confirm-text="删除"
      confirm-class="btn-error"
      type="error"
      @confirm="handleDeleteConfirm"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import PanelModal from '../../components/admin/PanelModal.vue'
import ConfirmModal from '../../components/common/ConfirmModal.vue'
import toast from '../../utils/toast'

// 面板数据接口
interface Panel {
  id: number
  name: string
  host: string
  port: number
  client_id: string
  client_secret: string
  status: 'online' | 'offline' | 'error'
  container_count: number
  last_sync: string
  version?: string
  remarks?: string
  is_enable: boolean
  created_at: string
  updated_at: string
  testing?: boolean
  syncing?: boolean
}

// 响应式数据
const loading = ref(false)
const testing = ref(false)
const showCreateModal = ref(false)
const showDeleteModal = ref(false)
const editingPanel = ref<Panel | null>(null)
const deletingPanel = ref<Panel | null>(null)

// 搜索和筛选
const searchQuery = ref('')
const statusFilter = ref('')

// 模拟数据
const panels = ref<Panel[]>([
  {
    id: 1,
    name: 'QL-Panel-01',
    host: '192.168.1.100',
    port: 5700,
    client_id: 'admin',
    client_secret: '******',
    status: 'online',
    container_count: 15,
    last_sync: '2024-01-15T10:30:00Z',
    version: '2.15.0',
    remarks: '主要面板，用于京东相关脚本',
    is_enable: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-15T10:30:00Z'
  },
  {
    id: 2,
    name: 'QL-Panel-02',
    host: '192.168.1.101',
    port: 5700,
    client_id: 'admin',
    client_secret: '******',
    status: 'offline',
    container_count: 8,
    last_sync: '2024-01-14T15:20:00Z',
    version: '2.14.5',
    remarks: '备用面板',
    is_enable: true,
    created_at: '2024-01-02T00:00:00Z',
    updated_at: '2024-01-14T15:20:00Z'
  },
  {
    id: 3,
    name: 'QL-Panel-03',
    host: '192.168.1.102',
    port: 5700,
    client_id: 'admin',
    client_secret: '******',
    status: 'error',
    container_count: 0,
    last_sync: '2024-01-13T09:15:00Z',
    remarks: '测试面板，配置有误',
    is_enable: false,
    created_at: '2024-01-03T00:00:00Z',
    updated_at: '2024-01-13T09:15:00Z'
  }
])

// 计算属性
const stats = computed(() => {
  const total = panels.value.length
  const online = panels.value.filter(p => p.status === 'online').length
  const offline = panels.value.filter(p => p.status === 'offline').length
  const totalContainers = panels.value.reduce((sum, p) => sum + p.container_count, 0)
  
  return { total, online, offline, totalContainers }
})

const filteredPanels = computed(() => {
  let result = [...panels.value]

  // 搜索过滤
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(panel => 
      panel.name.toLowerCase().includes(query) ||
      panel.host.toLowerCase().includes(query) ||
      panel.remarks?.toLowerCase().includes(query)
    )
  }

  // 状态过滤
  if (statusFilter.value) {
    result = result.filter(panel => panel.status === statusFilter.value)
  }

  return result
})

/**
 * 获取状态徽章样式
 */
const getStatusBadgeClass = (status: string): string => {
  switch (status) {
    case 'online':
      return 'badge-success'
    case 'offline':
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
    case 'online':
      return '在线'
    case 'offline':
      return '离线'
    case 'error':
      return '错误'
    default:
      return '未知'
  }
}

/**
 * 格式化时间
 */
const formatTime = (timeString: string): string => {
  const date = new Date(timeString)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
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
 * 测试单个面板连接
 */
const testConnection = async (panel: Panel) => {
  try {
    panel.testing = true
    // 这里调用API测试连接
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // 模拟测试结果
    const success = Math.random() > 0.3
    if (success) {
      panel.status = 'online'
      toast.success(`面板 ${panel.name} 连接正常`)
    } else {
      panel.status = 'error'
      toast.error(`面板 ${panel.name} 连接失败`)
    }
  } catch (error) {
    console.error('测试连接失败:', error)
    panel.status = 'error'
    toast.error(`面板 ${panel.name} 连接测试失败`)
  } finally {
    panel.testing = false
  }
}

/**
 * 测试所有面板连接
 */
const testAllConnections = async () => {
  try {
    testing.value = true
    const promises = panels.value.map(panel => testConnection(panel))
    await Promise.all(promises)
    toast.success('所有面板连接测试完成')
  } catch (error) {
    console.error('批量测试连接失败:', error)
    toast.error('批量测试连接失败')
  } finally {
    testing.value = false
  }
}

/**
 * 同步面板
 */
const syncPanel = async (panel: Panel) => {
  try {
    panel.syncing = true
    // 这里调用API同步面板
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    panel.last_sync = new Date().toISOString()
    panel.container_count = Math.floor(Math.random() * 20) + 5 // 模拟容器数量
    toast.success(`面板 ${panel.name} 同步完成`)
  } catch (error) {
    console.error('同步面板失败:', error)
    toast.error(`面板 ${panel.name} 同步失败`)
  } finally {
    panel.syncing = false
  }
}

/**
 * 编辑面板
 */
const editPanel = (panel: Panel) => {
  editingPanel.value = { ...panel }
  showCreateModal.value = true
}

/**
 * 删除面板
 */
const deletePanel = (panel: Panel) => {
  deletingPanel.value = panel
  showDeleteModal.value = true
}

/**
 * 确认删除
 */
const handleDeleteConfirm = async () => {
  if (!deletingPanel.value) return

  try {
    // 这里调用删除API
    const index = panels.value.findIndex(p => p.id === deletingPanel.value!.id)
    if (index > -1) {
      panels.value.splice(index, 1)
    }
    
    toast.success('面板删除成功')
    showDeleteModal.value = false
    deletingPanel.value = null
  } catch (error) {
    console.error('删除面板失败:', error)
    toast.error('删除面板失败')
  }
}

/**
 * 处理面板创建/编辑成功
 */
const handlePanelSuccess = (panel: Panel) => {
  if (editingPanel.value) {
    // 编辑模式
    const index = panels.value.findIndex(p => p.id === panel.id)
    if (index > -1) {
      panels.value[index] = panel
    }
  } else {
    // 创建模式
    panels.value.unshift(panel)
  }
  
  showCreateModal.value = false
  editingPanel.value = null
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
</style>
