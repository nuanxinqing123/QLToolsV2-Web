import { httpClient } from '../config'
import type { ApiResponse } from '../types/common'
import type {
  CaptchaResponse,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  RefreshTokenRequest,
  RefreshTokenResponse,
  LogoutResponse,
} from '../types/auth'

/**
 * 认证管理 API 服务
 */
export class AuthService {
  /**
   * 获取验证码
   * @returns 验证码信息
   */
  static async getCaptcha(): Promise<ApiResponse<CaptchaResponse>> {
    const response = await httpClient.get<ApiResponse<CaptchaResponse>>('/auth/captcha')
    return response.data
  }

  /**
   * 用户登录
   * @param data 登录请求参数
   * @returns 登录响应数据
   */
  static async login(data: LoginRequest): Promise<ApiResponse<LoginResponse>> {
    const response = await httpClient.post<ApiResponse<LoginResponse>>('/auth/login', data)
    return response.data
  }

  /**
   * 用户注册
   * @param data 注册请求参数
   * @returns 注册响应数据
   */
  static async register(data: RegisterRequest): Promise<ApiResponse<RegisterResponse>> {
    const response = await httpClient.post<ApiResponse<RegisterResponse>>('/auth/register', data)
    return response.data
  }

  /**
   * 刷新访问令牌
   * @param data 刷新令牌请求参数
   * @returns 刷新令牌响应数据
   */
  static async refreshToken(data: RefreshTokenRequest): Promise<ApiResponse<RefreshTokenResponse>> {
    const response = await httpClient.post<ApiResponse<RefreshTokenResponse>>('/auth/refresh', data)
    return response.data
  }

  /**
   * 用户登出
   * @returns 登出响应数据
   */
  static async logout(): Promise<ApiResponse<LogoutResponse>> {
    const response = await httpClient.post<ApiResponse<LogoutResponse>>('/auth/logout')
    return response.data
  }
}

/**
 * 导出认证相关的便捷方法
 */
export const authApi = {
  /**
   * 获取验证码
   */
  getCaptcha: () => AuthService.getCaptcha(),

  /**
   * 用户登录
   */
  login: (data: LoginRequest) => AuthService.login(data),

  /**
   * 用户注册
   */
  register: (data: RegisterRequest) => AuthService.register(data),

  /**
   * 刷新令牌
   */
  refreshToken: (data: RefreshTokenRequest) => AuthService.refreshToken(data),

  /**
   * 用户登出
   */
  logout: () => AuthService.logout(),
}
