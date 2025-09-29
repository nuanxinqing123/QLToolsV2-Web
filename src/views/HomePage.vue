<template>
  <div class="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5">
    <!-- 导航栏 -->
    <div class="navbar bg-base-100 shadow-lg">
      <div class="navbar-start">
        <div class="text-xl font-bold text-primary">QLTools V2</div>
      </div>
      <div class="navbar-end">
        <button 
          class="btn btn-primary btn-sm"
          @click="showLoginModal = true"
        >
          管理员登录
        </button>
      </div>
    </div>

    <!-- 主要内容 -->
    <div class="container mx-auto px-4 py-8">
      <!-- 在线服务列表 -->
      <div id="services" class="mb-12">
        <h2 class="text-3xl font-bold text-center mb-8">在线服务</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            v-for="service in (onlineServices || [])" 
            :key="service.id"
            class="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div class="card-body">
              <h3 class="card-title text-primary">{{ service.name }}</h3>
              <div class="space-y-2 text-sm">
                <div class="flex justify-between">
                  <span class="text-base-content/70">负载数量:</span>
                  <span class="font-semibold">{{ service.quantity }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-base-content/70">可用位置:</span>
                  <span class="font-semibold text-success">{{ service.available_slots }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-base-content/70">CDK消耗:</span>
                  <span class="font-semibold">{{ service.cdk_limit }}</span>
                </div>
              </div>
              
              <!-- 提示信息 -->
              <div v-if="service.is_prompt" class="alert alert-info alert-sm mt-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="stroke-current shrink-0 w-4 h-4">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span class="text-xs">{{ service.prompt_content }}</span>
              </div>

              <div class="card-actions justify-end mt-4">
                <button 
                  class="btn btn-primary btn-sm"
                  @click="openSubmitModal(service)"
                  :disabled="service.available_slots <= 0"
                >
                  {{ service.available_slots > 0 ? '提交变量' : '暂无位置' }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- 加载状态 -->
        <div v-if="servicesLoading" class="flex justify-center py-12">
          <span class="loading loading-spinner loading-lg text-primary"></span>
        </div>

        <!-- 空状态 -->
        <div v-if="!servicesLoading && (!onlineServices || onlineServices.length === 0)" class="text-center py-12">
          <div class="text-base-content/50 text-lg">暂无在线服务</div>
        </div>
      </div>
    </div>

    <!-- 登录注册弹窗 -->
    <AuthModal 
      v-model:show="showLoginModal"
      @login-success="handleLoginSuccess"
    />

    <!-- 提交变量弹窗 -->
    <SubmitVariableModal
      v-model:show="showSubmitModal"
      :service="selectedService"
      @submit-success="handleSubmitSuccess"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { openApi } from '../api/services/open'
import { useAuthStore } from '../stores/auth'
import AuthModal from '../components/AuthModal.vue'
import SubmitVariableModal from '../components/SubmitVariableModal.vue'
import type { OnlineServiceInfo } from '../api/types/open'
import toast from '../utils/toast'

// 路由和状态管理
const router = useRouter()
const authStore = useAuthStore()

// 响应式数据
const showLoginModal = ref(false)
const showSubmitModal = ref(false)
const selectedService = ref<OnlineServiceInfo | null>(null)
const onlineServices = ref<OnlineServiceInfo[]>([])
const servicesLoading = ref(false)

/**
 * 获取在线服务列表
 */
const fetchOnlineServices = async () => {
  try {
    servicesLoading.value = true
    const response = await openApi.getOnlineServices()
    
    if (response.code === 20000) {
      // 确保 list 不为 null，如果为 null 则设置为空数组
      onlineServices.value = response.data.list || []
    } else {
      toast.error(response.msg || '获取服务列表失败')
    }
  } catch (error: any) {
    console.error('获取在线服务失败:', error)
    toast.error('获取服务列表失败，请检查网络连接')
  } finally {
    servicesLoading.value = false
  }
}

/**
 * 滚动到服务区域
 */
const scrollToServices = () => {
  const element = document.getElementById('services')
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

/**
 * 打开提交变量弹窗
 */
const openSubmitModal = (service: OnlineServiceInfo) => {
  selectedService.value = service
  showSubmitModal.value = true
}

/**
 * 处理登录成功
 */
const handleLoginSuccess = () => {
  showLoginModal.value = false
  router.push('/admin')
}

/**
 * 处理提交成功
 */
const handleSubmitSuccess = () => {
  showSubmitModal.value = false
  // 重新获取服务列表以更新可用位置
  fetchOnlineServices()
}

// 组件挂载时获取数据
onMounted(() => {
  fetchOnlineServices()
  
  // 检查URL参数是否需要显示登录弹窗
  const urlParams = new URLSearchParams(window.location.search)
  if (urlParams.get('showLogin') === 'true') {
    showLoginModal.value = true
  }
})
</script>

<style scoped>
/* 自定义样式 */
.hero {
  background: linear-gradient(135deg, rgba(var(--p), 0.1) 0%, rgba(var(--s), 0.1) 100%);
}
</style>
