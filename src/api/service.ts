import axios from 'axios'

// 公开接口相关类型定义
export interface OnlineServiceInfo {
  id: number
  name: string
  available_slots: number
  quantity: number
  cdk_limit: number
  enable_key: boolean
  is_prompt: boolean
  prompt_content: string
  prompt_level: string
  remarks: string
}

export interface GetOnlineServicesResponse {
  list: OnlineServiceInfo[]
  total: number
}

export interface CheckCDKRequest {
  key: string
}

export interface CheckCDKResponse {
  valid: boolean
  remaining_uses: number
  message: string
}

export interface SubmitVariableRequest {
  env_id: number
  value: string
  key?: string
  remarks?: string
}

export interface SubmitVariableResponse {
  success: boolean
  message: string
  submitted_to: number
  remaining_cdk?: number
}

export interface CalculateAvailableSlotsResponse {
  env_id: number
  total_slots: number
  used_slots: number
  available_slots: number
}

/**
 * 获取在线服务
 * 获取所有启用的环境变量数据，再查询变量下面所有绑定并启用的面板数据
 */
export function getOnlineServices() {
  return axios.get<GetOnlineServicesResponse>('/api/open/services')
}

/**
 * 检查卡密
 * 检查卡密是否存在、是否禁用、使用次数是否足够
 */
export function checkCDK(data: CheckCDKRequest) {
  return axios.post<CheckCDKResponse>('/api/open/check-cdk', data)
}

/**
 * 提交变量
 * 提交环境变量，包含完整的验证流程：空内容检查、变量存在性检查、KEY验证、正则校验、位置计算、插件处理、数据提交
 */
export function submitVariable(data: SubmitVariableRequest) {
  return axios.post<SubmitVariableResponse>('/api/open/submit', data)
}

/**
 * 计算剩余位置
 * 根据变量配置的位置数，从绑定的面板中计算剩余可用位置数。如果位置数小于0，则固定返回0
 */
export function calculateAvailableSlots(envId: number) {
  return axios.get<CalculateAvailableSlotsResponse>(`/api/open/slots/${envId}`)
}

// 兼容旧版本的函数名
export const submitService = submitVariable
export const onlineService = getOnlineServices