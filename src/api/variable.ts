import axios from 'axios'

// 环境变量管理相关接口类型定义
export interface EnvInfo {
  id: number
  name: string
  mode: number
  quantity: number
  cdk_limit: number
  enable_key: boolean
  is_enable: boolean
  is_auto_env_enable: boolean
  is_prompt: boolean
  prompt_content: string
  prompt_level: string
  regex: string
  regex_update: string
  remarks: string
  created_at: string
  updated_at: string
}

export interface EnvListParams {
  page?: number
  page_size?: number
  name?: string
  is_enable?: boolean
  mode?: number
}

export interface EnvListResponse {
  list: EnvInfo[]
  total: number
}

export interface AddEnvRequest {
  name: string
  mode: number
  quantity: number
  cdk_limit: number
  enable_key?: boolean
  is_auto_env_enable?: boolean
  is_prompt?: boolean
  prompt_content?: string
  prompt_level?: string
  regex?: string
  regex_update?: string
  remarks?: string
}

export interface AddEnvResponse {
  id: number
  message: string
}

export interface UpdateEnvRequest {
  id: number
  name: string
  mode: number
  quantity: number
  cdk_limit: number
  enable_key?: boolean
  is_enable?: boolean
  is_auto_env_enable?: boolean
  is_prompt?: boolean
  prompt_content?: string
  prompt_level?: string
  regex?: string
  regex_update?: string
  remarks?: string
}

export interface UpdateEnvResponse {
  message: string
}

export interface ToggleEnvStatusRequest {
  id: number
  is_enable: boolean
}

export interface ToggleEnvStatusResponse {
  message: string
}

export interface DeleteEnvResponse {
  code: number
}

export interface UpdateEnvPanelsRequest {
  env_id: number
  panel_ids: number[]
}

export interface UpdateEnvPanelsResponse {
  message: string
}

export interface GetEnvPanelsResponse {
  env_id: number
  panel_ids: number[]
}

/**
 * 获取环境变量列表
 * 分页获取环境变量列表，支持按名称搜索和状态筛选
 */
export function getEnvList(params: EnvListParams) {
  return axios.get<EnvListResponse>('/api/env/list', { params })
}

/**
 * 获取环境变量信息
 * 根据环境变量ID获取详细信息
 */
export function getEnvInfo(id: number) {
  return axios.get<EnvInfo>(`/api/env/${id}`)
}

/**
 * 添加环境变量
 * 添加新的环境变量配置
 */
export function addEnv(data: AddEnvRequest) {
  return axios.post<AddEnvResponse>('/api/env/create', data)
}

/**
 * 更新环境变量
 * 更新环境变量配置信息
 */
export function updateEnv(data: UpdateEnvRequest) {
  return axios.put<UpdateEnvResponse>('/api/env/update', data)
}

/**
 * 切换环境变量状态
 * 启用或禁用环境变量
 */
export function toggleEnvStatus(data: ToggleEnvStatusRequest) {
  return axios.post<ToggleEnvStatusResponse>('/api/env/toggle-status', data)
}

/**
 * 删除环境变量
 * 根据环境变量ID删除环境变量（软删除）
 */
export function deleteEnv(id: number) {
  return axios.delete<DeleteEnvResponse>(`/api/env/${id}`)
}

/**
 * 更新环境变量面板绑定关系
 * 更新环境变量与面板的绑定关系，传入面板ID列表，系统会自动处理绑定和解绑
 */
export function updateEnvPanels(data: UpdateEnvPanelsRequest) {
  return axios.post<UpdateEnvPanelsResponse>('/api/env/panels', data)
}

/**
 * 获取环境变量关联的面板
 * 获取指定环境变量关联的所有面板ID
 */
export function getEnvPanels(envId: number) {
  return axios.get<GetEnvPanelsResponse>(`/api/env/panels/${envId}`)
}

// 兼容旧版本的函数名
export const queryVariableList = getEnvList
export const addVariable = addEnv
export const editVariable = updateEnv
export const deleteVariable = deleteEnv
export const bindPanel = updateEnvPanels