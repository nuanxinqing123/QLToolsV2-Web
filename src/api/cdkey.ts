import axios from 'axios'

// CDK管理相关接口类型定义
// CDK信息结构（与API返回的数据结构一致）
export interface CDKInfo {
  id: number              // CDK ID
  key: string            // CDK密钥
  count: number          // 可用次数
  is_enable: boolean     // 是否启用
  created_at: string     // 创建时间
  updated_at: string     // 更新时间
}

// CDK列表查询参数
export interface CDKListParams {
  page?: number          // 页码
  page_size?: number     // 每页数量
  key?: string          // CDK密钥（模糊搜索）
  is_enable?: boolean   // 是否启用
}

// CDK列表响应
export interface CDKListResponse {
  list: CDKInfo[]       // CDK列表
  total: number         // 总数
}

export interface AddCDKRequest {
  key: string
  count: number
}

export interface AddCDKResponse {
  id: number
  message: string
}

export interface AddCDKBatchRequest {
  count: number
  use_count: number
}

export interface AddCDKBatchResponse {
  count: number
  keys: string[]
  message: string
}

export interface UpdateCDKRequest {
  id: number
  key: string
  count: number
  is_enable?: boolean
}

export interface UpdateCDKResponse {
  message: string
}

export interface ToggleCDKStatusRequest {
  id: number
  is_enable: boolean
}

export interface ToggleCDKStatusResponse {
  message: string
}

export interface DeleteCDKResponse {
  message: string
}

/**
 * 获取CDK列表
 * 分页获取CDK列表，支持按密钥搜索和状态筛选
 */
export function getCDKList(params: CDKListParams) {
  return axios.get<CDKListResponse>('/api/cdk/list', { params })
}

/**
 * 添加CDK
 * 添加新的CDK卡密，需要提供密钥和可用次数
 */
export function addCDK(data: AddCDKRequest) {
  return axios.post<AddCDKResponse>('/api/cdk/create', data)
}

/**
 * 批量添加CDK
 * 批量生成CDK卡密
 */
export function addCDKBatch(data: AddCDKBatchRequest) {
  return axios.post<AddCDKBatchResponse>('/api/cdk/create/batch', data)
}

/**
 * 更新CDK
 * 更新CDK卡密信息
 */
export function updateCDK(data: UpdateCDKRequest) {
  return axios.put<UpdateCDKResponse>('/api/cdk/update', data)
}

/**
 * 切换CDK状态
 * 启用或禁用CDK
 */
export function toggleCDKStatus(data: ToggleCDKStatusRequest) {
  return axios.post<ToggleCDKStatusResponse>('/api/cdk/toggle-status', data)
}

/**
 * 删除CDK
 * 根据CDK ID删除CDK（软删除）
 */
export function deleteCDK(id: number) {
  return axios.delete<DeleteCDKResponse>(`/api/cdk/${id}`)
}
