import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { authApi } from '../api/services/auth'
import { getAccessToken, saveTokens, clearTokens } from '../api/config/interceptors'
import type { LoginRequest, RegisterRequest } from '../api/types/auth'
import toast from '../utils/toast'

/**
 * 用户认证状态管理
 */
export const useAuthStore = defineStore('auth', () => {
  // 状态
  const isLoggedIn = ref(false)
  const userInfo = ref<any>(null)
  const loading = ref(false)

  // 计算属性
  const isAuthenticated = computed(() => {
    return isLoggedIn.value && !!getAccessToken()
  })

  /**
   * 初始化认证状态
   */
  const initAuth = () => {
    const token = getAccessToken()
    isLoggedIn.value = !!token
  }

  /**
   * 用户登录
   */
  const login = async (loginData: LoginRequest) => {
    try {
      loading.value = true
      const response = await authApi.login(loginData)
      
      if (response.code === 20000) {
        // 保存令牌
        saveTokens(response.data.access_token, response.data.refresh_token)
        isLoggedIn.value = true
        
        toast.success(response.data.message || '登录成功')
        return { success: true }
      } else {
        toast.error(response.msg || '登录失败')
        return { success: false, message: response.msg }
      }
    } catch (error: any) {
      const message = error.response?.data?.msg || '登录失败，请检查网络连接'
      toast.error(message)
      return { success: false, message }
    } finally {
      loading.value = false
    }
  }

  /**
   * 用户注册
   */
  const register = async (registerData: RegisterRequest) => {
    try {
      loading.value = true
      const response = await authApi.register(registerData)
      
      if (response.code === 20000) {
        toast.success(response.data.message || '注册成功')
        return { success: true }
      } else {
        toast.error(response.msg || '注册失败')
        return { success: false, message: response.msg }
      }
    } catch (error: any) {
      const message = error.response?.data?.msg || '注册失败，请检查网络连接'
      toast.error(message)
      return { success: false, message }
    } finally {
      loading.value = false
    }
  }

  /**
   * 用户登出
   */
  const logout = async () => {
    try {
      await authApi.logout()
    } catch (error) {
      console.error('登出请求失败:', error)
    } finally {
      // 清除本地状态
      clearTokens()
      isLoggedIn.value = false
      userInfo.value = null
      toast.success('已退出登录')
    }
  }

  /**
   * 获取验证码
   */
  const getCaptcha = async () => {
    try {
      const response = await authApi.getCaptcha()
      if (response.code === 20000) {
        return {
          success: true,
          data: response.data
        }
      } else {
        toast.error(response.msg || '获取验证码失败')
        return { success: false, message: response.msg }
      }
    } catch (error: any) {
      const message = error.response?.data?.msg || '获取验证码失败'
      toast.error(message)
      return { success: false, message }
    }
  }

  return {
    // 状态
    isLoggedIn,
    userInfo,
    loading,
    
    // 计算属性
    isAuthenticated,
    
    // 方法
    initAuth,
    login,
    register,
    logout,
    getCaptcha
  }
})
