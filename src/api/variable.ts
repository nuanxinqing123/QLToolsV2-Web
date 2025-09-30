import axios from 'axios'

// 环境变量管理相关接口类型定义
export interface EnvInfo {
  id: number // 环境变量ID
  name: string // 变量名称
  mode: number // 模式：1-新建，2-合并，3-更新
  quantity: number // 负载数量
  cdk_limit: number // 单次消耗卡密额度
  enable_key: boolean // 是否启用KEY
  is_enable: boolean // 是否启用
  is_auto_env_enable: boolean // 是否自动启用提交的变量
  is_prompt: boolean // 是否提示
  prompt_content: string // 提示内容
  prompt_level: string // 提示等级
  regex: string // 匹配正则
  regex_update: string // 匹配正则[更新]
  remarks: string // 备注
  created_at: string // 创建时间
  updated_at: string // 更新时间
}

export interface EnvListParams {
  page?: number // 页码
  page_size?: number // 每页数量
  name?: string // 变量名称（模糊搜索）
  is_enable?: boolean // 是否启用
  mode?: number // 模式筛选
}

export interface EnvListResponse {
  list: EnvInfo[] // 环境变量列表
  total: number // 总数
}

export interface AddEnvRequest {
  name: string // 变量名称
  mode: number // 模式
  quantity: number // 负载数量
  cdk_limit: number // 单次消耗卡密额度
  enable_key?: boolean // 是否启用KEY
  is_auto_env_enable?: boolean // 是否自动启用提交的变量
  is_prompt?: boolean // 是否提示
  prompt_content?: string // 提示内容
  prompt_level?: string // 提示等级
  regex?: string // 匹配正则
  regex_update?: string // 匹配正则[更新]
  remarks?: string // 备注
}

export interface AddEnvResponse {
  id: number // 环境变量ID
  message: string // 消息
}

export interface UpdateEnvRequest {
  id: number // 环境变量ID
  name: string // 变量名称
  mode: number // 模式
  quantity: number // 负载数量
  cdk_limit: number // 单次消耗卡密额度
  enable_key?: boolean // 是否启用KEY
  is_enable?: boolean // 是否启用
  is_auto_env_enable?: boolean // 是否自动启用提交的变量
  is_prompt?: boolean // 是否提示
  prompt_content?: string // 提示内容
  prompt_level?: string // 提示等级
  regex?: string // 匹配正则
  regex_update?: string // 匹配正则[更新]
  remarks?: string // 备注
}

export interface UpdateEnvResponse {
  message: string // 消息
}

export interface ToggleEnvStatusRequest {
  id: number // 环境变量ID
  is_enable: boolean // 是否启用
}

export interface ToggleEnvStatusResponse {
  message: string // 消息
}

export interface DeleteEnvResponse {
  code: number // 状态码
}

export interface UpdateEnvPanelsRequest {
  env_id: number // 环境变量ID
  panel_ids: number[] // 面板ID列表（空数组表示解绑所有面板）
}

export interface UpdateEnvPanelsResponse {
  message: string // 消息
}

export interface GetEnvPanelsResponse {
  env_id: number // 环境变量ID
  panel_ids: number[] // 关联的面板ID列表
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
