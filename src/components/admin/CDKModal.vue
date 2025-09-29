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
        {{ isEditMode ? '编辑CDK' : '生成CDK' }}
      </h3>

      <!-- 表单 -->
      <form @submit.prevent="handleSubmit" class="space-y-6">
        <!-- 生成数量 (仅创建模式) -->
        <div v-if="!isEditMode" class="form-control">
          <label class="label">
            <span class="label-text">生成数量 <span class="text-error">*</span></span>
          </label>
          <input 
            v-model.number="form.quantity"
            type="number" 
            min="1"
            max="100"
            placeholder="1" 
            class="input input-bordered"
            :class="{ 'input-error': errors.quantity }"
            required
          />
          <label v-if="errors.quantity" class="label">
            <span class="label-text-alt text-error">{{ errors.quantity }}</span>
          </label>
          <label class="label">
            <span class="label-text-alt text-base-content/50">一次最多生成100个CDK</span>
          </label>
        </div>

        <!-- 使用次数 -->
        <div class="form-control">
          <label class="label">
            <span class="label-text">使用次数 <span class="text-error">*</span></span>
          </label>
          <input 
            v-model.number="form.total_uses"
            type="number" 
            min="1"
            max="1000"
            placeholder="10" 
            class="input input-bordered"
            :class="{ 'input-error': errors.total_uses }"
            required
          />
          <label v-if="errors.total_uses" class="label">
            <span class="label-text-alt text-error">{{ errors.total_uses }}</span>
          </label>
          <label class="label">
            <span class="label-text-alt text-base-content/50">每个CDK可使用的总次数</span>
          </label>
        </div>

        <!-- 有效期 -->
        <div class="form-control">
          <label class="label">
            <span class="label-text">有效期类型</span>
          </label>
          <div class="form-control">
            <label class="label cursor-pointer justify-start gap-3">
              <input 
                v-model="form.validity_type" 
                type="radio" 
                value="days" 
                class="radio radio-primary"
              />
              <span class="label-text">按天数</span>
            </label>
          </div>
          <div class="form-control">
            <label class="label cursor-pointer justify-start gap-3">
              <input 
                v-model="form.validity_type" 
                type="radio" 
                value="date" 
                class="radio radio-primary"
              />
              <span class="label-text">指定日期</span>
            </label>
          </div>
        </div>

        <!-- 有效期天数 -->
        <div v-if="form.validity_type === 'days'" class="form-control">
          <label class="label">
            <span class="label-text">有效天数 <span class="text-error">*</span></span>
          </label>
          <select 
            v-model.number="form.validity_days" 
            class="select select-bordered"
            :class="{ 'select-error': errors.validity_days }"
          >
            <option value="">请选择有效天数</option>
            <option value="7">7天</option>
            <option value="15">15天</option>
            <option value="30">30天</option>
            <option value="60">60天</option>
            <option value="90">90天</option>
            <option value="180">180天</option>
            <option value="365">365天</option>
          </select>
          <label v-if="errors.validity_days" class="label">
            <span class="label-text-alt text-error">{{ errors.validity_days }}</span>
          </label>
        </div>

        <!-- 指定过期日期 -->
        <div v-if="form.validity_type === 'date'" class="form-control">
          <label class="label">
            <span class="label-text">过期日期 <span class="text-error">*</span></span>
          </label>
          <input 
            v-model="form.expires_at"
            type="datetime-local" 
            class="input input-bordered"
            :class="{ 'input-error': errors.expires_at }"
            :min="minDateTime"
            required
          />
          <label v-if="errors.expires_at" class="label">
            <span class="label-text-alt text-error">{{ errors.expires_at }}</span>
          </label>
        </div>

        <!-- CDK前缀 (仅创建模式) -->
        <div v-if="!isEditMode" class="form-control">
          <label class="label">
            <span class="label-text">CDK前缀</span>
          </label>
          <input 
            v-model="form.prefix"
            type="text" 
            placeholder="CDK-2024" 
            class="input input-bordered"
            maxlength="20"
          />
          <label class="label">
            <span class="label-text-alt text-base-content/50">可选，不填写将使用默认前缀</span>
          </label>
        </div>

        <!-- 备注 -->
        <div class="form-control">
          <label class="label">
            <span class="label-text">备注</span>
          </label>
          <textarea 
            v-model="form.remarks"
            class="textarea textarea-bordered h-20"
            placeholder="可选，添加CDK的说明信息..."
            maxlength="200"
          ></textarea>
          <label class="label">
            <span class="label-text-alt text-base-content/50">{{ form.remarks?.length || 0 }}/200</span>
          </label>
        </div>

        <!-- 预览信息 -->
        <div class="bg-base-200 rounded-lg p-4">
          <h4 class="font-semibold mb-2">生成预览</h4>
          <div class="space-y-1 text-sm">
            <div v-if="!isEditMode" class="flex justify-between">
              <span>生成数量:</span>
              <span class="font-semibold">{{ form.quantity || 0 }} 个</span>
            </div>
            <div class="flex justify-between">
              <span>使用次数:</span>
              <span class="font-semibold">{{ form.total_uses || 0 }} 次/个</span>
            </div>
            <div class="flex justify-between">
              <span>过期时间:</span>
              <span class="font-semibold">{{ getExpirationPreview() }}</span>
            </div>
            <div v-if="!isEditMode && form.quantity && form.total_uses" class="flex justify-between border-t pt-2 mt-2">
              <span>总可用次数:</span>
              <span class="font-semibold text-primary">{{ form.quantity * form.total_uses }} 次</span>
            </div>
          </div>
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
            {{ submitting ? '处理中...' : (isEditMode ? '更新' : '生成') }}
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

