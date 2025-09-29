<template>
  <div class="space-y-6">
    <!-- 页面头部操作 -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h2 class="text-xl font-semibold">变量管理</h2>
        <p class="text-sm text-base-content/70">管理环境变量配置和状态</p>
      </div>
      <div class="flex gap-2">
        <button 
          class="btn btn-primary btn-sm"
          @click="showCreateModal = true"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          新增变量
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
                placeholder="搜索变量名称..." 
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
              <option value="true">已启用</option>
              <option value="false">已禁用</option>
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
              <option value="name">变量名称</option>
              <option value="quantity">负载数量</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <!-- 变量列表 -->
    <div class="card bg-base-100 shadow-lg">
      <div class="card-body p-0">
        <!-- 加载状态 -->
        <div v-if="loading" class="flex justify-center py-12">
          <span class="loading loading-spinner loading-lg text-primary"></span>
        </div>

        <!-- 数据表格 -->
        <div v-else-if="paginatedVariables.length > 0" class="overflow-x-auto">
          <table class="table table-zebra">
            <thead>
              <tr>
                <th>变量名称</th>
                <th>负载数量</th>
                <th>可用位置</th>
                <th>CDK限制</th>
                <th>状态</th>
                <th>创建时间</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="variable in paginatedVariables" :key="variable.id">
                <td>
                  <div class="flex items-center gap-3">
                    <div>
                      <div class="font-bold">{{ variable.name }}</div>
                      <div v-if="variable.remarks" class="text-sm text-base-content/70">
                        {{ variable.remarks }}
                      </div>
                    </div>
                  </div>
                </td>
                <td>
                  <span class="badge badge-outline">{{ variable.quantity }}</span>
                </td>
                <td>
                  <span :class="['badge', variable.available_slots > 0 ? 'badge-success' : 'badge-warning']">
                    {{ variable.available_slots }}
                  </span>
                </td>
                <td>
                  <span class="badge badge-info">{{ variable.cdk_limit }}</span>
                </td>
                <td>
                  <div class="form-control">
                    <label class="label cursor-pointer">
                      <input 
                        type="checkbox" 
                        class="toggle toggle-primary toggle-sm"
                        :checked="variable.is_enable"
                        @change="toggleVariableStatus(variable)"
                      />
                    </label>
                  </div>
                </td>
                <td>
                  <span class="text-sm text-base-content/70">
                    {{ formatDate(variable.created_at) }}
                  </span>
                </td>
                <td>
                  <div class="flex gap-1">
                    <button 
                      class="btn btn-ghost btn-xs"
                      @click="editVariable(variable)"
                    >
                      编辑
                    </button>
                    <button 
                      class="btn btn-ghost btn-xs text-error"
                      @click="deleteVariable(variable)"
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
          <div class="text-6xl mb-4">📝</div>
          <h3 class="text-lg font-semibold mb-2">暂无变量</h3>
          <p class="text-base-content/70 mb-4">开始创建您的第一个环境变量</p>
          <button 
            class="btn btn-primary"
            @click="showCreateModal = true"
          >
            新增变量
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

    <!-- 创建/编辑变量弹窗 -->
    <VariableModal
      v-model:show="showCreateModal"
      :variable="editingVariable"
      @success="handleVariableSuccess"
    />

    <!-- 删除确认弹窗 -->
    <ConfirmModal
      v-model:show="showDeleteModal"
      title="删除变量"
      :message="`确定要删除变量 "${deletingVariable?.name}" 吗？此操作不可撤销。`"
      confirm-text="删除"
      confirm-class="btn-error"
      @confirm="handleDeleteConfirm"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import VariableModal from '../../components/admin/VariableModal.vue'
import ConfirmModal from '../../components/common/ConfirmModal.vue'
import type { OnlineServiceInfo } from '../../api/types/open'
import toast from '../../utils/toast'

// 响应式数据
const loading = ref(false)
const showCreateModal = ref(false)
const showDeleteModal = ref(false)
const editingVariable = ref<OnlineServiceInfo | null>(null)
const deletingVariable = ref<OnlineServiceInfo | null>(null)

// 搜索和筛选
const searchQuery = ref('')
const statusFilter = ref('')
const sortBy = ref('created_at')

// 分页
const currentPage = ref(1)
const pageSize = ref(10)

