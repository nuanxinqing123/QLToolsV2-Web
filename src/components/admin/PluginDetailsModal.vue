<template>
  <dialog :class="['modal', { 'modal-open': show }]">
    <div class="modal-box max-w-3xl">
      <!-- 关闭按钮 -->
      <form method="dialog">
        <button 
          class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          @click="closeModal"
        >
          ✕
        </button>
      </form>

      <div v-if="plugin">
        <!-- 插件头部信息 -->
        <div class="flex items-start gap-4 mb-6">
          <div class="avatar">
            <div class="w-16 h-16 rounded-lg bg-base-200 flex items-center justify-center">
              <img v-if="plugin.icon" :src="plugin.icon" :alt="plugin.name" class="w-12 h-12" />
              <span v-else class="text-3xl">🔌</span>
            </div>
          </div>
          
          <div class="flex-1">
            <h3 class="text-2xl font-bold mb-2">{{ plugin.name }}</h3>
            <div class="flex items-center gap-4 text-sm text-base-content/70 mb-2">
              <span>版本: {{ plugin.version }}</span>
              <span>作者: {{ plugin.author }}</span>
              <span>类型: {{ getTypeText(plugin.type) }}</span>
            </div>
            <div class="flex items-center gap-2">
              <div :class="['badge', getStatusBadgeClass(plugin.status)]">
                {{ getStatusText(plugin.status) }}
              </div>
              <div v-if="plugin.has_update" class="badge badge-info">
                有更新 v{{ plugin.latest_version }}
              </div>
            </div>
          </div>
        </div>

        <!-- 插件描述 -->
        <div class="mb-6">
          <h4 class="text-lg font-semibold mb-2">描述</h4>
          <p class="text-base-content/80">{{ plugin.description }}</p>
        </div>

        <!-- 插件详细信息 -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div class="space-y-4">
            <div>
              <h4 class="text-lg font-semibold mb-2">基本信息</h4>
              <div class="space-y-2 text-sm">
                <div class="flex justify-between">
                  <span class="text-base-content/70">插件ID:</span>
                  <span class="font-mono">{{ plugin.id }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-base-content/70">当前版本:</span>
                  <span>{{ plugin.version }}</span>
                </div>
                <div v-if="plugin.latest_version" class="flex justify-between">
                  <span class="text-base-content/70">最新版本:</span>
                  <span>{{ plugin.latest_version }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-base-content/70">安装时间:</span>
                  <span>{{ formatDate(plugin.installed_at) }}</span>
                </div>
                <div v-if="plugin.last_updated" class="flex justify-between">
                  <span class="text-base-content/70">最后更新:</span>
                  <span>{{ formatDate(plugin.last_updated) }}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 class="text-lg font-semibold mb-2">系统要求</h4>
              <div class="space-y-2 text-sm">
                <div class="flex justify-between">
                  <span class="text-base-content/70">最低版本:</span>
                  <span>QLTools V2.0+</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-base-content/70">依赖项:</span>
                  <span>无</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-base-content/70">权限:</span>
                  <span>标准</span>
                </div>
              </div>
            </div>
          </div>

          <div class="space-y-4">
            <div>
              <h4 class="text-lg font-semibold mb-2">功能特性</h4>
              <ul class="space-y-1 text-sm">
                <li class="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  自动化处理
                </li>
                <li class="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  可配置选项
                </li>
                <li class="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  多语言支持
                </li>
              </ul>
            </div>

            <div>
              <h4 class="text-lg font-semibold mb-2">统计信息</h4>
              <div class="space-y-2 text-sm">
                <div class="flex justify-between">
                  <span class="text-base-content/70">下载次数:</span>
                  <span>1,234</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-base-content/70">评分:</span>
                  <div class="flex items-center gap-1">
                    <div class="rating rating-sm">
                      <input type="radio" name="rating" class="mask mask-star-2 bg-orange-400" disabled checked />
                      <input type="radio" name="rating" class="mask mask-star-2 bg-orange-400" disabled checked />
                      <input type="radio" name="rating" class="mask mask-star-2 bg-orange-400" disabled checked />
                      <input type="radio" name="rating" class="mask mask-star-2 bg-orange-400" disabled checked />
                      <input type="radio" name="rating" class="mask mask-star-2 bg-gray-300" disabled />
                    </div>
                    <span class="text-xs">(4.2/5)</span>
                  </div>
                </div>
                <div class="flex justify-between">
                  <span class="text-base-content/70">文件大小:</span>
                  <span>2.5 MB</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 更新日志 -->
        <div class="mb-6">
          <h4 class="text-lg font-semibold mb-2">更新日志</h4>
          <div class="bg-base-200 rounded-lg p-4 max-h-40 overflow-y-auto">
            <div class="space-y-3 text-sm">
              <div>
                <div class="font-semibold">v{{ plugin.version }} (当前版本)</div>
                <div class="text-base-content/70 mt-1">
                  • 修复了一些已知问题<br>
                  • 优化了性能表现<br>
                  • 增加了新的配置选项
                </div>
              </div>
              <div>
                <div class="font-semibold">v1.1.0</div>
                <div class="text-base-content/70 mt-1">
                  • 添加了多语言支持<br>
                  • 改进了用户界面<br>
                  • 修复了安全漏洞
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 配置选项 -->
        <div v-if="plugin.config" class="mb-6">
          <h4 class="text-lg font-semibold mb-2">配置选项</h4>
          <div class="bg-base-200 rounded-lg p-4">
            <div class="text-sm text-base-content/70">
              此插件有 {{ Object.keys(plugin.config).length }} 个可配置选项
            </div>
            <button class="btn btn-outline btn-sm mt-2" @click="openConfig">
              打开配置
            </button>
          </div>
        </div>

        <!-- 操作按钮 -->
        <div class="flex justify-end gap-2">
          <button class="btn btn-ghost" @click="closeModal">
            关闭
          </button>
          
          <button 
            v-if="plugin.has_update"
            class="btn btn-info"
            @click="updatePlugin"
            :disabled="plugin.updating"
          >
            <span v-if="plugin.updating" class="loading loading-spinner loading-sm mr-1"></span>
            {{ plugin.updating ? '更新中' : '更新插件' }}
          </button>
          
          <button 
            :class="['btn', plugin.status === 'enabled' ? 'btn-warning' : 'btn-success']"
            @click="toggleStatus"
            :disabled="plugin.toggling"
          >
            <span v-if="plugin.toggling" class="loading loading-spinner loading-sm mr-1"></span>
            {{ plugin.toggling ? '处理中' : (plugin.status === 'enabled' ? '禁用' : '启用') }}
          </button>
          
          <button class="btn btn-error" @click="uninstallPlugin">
            卸载
          </button>
        </div>
      </div>
    </div>

    <!-- 点击背景关闭 -->
    <form method="dialog" class="modal-backdrop">
      <button @click="closeModal">close</button>
    </form>
  </dialog>
</template>

<script setup lang="ts">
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

// Props 和 Emits
interface Props {
  show: boolean
  plugin?: Plugin | null
}

interface Emits {
  (e: 'update:show', value: boolean): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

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
 * 获取类型文本
 */
const getTypeText = (type: string): string => {
  switch (type) {
    case 'core':
      return '核心插件'
    case 'extension':
      return '扩展插件'
    case 'theme':
      return '主题插件'
    case 'tool':
      return '工具插件'
    default:
      return '未知类型'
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
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

/**
 * 更新插件
 */
const updatePlugin = () => {
  toast.info('更新插件功能')
}

/**
 * 切换插件状态
 */
const toggleStatus = () => {
  toast.info('切换插件状态')
}

/**
 * 卸载插件
 */
const uninstallPlugin = () => {
  toast.info('卸载插件功能')
}

/**
 * 打开配置
 */
const openConfig = () => {
  toast.info('打开插件配置')
}

/**
 * 关闭弹窗
 */
const closeModal = () => {
  emit('update:show', false)
}
</script>

<style scoped>
/* 自定义样式 */
.modal-box {
  max-height: 90vh;
  overflow-y: auto;
}
</style>
