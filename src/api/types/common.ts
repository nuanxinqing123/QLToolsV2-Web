/**
 * 通用响应状态码
 */
export enum ResCode {
  SUCCESS = 20000,
}

/**
 * 通用 API 响应结构
 */
export interface ApiResponse<T = any> {
  /** 响应状态码 */
  code: ResCode
  /** 响应数据 */
  data: T
  /** 响应消息 */
  msg: string
}

/**
 * 分页查询参数
 */
export interface PaginationParams {
  /** 页码，默认为 1 */
  page?: number
  /** 每页数量，默认为 10 */
  page_size?: number
}

/**
 * 分页响应数据
 */
export interface PaginationResponse<T> {
  /** 数据列表 */
  list: T[]
  /** 总数量 */
  total: number
}

/**
 * 通用的 ID 参数
 */
export interface IdParam {
  /** 资源 ID */
  id: number
}

/**
 * 通用的启用/禁用状态切换参数
 */
export interface ToggleStatusParams {
  /** 资源 ID */
  id: number
  /** 是否启用 */
  is_enable: boolean
}

/**
 * 通用的启用/禁用状态切换响应
 */
export interface ToggleStatusResponse {
  /** 操作结果消息 */
  message: string
}

/**
 * 通用的删除响应
 */
export interface DeleteResponse {
  /** 操作结果消息 */
  message: string
}

/**
 * 通用的创建响应
 */
export interface CreateResponse {
  /** 创建的资源 ID */
  id: number
  /** 操作结果消息 */
  message: string
}

/**
 * 通用的更新响应
 */
export interface UpdateResponse {
  /** 操作结果消息 */
  message: string
}

/**
 * 时间戳字段
 */
export interface TimestampFields {
  /** 创建时间 */
  created_at: string
  /** 更新时间 */
  updated_at: string
}

/**
 * 启用状态字段
 */
export interface EnableStatusField {
  /** 是否启用 */
  is_enable: boolean
}