// 模拟数据
const variables = ref<OnlineServiceInfo[]>([
  {
    id: 1,
    name: 'JD_COOKIE',
    quantity: 10,
    available_slots: 8,
    cdk_limit: 1,
    enable_key: true,
    is_prompt: true,
    prompt_content: '请确保Cookie有效性',
    prompt_level: 'info',
    remarks: '京东Cookie变量',
    created_at: '2024-01-15T10:30:00Z',
    updated_at: '2024-01-15T10:30:00Z',
    is_enable: true
  },
  {
    id: 2,
    name: 'TAOBAO_COOKIE',
    quantity: 5,
    available_slots: 3,
    cdk_limit: 2,
    enable_key: false,
    is_prompt: false,
    prompt_content: '',
    prompt_level: 'info',
    remarks: '淘宝Cookie变量',
    created_at: '2024-01-14T15:20:00Z',
    updated_at: '2024-01-14T15:20:00Z',
    is_enable: true
  },
  {
    id: 3,
    name: 'PINDUODUO_COOKIE',
    quantity: 8,
    available_slots: 0,
    cdk_limit: 1,
    enable_key: true,
    is_prompt: true,
    prompt_content: '拼多多账号需要实名认证',
    prompt_level: 'warning',
    remarks: '拼多多Cookie变量',
    created_at: '2024-01-13T09:15:00Z',
    updated_at: '2024-01-13T09:15:00Z',
    is_enable: false
  }
] as any[])

// 计算属性
const filteredVariables = computed(() => {
  let result = [...variables.value]

  // 搜索过滤
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(variable => 
      variable.name.toLowerCase().includes(query) ||
      variable.remarks?.toLowerCase().includes(query)
    )
  }

  // 状态过滤
  if (statusFilter.value !== '') {
    const isEnabled = statusFilter.value === 'true'
    result = result.filter(variable => variable.is_enable === isEnabled)
  }

  // 排序
  result.sort((a, b) => {
    switch (sortBy.value) {
      case 'name':
        return a.name.localeCompare(b.name)
      case 'quantity':
        return b.quantity - a.quantity
      case 'created_at':
      default:
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    }
  })

  return result
})

const totalPages = computed(() => Math.ceil(filteredVariables.value.length / pageSize.value))

const paginatedVariables = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredVariables.value.slice(start, end)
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
    // const response = await variableApi.getList()
    // variables.value = response.data.list
    
    await new Promise(resolve => setTimeout(resolve, 1000)) // 模拟加载
    toast.success('数据刷新成功')
  } catch (error) {
    console.error('刷新数据失败:', error)
    toast.error('刷新数据失败')
  } finally {
    loading.value = false
  }
}

/**
 * 编辑变量
 */
const editVariable = (variable: OnlineServiceInfo) => {
  editingVariable.value = { ...variable }
  showCreateModal.value = true
}

/**
 * 删除变量
 */
const deleteVariable = (variable: OnlineServiceInfo) => {
  deletingVariable.value = variable
  showDeleteModal.value = true
}

/**
 * 确认删除
 */
const handleDeleteConfirm = async () => {
  if (!deletingVariable.value) return

  try {
    // 这里调用删除API
    // await variableApi.delete(deletingVariable.value.id)
    
    // 从列表中移除
    const index = variables.value.findIndex(v => v.id === deletingVariable.value!.id)
    if (index > -1) {
      variables.value.splice(index, 1)
    }
    
    toast.success('变量删除成功')
    showDeleteModal.value = false
    deletingVariable.value = null
  } catch (error) {
    console.error('删除变量失败:', error)
    toast.error('删除变量失败')
  }
}

/**
 * 切换变量状态
 */
const toggleVariableStatus = async (variable: any) => {
  try {
    const newStatus = !variable.is_enable
    
    // 这里调用API更新状态
    // await variableApi.toggleStatus(variable.id, newStatus)
    
    variable.is_enable = newStatus
    toast.success(`变量已${newStatus ? '启用' : '禁用'}`)
  } catch (error) {
    console.error('更新变量状态失败:', error)
    toast.error('更新状态失败')
  }
}

/**
 * 处理变量创建/编辑成功
 */
const handleVariableSuccess = (variable: OnlineServiceInfo) => {
  if (editingVariable.value) {
    // 编辑模式
    const index = variables.value.findIndex(v => v.id === variable.id)
    if (index > -1) {
      variables.value[index] = variable
    }
  } else {
    // 创建模式
    variables.value.unshift(variable)
  }
  
  showCreateModal.value = false
  editingVariable.value = null
}

// 组件挂载时加载数据
onMounted(() => {
  refreshData()
})
</script>

<style scoped>
/* 自定义样式 */
.table th {
  background-color: hsl(var(--b2));
}
</style>
