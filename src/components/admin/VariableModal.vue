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
        {{ isEditMode ? '编辑变量' : '新增变量' }}
      </h3>

      <!-- 表单 -->
      <form @submit.prevent="handleSubmit" class="space-y-6">
        <!-- 基本信息 -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- 变量名称 -->
          <div class="form-control">
            <label class="label">
              <span class="label-text">变量名称 <span class="text-error">*</span></span>
            </label>
            <input 
              v-model="form.name"
              type="text" 
              placeholder="例如：JD_COOKIE" 
              class="input input-bordered"
              :class="{ 'input-error': errors.name }"
              required
            />
            <label v-if="errors.name" class="label">
              <span class="label-text-alt text-error">{{ errors.name }}</span>
            </label>
          </div>

          <!-- 负载数量 -->
          <div class="form-control">
            <label class="label">
              <span class="label-text">负载数量 <span class="text-error">*</span></span>
            </label>
            <input 
              v-model.number="form.quantity"
              type="number" 
              min="1"
              max="100"
              placeholder="10" 
              class="input input-bordered"
              :class="{ 'input-error': errors.quantity }"
              required
            />
            <label v-if="errors.quantity" class="label">
              <span class="label-text-alt text-error">{{ errors.quantity }}</span>
            </label>
          </div>
        </div>

        <!-- CDK设置 -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- CDK限制 -->
          <div class="form-control">
            <label class="label">
              <span class="label-text">CDK消耗限制 <span class="text-error">*</span></span>
            </label>
            <input 
              v-model.number="form.cdk_limit"
              type="number" 
              min="0"
              max="10"
              placeholder="1" 
              class="input input-bordered"
              :class="{ 'input-error': errors.cdk_limit }"
              required
            />
            <label class="label">
              <span class="label-text-alt text-base-content/50">每次提交消耗的CDK次数</span>
            </label>
          </div>

          <!-- 是否启用KEY验证 -->
          <div class="form-control">
            <label class="label">
              <span class="label-text">KEY验证</span>
            </label>
            <div class="form-control">
              <label class="label cursor-pointer justify-start gap-3">
                <input 
                  v-model="form.enable_key"
                  type="checkbox" 
                  class="toggle toggle-primary"
                />
                <span class="label-text">启用CDK密钥验证</span>
              </label>
            </div>
            <label class="label">
              <span class="label-text-alt text-base-content/50">开启后用户需要提供有效CDK</span>
            </label>
          </div>
        </div>

        <!-- 提示设置 -->
        <div class="form-control">
          <label class="label cursor-pointer justify-start gap-3">
            <input 
              v-model="form.is_prompt"
              type="checkbox" 
              class="toggle toggle-secondary"
            />
            <span class="label-text">启用提示信息</span>
          </label>
        </div>

        <!-- 提示内容 -->
        <div v-if="form.is_prompt" class="space-y-4">
          <div class="form-control">
            <label class="label">
              <span class="label-text">提示等级</span>
            </label>
            <select 
              v-model="form.prompt_level" 
              class="select select-bordered"
            >
              <option value="info">信息 (蓝色)</option>
              <option value="success">成功 (绿色)</option>
              <option value="warning">警告 (黄色)</option>
              <option value="error">错误 (红色)</option>
            </select>
          </div>

          <div class="form-control">
            <label class="label">
              <span class="label-text">提示内容</span>
            </label>
            <textarea 
              v-model="form.prompt_content"
              class="textarea textarea-bordered h-20"
              placeholder="请输入提示内容..."
            ></textarea>
            <label class="label">
              <span class="label-text-alt text-base-content/50">将在用户提交时显示</span>
            </label>
          </div>

          <!-- 提示预览 -->
          <div class="form-control">
            <label class="label">
              <span class="label-text">预览效果</span>
            </label>
            <div :class="['alert', `alert-${form.prompt_level}`]">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="stroke-current shrink-0 w-6 h-6">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <span>{{ form.prompt_content || '这里是提示内容预览' }}</span>
            </div>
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
            placeholder="可选，添加变量的说明信息..."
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
            <span class="label-text">启用变量</span>
          </label>
          <label class="label">
            <span class="label-text-alt text-base-content/50">禁用后用户无法看到和使用此变量</span>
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
import type { OnlineServiceInfo } from '../../api/types/open'
import toast from '../../utils/toast'

