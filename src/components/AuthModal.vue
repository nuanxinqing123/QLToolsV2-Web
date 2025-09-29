<template>
  <dialog :class="['modal', { 'modal-open': show }]">
    <div class="modal-box max-w-md">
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
        {{ isLoginMode ? '管理员登录' : '用户注册' }}
      </h3>

      <!-- 登录表单 -->
      <form v-if="isLoginMode" @submit.prevent="handleLogin" class="space-y-4">
        <!-- 用户名 -->
        <div class="form-control">
          <label class="label">
            <span class="label-text">用户名</span>
          </label>
          <input 
            v-model="loginForm.username"
            type="text" 
            placeholder="请输入用户名" 
            class="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
            :class="{ 'input-error': loginErrors.username }"
            required
          />
          <label v-if="loginErrors.username" class="label">
            <span class="label-text-alt text-error">{{ loginErrors.username }}</span>
          </label>
        </div>

        <!-- 密码 -->
        <div class="form-control">
          <label class="label">
            <span class="label-text">密码</span>
          </label>
          <input 
            v-model="loginForm.password"
            type="password" 
            placeholder="请输入密码" 
            class="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
            :class="{ 'input-error': loginErrors.password }"
            required
          />
          <label v-if="loginErrors.password" class="label">
            <span class="label-text-alt text-error">{{ loginErrors.password }}</span>
          </label>
        </div>

        <!-- 验证码 -->
        <div class="form-control">
          <label class="label">
            <span class="label-text">验证码</span>
          </label>
          <div class="flex gap-2 items-center">
            <input 
              v-model="loginForm.captcha_code"
              type="text" 
              placeholder="请输入验证码" 
              class="input input-bordered flex-1 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
              :class="{ 'input-error': loginErrors.captcha_code }"
              required
            />
            <div 
              class="w-32 h-12 rounded cursor-pointer flex items-center justify-center"
              @click="refreshCaptcha"
            >
              <img 
                v-if="captchaImage" 
                :src="captchaImage" 
                alt="验证码"
                class="w-full h-full object-contain rounded"
              />
              <span v-else class="text-xs text-base-content/50">点击获取</span>
            </div>
          </div>
          <label v-if="loginErrors.captcha_code" class="label">
            <span class="label-text-alt text-error">{{ loginErrors.captcha_code }}</span>
          </label>
        </div>

        <!-- 登录按钮 -->
        <div class="form-control mt-6">
          <button 
            type="submit" 
            class="btn btn-primary w-full"
            :disabled="authStore.loading"
          >
            <span v-if="authStore.loading" class="loading loading-spinner loading-sm"></span>
            {{ authStore.loading ? '登录中...' : '登录' }}
          </button>
        </div>

        <!-- 切换到注册 -->
        <div class="text-center mt-4">
          <span class="text-sm text-base-content/70">还没有账号？</span>
          <button 
            type="button"
            class="btn btn-link btn-sm p-0 ml-1"
            @click="switchToRegister"
          >
            立即注册
          </button>
        </div>
      </form>

      <!-- 注册表单 -->
      <form v-else @submit.prevent="handleRegister" class="space-y-4">
        <!-- 用户名 -->
        <div class="form-control">
          <label class="label">
            <span class="label-text">用户名</span>
          </label>
          <input 
            v-model="registerForm.username"
            type="text" 
            placeholder="请输入用户名" 
            class="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
            :class="{ 'input-error': registerErrors.username }"
            required
          />
          <label v-if="registerErrors.username" class="label">
            <span class="label-text-alt text-error">{{ registerErrors.username }}</span>
          </label>
        </div>

        <!-- 密码 -->
        <div class="form-control">
          <label class="label">
            <span class="label-text">密码</span>
          </label>
          <input 
            v-model="registerForm.password"
            type="password" 
            placeholder="请输入密码" 
            class="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
            :class="{ 'input-error': registerErrors.password }"
            required
          />
          <label v-if="registerErrors.password" class="label">
            <span class="label-text-alt text-error">{{ registerErrors.password }}</span>
          </label>
        </div>

        <!-- 确认密码 -->
        <div class="form-control">
          <label class="label">
            <span class="label-text">确认密码</span>
          </label>
          <input 
            v-model="confirmPassword"
            type="password" 
            placeholder="请再次输入密码" 
            class="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
            :class="{ 'input-error': registerErrors.confirmPassword }"
            required
          />
          <label v-if="registerErrors.confirmPassword" class="label">
            <span class="label-text-alt text-error">{{ registerErrors.confirmPassword }}</span>
          </label>
        </div>

        <!-- 验证码 -->
        <div class="form-control">
          <label class="label">
            <span class="label-text">验证码</span>
          </label>
          <div class="flex gap-2 items-center">
            <input 
              v-model="registerForm.captcha_code"
              type="text" 
              placeholder="请输入验证码" 
              class="input input-bordered flex-1 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
              :class="{ 'input-error': registerErrors.captcha_code }"
              required
            />
            <div 
              class="w-32 h-12 rounded cursor-pointer flex items-center justify-center"
              @click="refreshCaptcha"
            >
              <img 
                v-if="captchaImage" 
                :src="captchaImage" 
                alt="验证码"
                class="w-full h-full object-contain rounded"
              />
              <span v-else class="text-xs text-base-content/50">点击获取</span>
            </div>
          </div>
          <label v-if="registerErrors.captcha_code" class="label">
            <span class="label-text-alt text-error">{{ registerErrors.captcha_code }}</span>
          </label>
        </div>

        <!-- 注册按钮 -->
        <div class="form-control mt-6">
          <button 
            type="submit" 
            class="btn btn-primary w-full"
            :disabled="authStore.loading"
          >
            <span v-if="authStore.loading" class="loading loading-spinner loading-sm"></span>
            {{ authStore.loading ? '注册中...' : '注册' }}
          </button>
        </div>

        <!-- 切换到登录 -->
        <div class="text-center mt-4">
          <span class="text-sm text-base-content/70">已有账号？</span>
          <button 
            type="button"
            class="btn btn-link btn-sm p-0 ml-1"
            @click="switchToLogin"
          >
            立即登录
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
import { ref, reactive, watch, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import type { LoginRequest, RegisterRequest } from '../api/types/auth'
import toast from '../utils/toast'

// Props 和 Emits
interface Props {
  show: boolean
}

interface Emits {
  (e: 'update:show', value: boolean): void
  (e: 'login-success'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// 状态管理
const authStore = useAuthStore()

// 响应式数据
const isLoginMode = ref(true)
const captchaImage = ref('')
const captchaId = ref('')
const confirmPassword = ref('')

// 表单数据
const loginForm = reactive<LoginRequest>({
  username: '',
  password: '',
  captcha_id: '',
  captcha_code: ''
})

const registerForm = reactive<RegisterRequest>({
  username: '',
  password: '',
  captcha_id: '',
  captcha_code: ''
})

// 错误信息
const loginErrors = reactive({
  username: '',
  password: '',
  captcha_code: ''
})

const registerErrors = reactive({
  username: '',
  password: '',
  confirmPassword: '',
  captcha_code: ''
})

/**
 * 获取验证码
 */
const refreshCaptcha = async () => {
  try {
    const result = await authStore.getCaptcha()
    if (result.success && result.data) {
      captchaId.value = result.data.captcha_id
      captchaImage.value = result.data.captcha_base64
      
      // 更新表单中的验证码ID
      loginForm.captcha_id = captchaId.value
      registerForm.captcha_id = captchaId.value
    }
  } catch (error) {
    console.error('获取验证码失败:', error)
  }
}

/**
 * 清空表单数据
 */
const clearForms = () => {
  // 清空登录表单
  loginForm.username = ''
  loginForm.password = ''
  loginForm.captcha_code = ''
  
  // 清空注册表单
  registerForm.username = ''
  registerForm.password = ''
  registerForm.captcha_code = ''
  confirmPassword.value = ''
  
  // 清空错误信息
  Object.keys(loginErrors).forEach(key => {
    loginErrors[key as keyof typeof loginErrors] = ''
  })
  Object.keys(registerErrors).forEach(key => {
    registerErrors[key as keyof typeof registerErrors] = ''
  })
}

/**
 * 验证登录表单
 */
const validateLoginForm = (): boolean => {
  let isValid = true
  
  // 清空之前的错误
  Object.keys(loginErrors).forEach(key => {
    loginErrors[key as keyof typeof loginErrors] = ''
  })
  
  if (!loginForm.username.trim()) {
    loginErrors.username = '请输入用户名'
    isValid = false
  }
  
  if (!loginForm.password.trim()) {
    loginErrors.password = '请输入密码'
    isValid = false
  }
  
  if (!loginForm.captcha_code.trim()) {
    loginErrors.captcha_code = '请输入验证码'
    isValid = false
  }
  
  return isValid
}

/**
 * 验证注册表单
 */
const validateRegisterForm = (): boolean => {
  let isValid = true
  
  // 清空之前的错误
  Object.keys(registerErrors).forEach(key => {
    registerErrors[key as keyof typeof registerErrors] = ''
  })
  
  if (!registerForm.username.trim()) {
    registerErrors.username = '请输入用户名'
    isValid = false
  } else if (registerForm.username.length < 3) {
    registerErrors.username = '用户名至少3个字符'
    isValid = false
  }
  
  if (!registerForm.password.trim()) {
    registerErrors.password = '请输入密码'
    isValid = false
  } else if (registerForm.password.length < 6) {
    registerErrors.password = '密码至少6个字符'
    isValid = false
  }
  
  if (!confirmPassword.value.trim()) {
    registerErrors.confirmPassword = '请确认密码'
    isValid = false
  } else if (confirmPassword.value !== registerForm.password) {
    registerErrors.confirmPassword = '两次密码输入不一致'
    isValid = false
  }
  
  if (!registerForm.captcha_code.trim()) {
    registerErrors.captcha_code = '请输入验证码'
    isValid = false
  }
  
  return isValid
}

/**
 * 处理登录
 */
const handleLogin = async () => {
  if (!validateLoginForm()) {
    return
  }
  
  const result = await authStore.login(loginForm)
  if (result.success) {
    emit('login-success')
    closeModal()
  } else {
    // 登录失败，刷新验证码
    refreshCaptcha()
    loginForm.captcha_code = ''
  }
}

/**
 * 处理注册
 */
const handleRegister = async () => {
  if (!validateRegisterForm()) {
    return
  }
  
  const result = await authStore.register(registerForm)
  if (result.success) {
    toast.success('注册成功，请登录')
    switchToLogin()
  } else {
    // 注册失败，刷新验证码
    refreshCaptcha()
    registerForm.captcha_code = ''
  }
}

/**
 * 切换到注册模式
 */
const switchToRegister = () => {
  isLoginMode.value = false
  clearForms()
  refreshCaptcha()
}

/**
 * 切换到登录模式
 */
const switchToLogin = () => {
  isLoginMode.value = true
  clearForms()
  refreshCaptcha()
}

/**
 * 关闭弹窗
 */
const closeModal = () => {
  emit('update:show', false)
  clearForms()
}

// 监听弹窗显示状态
watch(() => props.show, (newVal) => {
  if (newVal) {
    refreshCaptcha()
  }
})

// 组件挂载时获取验证码
onMounted(() => {
  if (props.show) {
    refreshCaptcha()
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
