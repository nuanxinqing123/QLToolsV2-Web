import { TimestampFields, EnableStatusField, PaginationResponse, CreateResponse, UpdateResponse, DeleteResponse, ToggleStatusParams, ToggleStatusResponse } from './common'

/**
 * 面板数据模型
 */
export interface Panel extends TimestampFields, EnableStatusField {
  /** 面板 ID */
  id: number
  /** 面板名称 */
  name: string
  /** 连接地址 */
  url: string
  /** Client_ID */
  client_id: string
  /** Client_Secret（敏感信息，可考虑脱敏） */
  client_secret: string
  /** Token */
  token: string
  /** Params */
  params: number
}

/**
 * 添加面板请求参数
 */
export interface AddPanelRequest {
  /** 面板名称 */
  name: string
  /** 连接地址 */
  url: string
  /** Client_ID */
  client_id: string
  /** Client_Secret */
  client_secret: string
}

/**
 * 更新面板请求参数
 */
export interface UpdatePanelRequest {
  /** 面板 ID */
  id: number
  /** 面板名称 */
  name: string
  /** 连接地址 */
  url: string
  /** Client_ID */
  client_id: string
  /** Client_Secret */
  client_secret: string
  /** 是否启用（可选） */
  is_enable?: boolean
}

/**
 * 面板列表查询参数
 */
export interface PanelListParams {
  /** 页码 */
  page?: number
  /** 每页数量 */
  page_size?: number
  /** 面板名称（模糊搜索） */
  name?: string
  /** 是否启用 */
  is_enable?: boolean
}

/**
 * 面板列表响应数据
 */
export interface PanelListResponse extends PaginationResponse<Panel> {}

/**
 * 测试面板连接请求参数
 */
export interface TestPanelConnectionRequest {
  /** 连接地址 */
  url: string
  /** Client_ID */
  client_id: string
  /** Client_Secret */
  client_secret: string
}

/**
 * 测试面板连接响应数据
 */
export interface TestPanelConnectionResponse {
  /** 连接是否成功 */
  success: boolean
  /** 响应消息 */
  message: string
  /** Token（连接成功时返回） */
  token?: string
  /** Token 过期时间（连接成功时返回） */
  expiration?: number
  /** API 响应消息（连接失败时的详细信息） */
  response_msg?: string
}

/**
 * 刷新面板 Token 请求参数
 */
export interface RefreshPanelTokenRequest {
  /** 面板 ID */
  id: number
}

/**
 * 刷新面板 Token 响应数据
 */
export interface RefreshPanelTokenResponse {
  /** 响应消息 */
  message: string
  /** 新 Token */
  token: string
}

/**
 * 面板相关响应类型别名
 */
export type AddPanelResponse = CreateResponse
export type UpdatePanelResponse = UpdateResponse
export type DeletePanelResponse = DeleteResponse
export type TogglePanelStatusRequest = ToggleStatusParams
export type TogglePanelStatusResponse = ToggleStatusResponse
