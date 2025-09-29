import axios from 'axios'
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'
import { setupInterceptors } from './interceptors'

/**
 * API 基础配置
 */
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:1500/api'

/**
 * 创建 axios 实例
 */
const createAxiosInstance = (config?: AxiosRequestConfig): AxiosInstance => {
  const instance = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000, // 10秒超时
    headers: {
      'Content-Type': 'application/json',
    },
    ...config,
  })

  // 设置拦截器
  setupInterceptors(instance)

  return instance
}

/**
 * 默认的 HTTP 客户端实例
 */
export const httpClient = createAxiosInstance()

/**
 * 导出创建实例的方法，用于特殊需求
 */
export { createAxiosInstance }

/**
 * 导出 axios 相关类型
 */
export type { AxiosInstance, AxiosRequestConfig, AxiosResponse }
