import { TimestampFields, EnableStatusField, PaginationResponse, CreateResponse, UpdateResponse, DeleteResponse, ToggleStatusParams, ToggleStatusResponse } from './common'

/**
 * 环境变量数据模型
 */
export interface Env extends TimestampFields, EnableStatusField {
  /** 环境变量 ID */
  id: number
  /** 变量名称 */
  name: string
  /** 模式 */
  mode: number
  /** 负载数量 */
  quantity: number
  /** 单次消耗卡密额度 */
  cdk_limit: number
  /** 是否启用 KEY */
  enable_key: boolean
  /** 是否自动启用提交的变量 */
  is_auto_env_enable: boolean
  /** 是否提示 */
  is_prompt: boolean
  /** 提示内容 */
  prompt_content: string
  /** 提示等级 */
  prompt_level: string
  /** 匹配正则 */
  regex: string
  /** 匹配正则[更新] */
  regex_update: string
  /** 备注 */
  remarks: string
}

/**
 * 添加环境变量请求参数
 */
export interface AddEnvRequest {
  /** 变量名称 */
  name: string
  /** 模式 */
  mode: number
  /** 负载数量 */
  quantity: number
  /** 单次消耗卡密额度 */
  cdk_limit: number
  /** 是否启用 KEY */
  enable_key?: boolean
  /** 是否自动启用提交的变量 */
  is_auto_env_enable?: boolean
  /** 是否提示 */
  is_prompt?: boolean
  /** 提示内容 */
  prompt_content?: string
  /** 提示等级 */
  prompt_level?: string
  /** 匹配正则 */
  regex?: string
  /** 匹配正则[更新] */
  regex_update?: string
  /** 备注 */
  remarks?: string
}

/**
 * 更新环境变量请求参数
 */
export interface UpdateEnvRequest {
  /** 环境变量 ID */
  id: number
  /** 变量名称 */
  name: string
  /** 模式 */
  mode: number
  /** 负载数量 */
  quantity: number
  /** 单次消耗卡密额度 */
  cdk_limit: number
  /** 是否启用 KEY */
  enable_key?: boolean
  /** 是否启用（可选） */
  is_enable?: boolean
  /** 是否自动启用提交的变量 */
  is_auto_env_enable?: boolean
  /** 是否提示 */
  is_prompt?: boolean
  /** 提示内容 */
  prompt_content?: string
  /** 提示等级 */
  prompt_level?: string
  /** 匹配正则 */
  regex?: string
  /** 匹配正则[更新] */
  regex_update?: string
  /** 备注 */
  remarks?: string
}

/**
 * 环境变量列表查询参数
 */
export interface EnvListParams {
  /** 页码 */
  page?: number
  /** 每页数量 */
  page_size?: number
  /** 变量名称（模糊搜索） */
  name?: string
  /** 是否启用 */
  is_enable?: boolean
  /** 模式筛选 */
  mode?: number
}

/**
 * 环境变量列表响应数据
 */
export interface EnvListResponse extends PaginationResponse<Env> {}

/**
 * 更新环境变量面板绑定关系请求参数
 */
export interface UpdateEnvPanelsRequest {
  /** 环境变量 ID */
  env_id: number
  /** 面板 ID 列表（空数组表示解绑所有面板） */
  panel_ids: number[]
}

/**
 * 更新环境变量面板绑定关系响应数据
 */
export interface UpdateEnvPanelsResponse {
  /** 响应消息 */
  message: string
}

/**
 * 获取环境变量关联面板响应数据
 */
export interface EnvPanelsResponse {
  /** 环境变量 ID */
  env_id: number
  /** 关联的面板 ID 列表 */
  panel_ids: number[]
}

/**
 * 删除环境变量响应数据
 */
export interface DeleteEnvResponse {
  /** 状态码 */
  code: number
}

/**
 * 环境变量相关响应类型别名
 */
export type AddEnvResponse = CreateResponse
export type UpdateEnvResponse = UpdateResponse
export type ToggleEnvStatusRequest = ToggleStatusParams
export type ToggleEnvStatusResponse = ToggleStatusResponse
