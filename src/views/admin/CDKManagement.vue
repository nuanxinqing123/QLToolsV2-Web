<template>
  <div class="space-y-6">
    <!-- 页面头部操作 -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h2 class="text-xl font-semibold">卡密管理</h2>
        <p class="text-sm text-base-content/70">管理CDK密钥的生成、使用和状态</p>
      </div>
      <div class="flex gap-2">
        <button 
          class="btn btn-primary btn-sm"
          @click="showCreateModal = true"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          生成CDK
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
          @click="exportCDKs"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          导出
        </button>
      </div>
    </div>

    <!-- 统计卡片 -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div class="stat bg-base-100 shadow rounded-lg">
        <div class="stat-title">总CDK数</div>
        <div class="stat-value text-primary">{{ stats.total }}</div>
      </div>
      <div class="stat bg-base-100 shadow rounded-lg">
        <div class="stat-title">有效CDK</div>
        <div class="stat-value text-success">{{ stats.valid }}</div>
      </div>
      <div class="stat bg-base-100 shadow rounded-lg">
        <div class="stat-title">已用完</div>
        <div class="stat-value text-warning">{{ stats.exhausted }}</div>
      </div>
      <div class="stat bg-base-100 shadow rounded-lg">
        <div class="stat-title">已过期</div>
        <div class="stat-value text-error">{{ stats.expired }}</div>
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
                placeholder="搜索CDK密钥或备注..." 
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
              <option value="valid">有效</option>
              <option value="exhausted">已用完</option>
              <option value="expired">已过期</option>
            </select>
          </div>

          <!-- 排序 -->
          <div class="form-control">
            <select 
              v-model="sortBy" 
              class="select select-bordered select-sm"
              @change="handleSort"
            >
              <option value="created_at">创建时间</option>
              <option value="expires_at">过期时间</option>
              <option value="remaining_uses">剩余次数</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <!-- CDK列表 -->
    <div class="card bg-base-100 shadow-lg">
      <div class="card-body p-0">
        <!-- 加载状态 -->
        <div v-if="loading" class="flex justify-center py-12">
          <span class="loading loading-spinner loading-lg text-primary"></span>
        </div>

        <!-- 数据表格 -->
        <div v-else-if="paginatedCDKs.length > 0" class="overflow-x-auto">
          <table class="table table-zebra">
            <thead>
              <tr>
                <th>CDK密钥</th>
                <th>总次数</th>
                <th>剩余次数</th>
                <th>状态</th>
                <th>过期时间</th>
                <th>创建时间</th>
                <th>备注</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="cdk in paginatedCDKs" :key="cdk.id">
                <td>
                  <div class="flex items-center gap-2">
                    <code class="text-sm bg-base-200 px-2 py-1 rounded">{{ cdk.key }}</code>
                    <button 
                      class="btn btn-ghost btn-xs"
                      @click="copyToClipboard(cdk.key)"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </button>
                  </div>
                </td>
                <td>
                  <span class="badge badge-outline">{{ cdk.total_uses }}</span>
                </td>
                <td>
                  <span :class="['badge', getRemainingUsesClass(cdk.remaining_uses)]">
                    {{ cdk.remaining_uses }}
                  </span>
                </td>
                <td>
                  <span :class="['badge', getStatusBadgeClass(cdk.status)]">
                    {{ getStatusText(cdk.status) }}
                  </span>
                </td>
                <td>
                  <span class="text-sm" :class="{ 'text-error': isExpiringSoon(cdk.expires_at) }">
                    {{ formatDate(cdk.expires_at) }}
                  </span>
                </td>
                <td>
                  <span class="text-sm text-base-content/70">
                    {{ formatDate(cdk.created_at) }}
                  </span>
                </td>
                <td>
                  <span class="text-sm text-base-content/70">
                    {{ cdk.remarks || '-' }}
                  </span>
                </td>
                <td>
                  <div class="flex gap-1">
                    <button 
                      class="btn btn-ghost btn-xs"
                      @click="viewUsageHistory(cdk)"
                    >
                      历史
                    </button>
                    <button 
                      class="btn btn-ghost btn-xs"
                      @click="editCDK(cdk)"
                    >
                      编辑
                    </button>
                    <button 
                      class="btn btn-ghost btn-xs text-error"
                      @click="deleteCDK(cdk)"
                      :disabled="cdk.status === 'exhausted'"
                    >
                      删除
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- 空状态 -->
        <div v-else class="text-center py-12">
          <div class="text-6xl mb-4">🔑</div>
          <h3 class="text-lg font-semibold mb-2">暂无CDK</h3>
          <p class="text-base-content/70 mb-4">开始生成您的第一个CDK密钥</p>
          <button 
            class="btn btn-primary"
            @click="showCreateModal = true"
          >
            生成CDK
          </button>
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

    <!-- 生成/编辑CDK弹窗 -->
    <CDKModal
      v-model:show="showCreateModal"
      :cdk="editingCDK"
      @success="handleCDKSuccess"
    />

    <!-- 使用历史弹窗 -->
    <CDKHistoryModal
      v-model:show="showHistoryModal"
      :cdk="selectedCDK"
    />

    <!-- 删除确认弹窗 -->
    <ConfirmModal
      v-model:show="showDeleteModal"
      title="删除CDK"
      :message="`确定要删除CDK "${deletingCDK?.key}" 吗？此操作不可撤销。`"
      confirm-text="删除"
      confirm-class="btn-error"
      type="error"
      @confirm="handleDeleteConfirm"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import CDKModal from '../../components/admin/CDKModal.vue'
import CDKHistoryModal from '../../components/admin/CDKHistoryModal.vue'
import ConfirmModal from '../../components/common/ConfirmModal.vue'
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

