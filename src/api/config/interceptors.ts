import type { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios'
import toast from '../../utils/toast'

/**
 * 获取存储的访问令牌
 */
const getAccessToken = (): string | null => {
  return localStorage.getItem('access_token')
}

/**
 * 获取存储的刷新令牌
 */
const getRefreshToken = (): string | null => {
  return localStorage.getItem('refresh_token')
}

/**
 * 保存令牌到本地存储
 */
const saveTokens = (accessToken: string, refreshToken?: string) => {
  localStorage.setItem('access_token', accessToken)
  if (refreshToken) {
    localStorage.setItem('refresh_token', refreshToken)
  }
}

/**
 * 清除本地存储的令牌
 */
const clearTokens = () => {
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
}

/**
 * 刷新访问令牌
 */
const refreshAccessToken = async (instance: AxiosInstance): Promise<string | null> => {
  const refreshToken = getRefreshToken()
  if (!refreshToken) {
    return null
  }

  try {
    const response = await instance.post('/auth/refresh', {
      refresh_token: refreshToken,
    })

    if (response.data?.code === 20000 && response.data?.data?.access_token) {
      const newAccessToken = response.data.data.access_token
      saveTokens(newAccessToken)
      return newAccessToken
    }
  } catch (error) {
    console.error('刷新令牌失败:', error)
    clearTokens()
  }

  return null
}

/**
 * 设置请求和响应拦截器
 */
export const setupInterceptors = (instance: AxiosInstance) => {
  // 请求拦截器
  instance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      // 添加访问令牌到请求头
      const token = getAccessToken()
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`
      }

      // 打印请求信息（开发环境）
      if (import.meta.env.DEV) {
        console.log(`🚀 API请求: ${config.method?.toUpperCase()} ${config.url}`, {
          params: config.params,
          data: config.data,
        })
      }

      return config
    },
    (error: AxiosError) => {
      console.error('请求拦截器错误:', error)
      return Promise.reject(error)
    }
  )

  // 响应拦截器
  instance.interceptors.response.use(
    (response) => {
      // 打印响应信息（开发环境）
      if (import.meta.env.DEV) {
        console.log(`✅ API响应: ${response.config.method?.toUpperCase()} ${response.config.url}`, {
          status: response.status,
          data: response.data,
        })
      }

      return response
    },
    async (error: AxiosError) => {
      const { response, config } = error

      // 打印错误信息（开发环境）
      if (import.meta.env.DEV) {
        console.error(`❌ API错误: ${config?.method?.toUpperCase()} ${config?.url}`, {
          status: response?.status,
          data: response?.data,
        })
      }

      // 处理 401 未授权错误
      if (response?.status === 401 && config) {
        // 尝试刷新令牌
        const newToken = await refreshAccessToken(instance)
        
        if (newToken && config.headers) {
          // 更新请求头中的令牌并重试请求
          config.headers.Authorization = `Bearer ${newToken}`
          return instance.request(config)
        } else {
          // 刷新失败，清除令牌并跳转到登录页
          clearTokens()
          toast.error('登录已过期，请重新登录')
          
          // 跳转到登录页（这里需要根据实际路由配置调整）
          if (window.location.pathname !== '/login') {
            window.location.href = '/login'
          }
        }
      }

      // 处理其他错误状态码
      if (response?.status) {
        const errorMessage = getErrorMessage(response.status, response.data)
        toast.error(errorMessage)
      } else {
        // 网络错误或其他错误
        toast.error('网络错误，请检查网络连接')
      }

      return Promise.reject(error)
    }
  )
}

/**
 * 根据状态码和响应数据获取错误消息
 */
const getErrorMessage = (status: number, data: any): string => {
  // 优先使用服务器返回的错误消息
  if (data?.msg) {
    return data.msg
  }

  // 根据状态码返回默认错误消息
  switch (status) {
    case 400:
      return '请求参数错误'
    case 401:
      return '未授权，请登录'
    case 403:
      return '禁止访问'
    case 404:
      return '请求的资源不存在'
    case 500:
      return '服务器内部错误'
    case 502:
      return '网关错误'
    case 503:
      return '服务不可用'
    case 504:
      return '网关超时'
    default:
      return `请求失败 (${status})`
  }
}

/**
 * 导出令牌管理函数，供其他模块使用
 */
export { getAccessToken, getRefreshToken, saveTokens, clearTokens }
