<template>
  <dialog :class="['modal', { 'modal-open': show }]">
    <div class="modal-box max-w-lg">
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
        提交变量 - {{ service?.name }}
      </h3>

      <!-- 服务信息 -->
      <div v-if="service" class="bg-base-200 rounded-lg p-4 mb-6">
        <div class="grid grid-cols-2 gap-4 text-sm">
          <div class="flex justify-between">
            <span class="text-base-content/70">负载数量:</span>
            <span class="font-semibold">{{ service.quantity }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-base-content/70">可用位置:</span>
            <span class="font-semibold text-success">{{ availableSlots }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-base-content/70">CDK消耗:</span>
            <span class="font-semibold">{{ service.cdk_limit }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-base-content/70">需要KEY:</span>
            <span class="font-semibold">{{ service.enable_key ? '是' : '否' }}</span>
          </div>
        </div>
        
        <!-- 备注信息 -->
        <div v-if="service.remarks" class="mt-3 pt-3 border-t border-base-300">
          <p class="text-sm text-base-content/70">{{ service.remarks }}</p>
        </div>
      </div>

      <!-- 提交表单 -->
      <form @submit.prevent="handleSubmit" class="space-y-4">
        <!-- 变量值 -->
        <div class="form-control">
          <label class="label">
            <span class="label-text">变量值 <span class="text-error">*</span></span>
          </label>
          <textarea 
            v-model="submitForm.value"
            class="textarea textarea-bordered w-full h-24"
            :class="{ 'textarea-error': errors.value }"
            placeholder="请输入变量值，多个值请用换行分隔"
            required
          ></textarea>
          <label v-if="errors.value" class="label">
            <span class="label-text-alt text-error">{{ errors.value }}</span>
          </label>
          <label class="label">
            <span class="label-text-alt text-base-content/50">
              提示：每行一个变量值，将自动分配到不同面板
            </span>
          </label>
        </div>

        <!-- CDK密钥 -->
        <div v-if="service?.enable_key" class="form-control">
          <label class="label">
            <span class="label-text">CDK密钥 <span class="text-error">*</span></span>
          </label>
          <div class="join w-full">
            <input 
              v-model="submitForm.key"
              type="text" 
              placeholder="请输入CDK密钥" 
              class="input input-bordered join-item flex-1"
              :class="{ 'input-error': errors.key }"
              required
            />
            <button 
              type="button"
              class="btn btn-outline join-item"
              @click="checkCDK"
              :disabled="!submitForm.key || cdkChecking"
            >
              <span v-if="cdkChecking" class="loading loading-spinner loading-sm"></span>
              {{ cdkChecking ? '验证中' : '验证' }}
            </button>
          </div>
          <label v-if="errors.key" class="label">
            <span class="label-text-alt text-error">{{ errors.key }}</span>
          </label>
          
          <!-- CDK验证结果 -->
          <div v-if="cdkValidation.checked" class="mt-2">
            <div v-if="cdkValidation.valid" class="alert alert-success alert-sm">
              <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-4 w-4" fill="none" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span class="text-xs">CDK有效，剩余使用次数: {{ cdkValidation.remainingUses }}</span>
            </div>
            <div v-else class="alert alert-error alert-sm">
              <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-4 w-4" fill="none" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span class="text-xs">{{ cdkValidation.message }}</span>
            </div>
          </div>
        </div>

        <!-- 备注 -->
        <div class="form-control">
          <label class="label">
            <span class="label-text">备注</span>
          </label>
          <input 
            v-model="submitForm.remarks"
            type="text" 
            placeholder="可选，添加备注信息" 
            class="input input-bordered w-full"
          />
        </div>

        <!-- 提交按钮 -->
        <div class="form-control mt-6">
          <button 
            type="submit" 
            class="btn btn-primary w-full"
            :disabled="!canSubmit || submitting"
          >
            <span v-if="submitting" class="loading loading-spinner loading-sm"></span>
            {{ submitting ? '提交中...' : '提交变量' }}
          </button>
        </div>
      </form>

      <!-- 提交结果 -->
      <div v-if="submitResult" class="mt-6">
        <div :class="['alert', submitResult.success ? 'alert-success' : 'alert-error']">
          <svg v-if="submitResult.success" xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <div class="font-semibold">{{ submitResult.message }}</div>
            <div v-if="submitResult.success && submitResult.submittedTo" class="text-sm mt-1">
              成功提交到 {{ submitResult.submittedTo }} 个面板
            </div>
            <div v-if="submitResult.success && submitResult.remainingCdk !== undefined" class="text-sm mt-1">
              剩余CDK次数: {{ submitResult.remainingCdk }}
            </div>
          </div>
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
import { ref, reactive, computed, watch } from 'vue'
import { openApi } from '../api/services/open'
import type { OnlineServiceInfo, SubmitVariableRequest } from '../api/types/open'
import toast from '../utils/toast'

// Props 和 Emits
interface Props {
  show: boolean
  service: OnlineServiceInfo | null
}

interface Emits {
  (e: 'update:show', value: boolean): void
  (e: 'submit-success'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// 响应式数据
const submitting = ref(false)
const cdkChecking = ref(false)
const availableSlots = ref(0)

// 表单数据
const submitForm = reactive<SubmitVariableRequest>({
  env_id: 0,
  value: '',
  key: '',
  remarks: ''
})

// 错误信息
const errors = reactive({
  value: '',
  key: ''
})

// CDK验证结果
const cdkValidation = reactive({
  checked: false,
  valid: false,
  remainingUses: 0,
  message: ''
})

// 提交结果
const submitResult = ref<{
  success: boolean
  message: string
  submittedTo?: number
  remainingCdk?: number
} | null>(null)

// 计算属性
const canSubmit = computed(() => {
  const hasValue = submitForm.value.trim() !== ''
  const hasValidCdk = !props.service?.enable_key || (cdkValidation.checked && cdkValidation.valid)
  const hasAvailableSlots = availableSlots.value > 0
  
  return hasValue && hasValidCdk && hasAvailableSlots && !submitting.value
})

/**
 * 获取可用位置数
 */
const fetchAvailableSlots = async () => {
  if (!props.service) return
  
  try {
    const response = await openApi.calculateAvailableSlots(props.service.id)
    if (response.code === 20000) {
      availableSlots.value = response.data.available_slots
    }
  } catch (error) {
    console.error('获取可用位置失败:', error)
  }
}

/**
 * 验证CDK
 */
const checkCDK = async () => {
  if (!submitForm.key.trim()) {
    errors.key = '请输入CDK密钥'
    return
  }
  
  try {
    cdkChecking.value = true
    errors.key = ''
    
    const response = await openApi.checkCDK({ key: submitForm.key })
    
    if (response.code === 20000) {
      cdkValidation.checked = true
      cdkValidation.valid = response.data.valid
      cdkValidation.remainingUses = response.data.remaining_uses
      cdkValidation.message = response.data.message
      
      if (!response.data.valid) {
        errors.key = response.data.message
      }
    } else {
      cdkValidation.checked = true
      cdkValidation.valid = false
      cdkValidation.message = response.msg || 'CDK验证失败'
      errors.key = cdkValidation.message
    }
  } catch (error: any) {
    console.error('CDK验证失败:', error)
    cdkValidation.checked = true
    cdkValidation.valid = false
    cdkValidation.message = '验证失败，请检查网络连接'
    errors.key = cdkValidation.message
  } finally {
    cdkChecking.value = false
  }
}

/**
 * 验证表单
 */
const validateForm = (): boolean => {
  let isValid = true
  
  // 清空之前的错误
  errors.value = ''
  errors.key = ''
  
  if (!submitForm.value.trim()) {
    errors.value = '请输入变量值'
    isValid = false
  }
  
  if (props.service?.enable_key) {
    if (!submitForm.key.trim()) {
      errors.key = '请输入CDK密钥'
      isValid = false
    } else if (!cdkValidation.checked || !cdkValidation.valid) {
      errors.key = '请先验证CDK密钥'
      isValid = false
    }
  }
  
  return isValid
}

/**
 * 处理提交
 */
const handleSubmit = async () => {
  if (!validateForm() || !props.service) {
    return
  }
  
  try {
    submitting.value = true
    submitResult.value = null
    
    // 设置环境变量ID
    submitForm.env_id = props.service.id
    
    const response = await openApi.submitVariable(submitForm)
    
    if (response.code === 20000) {
      submitResult.value = {
        success: true,
        message: response.data.message,
        submittedTo: response.data.submitted_to,
        remainingCdk: response.data.remaining_cdk
      }
      
      toast.success('变量提交成功')
      
      // 延迟关闭弹窗并触发成功事件
      setTimeout(() => {
        emit('submit-success')
        closeModal()
      }, 2000)
    } else {
      submitResult.value = {
        success: false,
        message: response.msg || '提交失败'
      }
    }
  } catch (error: any) {
    console.error('提交变量失败:', error)
    submitResult.value = {
      success: false,
      message: error.response?.data?.msg || '提交失败，请检查网络连接'
    }
  } finally {
    submitting.value = false
  }
}

/**
 * 清空表单数据
 */
const clearForm = () => {
  submitForm.value = ''
  submitForm.key = ''
  submitForm.remarks = ''
  
  // 清空错误信息
  errors.value = ''
  errors.key = ''
  
  // 清空CDK验证结果
  cdkValidation.checked = false
  cdkValidation.valid = false
  cdkValidation.remainingUses = 0
  cdkValidation.message = ''
  
  // 清空提交结果
  submitResult.value = null
}

/**
 * 关闭弹窗
 */
const closeModal = () => {
  emit('update:show', false)
  clearForm()
}

// 监听弹窗显示状态
watch(() => props.show, (newVal) => {
  if (newVal && props.service) {
    fetchAvailableSlots()
  }
})

// 监听服务变化
watch(() => props.service, (newService) => {
  if (newService) {
    availableSlots.value = newService.available_slots
    clearForm()
  }
})
</script>

<style scoped>
/* 自定义样式 */
.modal-box {
  max-height: 90vh;
  overflow-y: auto;
}
</style>