// 响应式数据
const loading = ref(false)
const showCreateModal = ref(false)
const showHistoryModal = ref(false)
const showDeleteModal = ref(false)
const editingCDK = ref<CDK | null>(null)
const selectedCDK = ref<CDK | null>(null)
const deletingCDK = ref<CDK | null>(null)

// 搜索和筛选
const searchQuery = ref('')
const statusFilter = ref('')
const sortBy = ref('created_at')

// 分页
const currentPage = ref(1)
const pageSize = ref(10)

// 模拟数据
const cdks = ref<CDK[]>([
  {
    id: 1,
    key: 'CDK-2024-ABCD1234',
    total_uses: 10,
    remaining_uses: 7,
    status: 'valid',
    expires_at: '2024-02-15T23:59:59Z',
    created_at: '2024-01-15T10:30:00Z',
    updated_at: '2024-01-15T10:30:00Z',
    remarks: '测试用CDK'
  },
  {
    id: 2,
    key: 'CDK-2024-EFGH5678',
    total_uses: 5,
    remaining_uses: 0,
    status: 'exhausted',
    expires_at: '2024-03-01T23:59:59Z',
    created_at: '2024-01-14T15:20:00Z',
    updated_at: '2024-01-20T12:15:00Z',
    remarks: '已用完的CDK'
  },
  {
    id: 3,
    key: 'CDK-2024-IJKL9012',
    total_uses: 20,
    remaining_uses: 0,
    status: 'expired',
    expires_at: '2024-01-10T23:59:59Z',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-10T23:59:59Z',
    remarks: '已过期的CDK'
  }
])

// 计算属性
const stats = computed(() => {
  const total = cdks.value.length
  const valid = cdks.value.filter(c => c.status === 'valid').length
  const exhausted = cdks.value.filter(c => c.status === 'exhausted').length
  const expired = cdks.value.filter(c => c.status === 'expired').length
  
  return { total, valid, exhausted, expired }
})

const filteredCDKs = computed(() => {
  let result = [...cdks.value]

  // 搜索过滤
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(cdk => 
      cdk.key.toLowerCase().includes(query) ||
      cdk.remarks?.toLowerCase().includes(query)
    )
  }

  // 状态过滤
  if (statusFilter.value) {
    result = result.filter(cdk => cdk.status === statusFilter.value)
  }

  // 排序
  result.sort((a, b) => {
    switch (sortBy.value) {
      case 'expires_at':
        return new Date(a.expires_at).getTime() - new Date(b.expires_at).getTime()
      case 'remaining_uses':
        return b.remaining_uses - a.remaining_uses
      case 'created_at':
      default:
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    }
  })

  return result
})

const totalPages = computed(() => Math.ceil(filteredCDKs.value.length / pageSize.value))

const paginatedCDKs = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredCDKs.value.slice(start, end)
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
 * 获取剩余次数徽章样式
 */
const getRemainingUsesClass = (remaining: number): string => {
  if (remaining === 0) return 'badge-error'
  if (remaining <= 2) return 'badge-warning'
  return 'badge-success'
}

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
 * 检查是否即将过期
 */
const isExpiringSoon = (expiresAt: string): boolean => {
  const expireDate = new Date(expiresAt)
  const now = new Date()
  const diffDays = Math.ceil((expireDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
  return diffDays <= 7 && diffDays > 0
}

/**
 * 格式化日期
 */
const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

/**
 * 复制到剪贴板
 */
const copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text)
    toast.success('CDK已复制到剪贴板')
  } catch (error) {
    console.error('复制失败:', error)
    toast.error('复制失败')
  }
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
 * 导出CDK
 */
const exportCDKs = () => {
  try {
    const csvContent = [
      'CDK密钥,总次数,剩余次数,状态,过期时间,创建时间,备注',
      ...filteredCDKs.value.map(cdk => [
        cdk.key,
        cdk.total_uses,
        cdk.remaining_uses,
        getStatusText(cdk.status),
        formatDate(cdk.expires_at),
        formatDate(cdk.created_at),
        cdk.remarks || ''
      ].join(','))
    ].join('\n')
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `CDK导出_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    toast.success('CDK数据导出成功')
  } catch (error) {
    console.error('导出失败:', error)
    toast.error('导出失败')
  }
}

/**
 * 查看使用历史
 */
const viewUsageHistory = (cdk: CDK) => {
  selectedCDK.value = cdk
  showHistoryModal.value = true
}

/**
 * 编辑CDK
 */
const editCDK = (cdk: CDK) => {
  editingCDK.value = { ...cdk }
  showCreateModal.value = true
}

/**
 * 删除CDK
 */
const deleteCDK = (cdk: CDK) => {
  deletingCDK.value = cdk
  showDeleteModal.value = true
}

/**
 * 确认删除
 */
const handleDeleteConfirm = async () => {
  if (!deletingCDK.value) return

  try {
    // 这里调用删除API
    const index = cdks.value.findIndex(c => c.id === deletingCDK.value!.id)
    if (index > -1) {
      cdks.value.splice(index, 1)
    }
    
    toast.success('CDK删除成功')
    showDeleteModal.value = false
    deletingCDK.value = null
  } catch (error) {
    console.error('删除CDK失败:', error)
    toast.error('删除CDK失败')
  }
}

/**
 * 处理CDK创建/编辑成功
 */
const handleCDKSuccess = (cdk: CDK) => {
  if (editingCDK.value) {
    // 编辑模式
    const index = cdks.value.findIndex(c => c.id === cdk.id)
    if (index > -1) {
      cdks.value[index] = cdk
    }
  } else {
    // 创建模式
    cdks.value.unshift(cdk)
  }
  
  showCreateModal.value = false
  editingCDK.value = null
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

code {
  font-family: 'Courier New', monospace;
}
</style>
