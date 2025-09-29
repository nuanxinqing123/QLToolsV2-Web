<template>
  <dialog :class="['modal', { 'modal-open': show }]">
    <div class="modal-box max-w-md">
      <!-- 图标 -->
      <div class="flex justify-center mb-4">
        <div :class="['rounded-full p-3', iconBgClass]">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            class="h-8 w-8" 
            :class="iconClass"
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              :d="iconPath" 
            />
          </svg>
        </div>
      </div>

      <!-- 标题 -->
      <h3 class="font-bold text-lg text-center mb-4">{{ title }}</h3>

      <!-- 消息内容 -->
      <p class="text-center text-base-content/70 mb-6">{{ message }}</p>

      <!-- 按钮组 -->
      <div class="modal-action justify-center">
        <button 
          class="btn btn-ghost"
          @click="handleCancel"
        >
          {{ cancelText }}
        </button>
        <button 
          :class="['btn', confirmClass]"
          @click="handleConfirm"
          :disabled="loading"
        >
          <span v-if="loading" class="loading loading-spinner loading-sm"></span>
          {{ loading ? loadingText : confirmText }}
        </button>
      </div>
    </div>

    <!-- 点击背景关闭 -->
    <form method="dialog" class="modal-backdrop">
      <button @click="handleCancel">close</button>
    </form>
  </dialog>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// Props 和 Emits
interface Props {
  show: boolean
  title?: string
  message?: string
  confirmText?: string
  cancelText?: string
  confirmClass?: string
  loadingText?: string
  type?: 'warning' | 'error' | 'info' | 'success'
}

interface Emits {
  (e: 'update:show', value: boolean): void
  (e: 'confirm'): void
  (e: 'cancel'): void
}

const props = withDefaults(defineProps<Props>(), {
  title: '确认操作',
  message: '您确定要执行此操作吗？',
  confirmText: '确认',
  cancelText: '取消',
  confirmClass: 'btn-primary',
  loadingText: '处理中...',
  type: 'warning'
})

const emit = defineEmits<Emits>()

// 响应式数据
const loading = ref(false)

// 计算属性
const iconPath = computed(() => {
  switch (props.type) {
    case 'error':
      return 'M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z'
    case 'success':
      return 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
    case 'info':
      return 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
    case 'warning':
    default:
      return 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z'
  }
})

const iconClass = computed(() => {
  switch (props.type) {
    case 'error':
      return 'text-error'
    case 'success':
      return 'text-success'
    case 'info':
      return 'text-info'
    case 'warning':
    default:
      return 'text-warning'
  }
})

const iconBgClass = computed(() => {
  switch (props.type) {
    case 'error':
      return 'bg-error/10'
    case 'success':
      return 'bg-success/10'
    case 'info':
      return 'bg-info/10'
    case 'warning':
    default:
      return 'bg-warning/10'
  }
})

/**
 * 处理确认
 */
const handleConfirm = async () => {
  try {
    loading.value = true
    emit('confirm')
  } finally {
    // 注意：这里不直接设置 loading.value = false
    // 因为父组件可能需要控制加载状态
    // 父组件应该在操作完成后关闭弹窗
  }
}

/**
 * 处理取消
 */
const handleCancel = () => {
  loading.value = false
  emit('cancel')
  emit('update:show', false)
}

// 暴露方法给父组件
defineExpose({
  setLoading: (value: boolean) => {
    loading.value = value
  }
})
</script>

<style scoped>
/* 自定义样式 */
.modal-box {
  text-align: center;
}
</style>
