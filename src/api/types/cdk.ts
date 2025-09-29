import { TimestampFields, EnableStatusField, PaginationResponse, CreateResponse, UpdateResponse, DeleteResponse, ToggleStatusParams, ToggleStatusResponse } from './common'

/**
 * CDK 数据模型
 */
export interface CDK extends TimestampFields, EnableStatusField {
  /** CDK ID */
  id: number
  /** CDK 密钥 */
  key: string
  /** 可用次数 */
  count: number
}

/**
 * 添加 CDK 请求参数
 */
export interface AddCDKRequest {
  /** CDK 密钥 */
  key: string
  /** 可用次数 */
  count: number
}

/**
 * 批量添加 CDK 请求参数
 */
export interface AddCDKBatchRequest {
  /** 生成数量 */
  count: number
  /** 每个 CDK 的可用次数 */
  use_count: number
}

/**
 * 批量添加 CDK 响应数据
 */
export interface AddCDKBatchResponse {
  /** 成功生成数量 */
  count: number
  /** 生成的 CDK 列表 */
  keys: string[]
  /** 响应消息 */
  message: string
}

/**
 * 更新 CDK 请求参数
 */
export interface UpdateCDKRequest {
  /** CDK ID */
  id: number
  /** CDK 密钥 */
  key: string
  /** 可用次数 */
  count: number
  /** 是否启用（可选） */
  is_enable?: boolean
}

/**
 * CDK 列表查询参数
 */
export interface CDKListParams {
  /** 页码 */
  page?: number
  /** 每页数量 */
  page_size?: number
  /** CDK 密钥（模糊搜索） */
  key?: string
  /** 是否启用 */
  is_enable?: boolean
}

/**
 * CDK 列表响应数据
 */
export interface CDKListResponse extends PaginationResponse<CDK> {}

/**
 * CDK 相关响应类型别名
 */
export type AddCDKResponse = CreateResponse
export type UpdateCDKResponse = UpdateResponse
export type DeleteCDKResponse = DeleteResponse
export type ToggleCDKStatusRequest = ToggleStatusParams
export type ToggleCDKStatusResponse = ToggleStatusResponse