// Props 和 Emits
interface Props {
  show: boolean
  variable?: OnlineServiceInfo | null
}

interface Emits {
  (e: 'update:show', value: boolean): void
  (e: 'success', variable: OnlineServiceInfo): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// 响应式数据
const submitting = ref(false)

// 表单数据
const form = reactive({
  id: 0,
  name: '',
  quantity: 1,
  cdk_limit: 1,
  enable_key: true,
  is_prompt: false,
  prompt_content: '',
  prompt_level: 'info',
  remarks: '',
  is_enable: true
})

// 错误信息
const errors = reactive({
  name: '',
  quantity: '',
  cdk_limit: ''
})

// 计算属性
const isEditMode = computed(() => !!props.variable?.id)

/**
 * 验证表单
 */
const validateForm = (): boolean => {
  let isValid = true
  
  // 清空之前的错误
  Object.keys(errors).forEach(key => {
    errors[key as keyof typeof errors] = ''
  })
  
  // 验证变量名称
  if (!form.name.trim()) {
    errors.name = '请输入变量名称'
    isValid = false
  } else if (!/^[A-Z_][A-Z0-9_]*$/.test(form.name)) {
    errors.name = '变量名只能包含大写字母、数字和下划线，且以字母或下划线开头'
    isValid = false
  }
  
  // 验证负载数量
  if (!form.quantity || form.quantity < 1 || form.quantity > 100) {
    errors.quantity = '负载数量必须在1-100之间'
    isValid = false
  }
  
  // 验证CDK限制
  if (form.cdk_limit < 0 || form.cdk_limit > 10) {
    errors.cdk_limit = 'CDK限制必须在0-10之间'
    isValid = false
  }
  
  return isValid
}

/**
 * 重置表单
 */
const resetForm = () => {
  form.id = 0
  form.name = ''
  form.quantity = 1
  form.cdk_limit = 1
  form.enable_key = true
  form.is_prompt = false
  form.prompt_content = ''
  form.prompt_level = 'info'
  form.remarks = ''
  form.is_enable = true
  
  // 清空错误信息
  Object.keys(errors).forEach(key => {
    errors[key as keyof typeof errors] = ''
  })
}

/**
 * 填充表单数据
 */
const fillForm = (variable: OnlineServiceInfo) => {
  form.id = variable.id
  form.name = variable.name
  form.quantity = variable.quantity
  form.cdk_limit = variable.cdk_limit
  form.enable_key = variable.enable_key
  form.is_prompt = variable.is_prompt
  form.prompt_content = variable.prompt_content
  form.prompt_level = variable.prompt_level
  form.remarks = variable.remarks || ''
  form.is_enable = (variable as any).is_enable ?? true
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
      available_slots: form.quantity, // 新建时可用位置等于负载数量
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    
    // 这里调用API
    if (isEditMode.value) {
      // 编辑模式
      // await variableApi.update(form.id, submitData)
      toast.success('变量更新成功')
    } else {
      // 创建模式
      // const response = await variableApi.create(submitData)
      // submitData.id = response.data.id
      submitData.id = Date.now() // 模拟ID
      toast.success('变量创建成功')
    }
    
    emit('success', submitData as OnlineServiceInfo)
  } catch (error: any) {
    console.error('保存变量失败:', error)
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
    if (props.variable) {
      fillForm(props.variable)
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

.alert {
  font-size: 0.875rem;
}
</style>
