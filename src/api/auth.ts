import axios, { AxiosResponse } from 'axios'

// 认证相关接口类型定义
export interface CaptchaResponse {
  captcha_id: string
  captcha_base64: string
}

export interface LoginRequest {
  username: string
  password: string
  captcha_id: string
  captcha_code: string
}

export interface LoginResponse {
  access_token: string
  refresh_token: string
  message: string
}

export interface RegisterRequest {
  username: string
  password: string
  captcha_id: string
  captcha_code: string
}

export interface RegisterResponse {
  message: string
}

export interface RefreshTokenRequest {
  refresh_token: string
}

export interface RefreshTokenResponse {
  access_token: string
  message: string
}

export interface LogoutResponse {
  message: string
}

/**
 * 获取验证码
 * 生成算术验证码并返回验证码ID与Base64图片
 */
import { HttpResponse } from './interceptor';

export function getCaptcha(): Promise<AxiosResponse<HttpResponse<CaptchaResponse>>> {
    return axios.get<HttpResponse<CaptchaResponse>>('/api/auth/captcha')
}

/**
 * 用户登录
 * 用户登录接口，需要验证码验证，返回访问令牌和刷新令牌
 */
export function login(data: LoginRequest) {
  return axios.post<LoginResponse>('/api/auth/login', data)
}

/**
 * 用户注册
 * 用户注册接口，需要验证码验证
 */
export function register(data: RegisterRequest) {
  return axios.post<RegisterResponse>('/api/auth/register', data)
}

/**
 * 用户登出
 * 用户登出接口，注销当前用户的访问令牌
 */
export function logout() {
  return axios.post<LogoutResponse>('/api/auth/logout')
}

/**
 * 刷新访问令牌
 * 使用刷新令牌获取新的访问令牌
 */
export function refreshToken(data: RefreshTokenRequest) {
  return axios.post<RefreshTokenResponse>('/api/auth/refresh', data)
}
