import axios from 'axios'
import { UserState } from '@/store/modules/user/types'
// 导入新的认证API
import { 
  login as authLogin, 
  register as authRegister, 
  logout as authLogout,
  getCaptcha,
  refreshToken,
  type LoginRequest,
  type RegisterRequest,
  type LoginResponse,
  type RegisterResponse,
  type CaptchaResponse
} from './auth'

// 兼容旧版本的接口类型
export interface LoginData {
  userName: string
  password: string
  captcha_id?: string
  captcha_code?: string
}

export interface PhoneLoginData {
  phone: string
  authCode: string
}

export interface LoginRes {
  tokenValue: string
  access_token?: string
  refresh_token?: string
}

export interface RegisterData {
  nickName: string
  password: string
  email: string
  authCode: string
  agreeProtocol: boolean
  captcha_id?: string
  captcha_code?: string
}

export interface ResetPasswordData {
  email: string
  authCode: string
  newPassword: string
}

/**
 * 用户登录 - 兼容旧版本接口
 * 将旧版本的登录数据转换为新版本格式
 */
export function login(data: LoginData): Promise<LoginRes> {
  const loginRequest: LoginRequest = {
    username: data.userName,
    password: data.password,
    captcha_id: data.captcha_id || '',
    captcha_code: data.captcha_code || ''
  }
  
  return authLogin(loginRequest).then((response: any) => {
    const loginResponse: LoginResponse = response.data.data
    return {
      tokenValue: loginResponse.access_token,
      access_token: loginResponse.access_token,
      refresh_token: loginResponse.refresh_token
    }
  })
}

/**
 * 用户注册 - 兼容旧版本接口
 * 将旧版本的注册数据转换为新版本格式
 */
export function register(data: RegisterData): Promise<string> {
  const registerRequest: RegisterRequest = {
    username: data.nickName,
    password: data.password,
    captcha_id: data.captcha_id || '',
    captcha_code: data.captcha_code || ''
  }
  
  return authRegister(registerRequest).then((response: any) => {
    const registerResponse: RegisterResponse = response.data.data
    return registerResponse.message
  })
}

/**
 * 用户登出
 */
export function logout() {
  return authLogout()
}

/**
 * 获取验证码
 */
import { AxiosResponse } from 'axios';
import { HttpResponse } from './interceptor';

export function getCaptchaImage(): Promise<AxiosResponse<HttpResponse<CaptchaResponse>>> {
  return getCaptcha()
}

/**
 * 手机登录 - 保持旧版本接口（如果需要）
 */
export function phoneLogin(data: PhoneLoginData) {
  return axios.post<LoginRes>('/api/admin/login/phone', data)
}

/**
 * 获取用户信息 - 保持旧版本接口（如果需要）
 */
export function getUserInfo() {
  return axios.get<UserState>('/api/admin/info')
}

/**
 * 重置密码 - 保持旧版本接口（如果需要）
 */
export function resetPassword(data: ResetPasswordData) {
  return axios.post<string>('/api/admin/password/reset', data)
}

/**
 * 刷新访问令牌
 */
export function refreshAccessToken(refreshTokenValue: string) {
  return refreshToken({ refresh_token: refreshTokenValue })
}

// 保持旧版本的上传地址
export const uploadUserAvatarUrl = `/api/admin/upload/avatar`