// Props 和 Emits
interface Props {
  show: boolean
  cdk?: CDK | null
}

interface Emits {
  (e: 'update:show', value: boolean): void
  (e: 'success', cdk: CDK | CDK[]): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// 响应式数据
const submitting = ref(false)

// 表单数据
const form = reactive({
  quantity: 1,
  total_uses: 10,
  validity_type: 'days',
  validity_days: 30,
  expires_at: '',
  prefix: '',
  remarks: ''
})

// 错误信息
const errors = reactive({
  quantity: '',
  total_uses: '',
  validity_days: '',
  expires_at: ''
})

// 计算属性
const isEditMode = computed(() => !!props.cdk?.id)

const minDateTime = computed(() => {
  const now = new Date()
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset())
  return now.toISOString().slice(0, 16)
})

/**
 * 获取过期时间预览
 */
const getExpirationPreview = (): string => {
  if (form.validity_type === 'days' && form.validity_days) {
    const expireDate = new Date()
    expireDate.setDate(expireDate.getDate() + form.validity_days)
    return expireDate.toLocaleDateString('zh-CN')
  } else if (form.validity_type === 'date' && form.expires_at) {
    const expireDate = new Date(form.expires_at)
    return expireDate.toLocaleDateString('zh-CN')
  }
  return '未设置'
}

/**
 * 验证表单
 */
const validateForm = (): boolean => {
  let isValid = true
  
  // 清空之前的错误
  Object.keys(errors).forEach(key => {
    errors[key as keyof typeof errors] = ''
  })
  
  // 验证生成数量 (仅创建模式)
  if (!isEditMode.value) {
    if (!form.quantity || form.quantity < 1 || form.quantity > 100) {
      errors.quantity = '生成数量必须在1-100之间'
      isValid = false
    }
  }
  
  // 验证使用次数
  if (!form.total_uses || form.total_uses < 1 || form.total_uses > 1000) {
    errors.total_uses = '使用次数必须在1-1000之间'
    isValid = false
  }
  
  // 验证有效期
  if (form.validity_type === 'days') {
    if (!form.validity_days) {
      errors.validity_days = '请选择有效天数'
      isValid = false
    }
  } else if (form.validity_type === 'date') {
    if (!form.expires_at) {
      errors.expires_at = '请选择过期日期'
      isValid = false
    } else {
      const expireDate = new Date(form.expires_at)
      const now = new Date()
      if (expireDate <= now) {
        errors.expires_at = '过期日期必须晚于当前时间'
        isValid = false
      }
    }
  }
  
  return isValid
}

/**
 * 生成CDK密钥
 */
const generateCDKKey = (prefix?: string): string => {
  const defaultPrefix = prefix || 'CDK'
  const timestamp = new Date().getFullYear()
  const randomStr = Math.random().toString(36).substring(2, 10).toUpperCase()
  return `${defaultPrefix}-${timestamp}-${randomStr}`
}

/**
 * 计算过期时间
 */
const calculateExpiresAt = (): string => {
  if (form.validity_type === 'days' && form.validity_days) {
    const expireDate = new Date()
    expireDate.setDate(expireDate.getDate() + form.validity_days)
    expireDate.setHours(23, 59, 59, 999)
    return expireDate.toISOString()
  } else if (form.validity_type === 'date' && form.expires_at) {
    return new Date(form.expires_at).toISOString()
  }
  return ''
}

/**
 * 重置表单
 */
const resetForm = () => {
  form.quantity = 1
  form.total_uses = 10
  form.validity_type = 'days'
  form.validity_days = 30
  form.expires_at = ''
  form.prefix = ''
  form.remarks = ''
  
  // 清空错误信息
  Object.keys(errors).forEach(key => {
    errors[key as keyof typeof errors] = ''
  })
}

/**
 * 填充表单数据 (编辑模式)
 */
const fillForm = (cdk: CDK) => {
  form.total_uses = cdk.total_uses
  form.expires_at = cdk.expires_at.slice(0, 16) // 转换为 datetime-local 格式
  form.validity_type = 'date'
  form.remarks = cdk.remarks || ''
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
    
    const expiresAt = calculateExpiresAt()
    
    if (isEditMode.value && props.cdk) {
      // 编辑模式 - 更新单个CDK
      const updatedCDK: CDK = {
        ...props.cdk,
        total_uses: form.total_uses,
        expires_at: expiresAt,
        remarks: form.remarks,
        updated_at: new Date().toISOString()
      }
      
      // 这里调用API更新CDK
      // await cdkApi.update(props.cdk.id, updatedCDK)
      
      toast.success('CDK更新成功')
      emit('success', updatedCDK)
    } else {
      // 创建模式 - 生成多个CDK
      const newCDKs: CDK[] = []
      
      for (let i = 0; i < form.quantity; i++) {
        const newCDK: CDK = {
          id: Date.now() + i, // 模拟ID
          key: generateCDKKey(form.prefix),
          total_uses: form.total_uses,
          remaining_uses: form.total_uses,
          status: 'valid',
          expires_at: expiresAt,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          remarks: form.remarks
        }
        newCDKs.push(newCDK)
      }
      
      // 这里调用API批量创建CDK
      // await cdkApi.batchCreate(newCDKs)
      
      toast.success(`成功生成 ${form.quantity} 个CDK`)
      emit('success', form.quantity === 1 ? newCDKs[0] : newCDKs)
    }
  } catch (error: any) {
    console.error('保存CDK失败:', error)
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
    if (props.cdk) {
      fillForm(props.cdk)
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
</style>
