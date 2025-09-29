<template>
  <div class="p-4 space-y-4">
    <h2 class="text-2xl font-bold mb-4">Toast 测试组件</h2>
    
    <div class="grid grid-cols-2 gap-4">
      <button 
        class="btn btn-info" 
        @click="showInfoToast"
      >
        显示信息提示
      </button>
      
      <button 
        class="btn btn-success" 
        @click="showSuccessToast"
      >
        显示成功提示
      </button>
      
      <button 
        class="btn btn-warning" 
        @click="showWarningToast"
      >
        显示警告提示
      </button>
      
      <button 
        class="btn btn-error" 
        @click="showErrorToast"
      >
        显示错误提示
      </button>
    </div>
    
    <div class="divider">高级选项</div>
    
    <div class="grid grid-cols-2 gap-4">
      <button 
        class="btn btn-outline" 
        @click="showPersistentToast"
      >
        显示持久提示（不自动关闭）
      </button>
      
      <button 
        class="btn btn-outline" 
        @click="showToastWithCloseButton"
      >
        显示带关闭按钮的提示
      </button>
      
      <button 
        class="btn btn-outline" 
        @click="showToastAtDifferentPosition"
      >
        显示不同位置的提示
      </button>
      
      <button 
        class="btn btn-outline btn-error" 
        @click="clearAllToasts"
      >
        清除所有提示
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import toast from '../utils/toast'

// 基础提示函数
const showInfoToast = () => {
  toast.info('这是一条信息提示')
}

const showSuccessToast = () => {
  toast.success('操作成功完成！')
}

const showWarningToast = () => {
  toast.warning('请注意这个警告信息')
}

const showErrorToast = () => {
  toast.error('发生了一个错误')
}

// 高级选项函数
const showPersistentToast = () => {
  toast.info('这条消息不会自动消失', { duration: 0 })
}

const showToastWithCloseButton = () => {
  toast.success('这条消息有关闭按钮', { 
    showCloseButton: true,
    duration: 0 
  })
}

const showToastAtDifferentPosition = () => {
  toast.info('这条消息显示在左上角', { 
    position: 'top-start',
    duration: 5000 
  })
}

const clearAllToasts = () => {
  toast.clear()
}
</script>
