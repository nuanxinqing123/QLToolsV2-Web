<template>
  <dialog :class="['modal', { 'modal-open': show }]">
    <div class="modal-box max-w-2xl">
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
        {{ isEditMode ? '编辑面板' : '添加面板' }}
      </h3>

      <!-- 表单 -->
      <form @submit.prevent="handleSubmit" class="space-y-6">
        <!-- 基本信息 -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- 面板名称 -->
          <div class="form-control">
            <label class="label">
              <span class="label-text">面板名称 <span class="text-error">*</span></span>
            </label>
            <input 
              v-model="form.name"
              type="text" 
              placeholder="例如：QL-Panel-01" 
              class="input input-bordered"
              :class="{ 'input-error': errors.name }"
              required
            />
            <label v-if="errors.name" class="label">
              <span class="label-text-alt text-error">{{ errors.name }}</span>
            </label>
          </div>

          <!-- 主机地址 -->
          <div class="form-control">
            <label class="label">
              <span class="label-text">主机地址 <span class="text-error">*</span></span>
            </label>
            <input 
              v-model="form.host"
              type="text" 
              placeholder="192.168.1.100 或 ql.example.com" 
              class="input input-bordered"
              :class="{ 'input-error': errors.host }"
              required
            />
            <label v-if="errors.host" class="label">
              <span class="label-text-alt text-error">{{ errors.host }}</span>
            </label>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- 端口 -->
          <div class="form-control">
            <label class="label">
              <span class="label-text">端口 <span class="text-error">*</span></span>
            </label>
            <input 
              v-model.number="form.port"
              type="number" 
              min="1"
              max="65535"
              placeholder="5700" 
              class="input input-bordered"
              :class="{ 'input-error': errors.port }"
              required
            />
            <label v-if="errors.port" class="label">
              <span class="label-text-alt text-error">{{ errors.port }}</span>
            </label>
          </div>

          <!-- 协议 -->
          <div class="form-control">
            <label class="label">
              <span class="label-text">协议</span>
            </label>
            <select 
              v-model="form.protocol" 
              class="select select-bordered"
            >
              <option value="http">HTTP</option>
              <option value="https">HTTPS</option>
            </select>
          </div>
        </div>

        <!-- 认证信息 -->
        <div class="divider">认证信息</div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Client ID -->
          <div class="form-control">
            <label class="label">
              <span class="label-text">Client ID <span class="text-error">*</span></span>
            </label>
            <input 
              v-model="form.client_id"
              type="text" 
              placeholder="通常为 admin" 
              class="input input-bordered"
              :class="{ 'input-error': errors.client_id }"
              required
            />
            <label v-if="errors.client_id" class="label">
              <span class="label-text-alt text-error">{{ errors.client_id }}</span>
            </label>
          </div>

          <!-- Client Secret -->
          <div class="form-control">
            <label class="label">
              <span class="label-text">Client Secret <span class="text-error">*</span></span>
            </label>
            <div class="join w-full">
              <input 
                v-model="form.client_secret"
                :type="showPassword ? 'text' : 'password'"
                placeholder="面板应用密钥" 
                class="input input-bordered join-item flex-1"
                :class="{ 'input-error': errors.client_secret }"
                required
              />
              <button 
                type="button"
                class="btn btn-outline join-item"
                @click="showPassword = !showPassword"
              >
                <svg v-if="showPassword" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                </svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </button>
            </div>
            <label v-if="errors.client_secret" class="label">
              <span class="label-text-alt text-error">{{ errors.client_secret }}</span>
            </label>
          </div>
        </div>

        <!-- 连接测试 -->
        <div class="form-control">
          <button 
            type="button"
            class="btn btn-outline btn-sm w-fit"
            @click="testConnection"
            :disabled="!canTest || connectionTesting"
          >
            <span v-if="connectionTesting" class="loading loading-spinner loading-sm mr-2"></span>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {{ connectionTesting ? '测试中...' : '测试连接' }}
          </button>
          
          <!-- 连接测试结果 -->
          <div v-if="connectionResult" class="mt-2">
            <div :class="['alert alert-sm', connectionResult.success ? 'alert-success' : 'alert-error']">
              <svg v-if="connectionResult.success" xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-4 w-4" fill="none" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <svg v-else xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-4 w-4" fill="none" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <div class="font-semibold">{{ connectionResult.message }}</div>
                <div v-if="connectionResult.success && connectionResult.version" class="text-xs mt-1">
                  面板版本: {{ connectionResult.version }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 高级设置 -->
        <div class="divider">高级设置</div>

        <!-- 同步设置 -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- 同步间隔 -->
          <div class="form-control">
            <label class="label">
              <span class="label-text">同步间隔 (分钟)</span>
            </label>
            <input 
              v-model.number="form.sync_interval"
              type="number" 
              min="5"
              max="1440"
              placeholder="30" 
              class="input input-bordered"
            />
            <label class="label">
              <span class="label-text-alt text-base-content/50">自动同步容器信息的间隔时间</span>
            </label>
          </div>

          <!-- 超时时间 -->
          <div class="form-control">
            <label class="label">
              <span class="label-text">超时时间 (秒)</span>
            </label>
            <input 
              v-model.number="form.timeout"
              type="number" 
              min="5"
              max="300"
              placeholder="30" 
              class="input input-bordered"
            />
            <label class="label">
              <span class="label-text-alt text-base-content/50">API请求超时时间</span>
            </label>
          </div>
        </div>

        <!-- 备注 -->
        <div class="form-control">
          <label class="label">
            <span class="label-text">备注</span>
          </label>
          <textarea 
            v-model="form.remarks"
            class="textarea textarea-bordered h-20"
            placeholder="可选，添加面板的说明信息..."
          ></textarea>
        </div>

        <!-- 状态设置 -->
        <div class="form-control">
          <label class="label cursor-pointer justify-start gap-3">
            <input 
              v-model="form.is_enable"
              type="checkbox" 
              class="toggle toggle-success"
            />
            <span class="label-text">启用面板</span>
          </label>
          <label class="label">
            <span class="label-text-alt text-base-content/50">禁用后将不会进行自动同步和变量分发</span>
          </label>
        </div>

        <!-- 按钮组 -->
        <div class="modal-action">
          <button 
            type="button"
            class="btn btn-ghost"
            @click="closeModal"
          >
            取消
          </button>
          <button 
            type="submit"
            class="btn btn-primary"
            :disabled="submitting"
          >
            <span v-if="submitting" class="loading loading-spinner loading-sm"></span>
            {{ submitting ? '保存中...' : (isEditMode ? '更新' : '创建') }}
          </button>
        </div>
      </form>
    </div>

    <!-- 点击背景关闭 -->
    <form method="dialog" class="modal-backdrop">
      <button @click="closeModal">close</button>
    </form>
  </dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import toast from '../../utils/toast'

// 面板数据接口
interface Panel {
  id: number
  name: string
  host: string
  port: number
  protocol: string
  client_id: string
  client_secret: string
  sync_interval: number
  timeout: number
  remarks?: string
  is_enable: boolean
  status?: string
  container_count?: number
  last_sync?: string
  version?: string
  created_at?: string
  updated_at?: string
}

// Props 和 Emits
interface Props {
  show: boolean
  panel?: Panel | null
}

interface Emits {
  (e: 'update:show', value: boolean): void
  (e: 'success', panel: Panel): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// 响应式数据
const submitting = ref(false)
const connectionTesting = ref(false)
const showPassword = ref(false)

// 表单数据
const form = reactive({
  id: 0,
  name: '',
  host: '',
  port: 5700,
  protocol: 'http',
  client_id: '',
  client_secret: '',
  sync_interval: 30,
  timeout: 30,
  remarks: '',
  is_enable: true
})

// 错误信息
const errors = reactive({
  name: '',
  host: '',
  port: '',
  client_id: '',
  client_secret: ''
})

// 连接测试结果
const connectionResult = ref<{
  success: boolean
  message: string
  version?: string
} | null>(null)

// 计算属性
const isEditMode = computed(() => !!props.panel?.id)

const canTest = computed(() => {
  return form.host && form.port && form.client_id && form.client_secret
})

/**
 * 验证表单
 */
const validateForm = (): boolean => {
  let isValid = true
  
  // 清空之前的错误
  Object.keys(errors).forEach(key => {
    errors[key as keyof typeof errors] = ''
  })
  
  // 验证面板名称
  if (!form.name.trim()) {
    errors.name = '请输入面板名称'
    isValid = false
  }
  
  // 验证主机地址
  if (!form.host.trim()) {
    errors.host = '请输入主机地址'
    isValid = false
  } else {
    // 简单的IP或域名验证
    const hostRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$|^[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?)*$/
    if (!hostRegex.test(form.host)) {
      errors.host = '请输入有效的IP地址或域名'
      isValid = false
    }
  }
  
  // 验证端口
  if (!form.port || form.port < 1 || form.port > 65535) {
    errors.port = '端口必须在1-65535之间'
    isValid = false
  }
  
  // 验证Client ID
  if (!form.client_id.trim()) {
    errors.client_id = '请输入Client ID'
    isValid = false
  }
  
  // 验证Client Secret
  if (!form.client_secret.trim()) {
    errors.client_secret = '请输入Client Secret'
    isValid = false
  }
  
  return isValid
}

/**
 * 测试连接
 */
const testConnection = async () => {
  if (!canTest.value) {
    toast.error('请先填写完整的连接信息')
    return
  }
  
  try {
    connectionTesting.value = true
    connectionResult.value = null
    
    // 构建连接URL
    const url = `${form.protocol}://${form.host}:${form.port}`
    
    // 这里调用API测试连接
    // const response = await panelApi.testConnection({
    //   url,
    //   client_id: form.client_id,
    //   client_secret: form.client_secret,
    //   timeout: form.timeout
    // })
    
    // 模拟测试连接
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // 模拟测试结果
    const success = Math.random() > 0.3
    if (success) {
      connectionResult.value = {
        success: true,
        message: '连接成功',
        version: '2.15.0'
      }
      toast.success('面板连接测试成功')
    } else {
      connectionResult.value = {
        success: false,
        message: '连接失败：认证信息错误或网络不可达'
      }
    }
  } catch (error: any) {
    console.error('测试连接失败:', error)
    connectionResult.value = {
      success: false,
      message: error.message || '连接测试失败'
    }
  } finally {
    connectionTesting.value = false
  }
}

/**
 * 重置表单
 */
const resetForm = () => {
  form.id = 0
  form.name = ''
  form.host = ''
  form.port = 5700
  form.protocol = 'http'
  form.client_id = ''
  form.client_secret = ''
  form.sync_interval = 30
  form.timeout = 30
  form.remarks = ''
  form.is_enable = true
  
  // 清空错误信息
  Object.keys(errors).forEach(key => {
    errors[key as keyof typeof errors] = ''
  })
  
  // 清空连接测试结果
  connectionResult.value = null
  showPassword.value = false
}

/**
 * 填充表单数据
 */
const fillForm = (panel: Panel) => {
  form.id = panel.id
  form.name = panel.name
  form.host = panel.host
  form.port = panel.port
  form.protocol = panel.protocol || 'http'
  form.client_id = panel.client_id
  form.client_secret = panel.client_secret
  form.sync_interval = panel.sync_interval || 30
  form.timeout = panel.timeout || 30
  form.remarks = panel.remarks || ''
  form.is_enable = panel.is_enable
}

/**
 * 处理提交
 */
const handleSubmit = async () => {
  if (!validateForm()) {
    return
  }
  
  try {
    submitting.value = true
    
    // 构建提交数据
    const submitData = {
      ...form,
      status: 'offline', // 新建面板默认离线状态
      container_count: 0,
      last_sync: new Date().toISOString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    
    // 这里调用API
    if (isEditMode.value) {
      // 编辑模式
      // await panelApi.update(form.id, submitData)
      toast.success('面板更新成功')
    } else {
      // 创建模式
      // const response = await panelApi.create(submitData)
      // submitData.id = response.data.id
      submitData.id = Date.now() // 模拟ID
      toast.success('面板创建成功')
    }
    
    emit('success', submitData as Panel)
  } catch (error: any) {
    console.error('保存面板失败:', error)
    const message = error.response?.data?.msg || '保存失败，请检查网络连接'
    toast.error(message)
  } finally {
    submitting.value = false
  }
}

/**
 * 关闭弹窗
 */
const closeModal = () => {
  emit('update:show', false)
  resetForm()
}

// 监听弹窗显示状态
watch(() => props.show, (newVal) => {
  if (newVal) {
    if (props.panel) {
      fillForm(props.panel)
    } else {
      resetForm()
    }
  }
})
</script>

<style scoped>
/* 自定义样式 */
.modal-box {
  max-height: 90vh;
  overflow-y: auto;
}

.divider {
  margin: 1.5rem 0;
}
</style>
