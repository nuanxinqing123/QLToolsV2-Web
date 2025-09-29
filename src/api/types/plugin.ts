import { TimestampFields, EnableStatusField, PaginationResponse, CreateResponse, UpdateResponse, DeleteResponse, ToggleStatusParams, ToggleStatusResponse } from './common'

/**
 * 插件数据模型
 */
export interface Plugin extends TimestampFields, EnableStatusField {
  /** 插件 ID */
  id: number
  /** 插件名称 */
  name: string
  /** 插件描述 */
  description: string
  /** 插件版本 */
  version: string
  /** 插件作者 */
  author: string
  /** JavaScript 脚本内容 */
  script_content: string
  /** 触发事件 */
  trigger_event: string
  /** 执行优先级 */
  priority: number
  /** 执行超时时间(毫秒) */
  execution_timeout: number
}

/**
 * 创建插件请求参数
 */
export interface CreatePluginRequest {
  /** 插件名称 */
  name: string
  /** 插件描述 */
  description?: string
  /** 插件版本 */
  version: string
  /** 插件作者 */
  author?: string
  /** JavaScript 脚本内容 */
  script_content: string
  /** 触发事件 */
  trigger_event: string
  /** 执行优先级 */
  priority?: number
  /** 执行超时时间(毫秒) */
  execution_timeout?: number
}

/**
 * 更新插件请求参数
 */
export interface UpdatePluginRequest {
  /** 插件 ID */
  id: number
  /** 插件名称 */
  name: string
  /** 插件描述 */
  description?: string
  /** 插件版本 */
  version: string
  /** 插件作者 */
  author?: string
  /** JavaScript 脚本内容 */
  script_content: string
  /** 触发事件 */
  trigger_event: string
  /** 执行优先级 */
  priority?: number
  /** 执行超时时间(毫秒) */
  execution_timeout?: number
  /** 是否启用（可选） */
  is_enable?: boolean
}

/**
 * 插件列表查询参数
 */
export interface PluginListParams {
  /** 页码 */
  page?: number
  /** 每页数量 */
  page_size?: number
  /** 插件名称（模糊搜索） */
  name?: string
  /** 触发事件 */
  trigger_event?: string
  /** 是否启用 */
  is_enable?: boolean
}

/**
 * 插件列表响应数据
 */
export interface PluginListResponse extends PaginationResponse<Plugin> {}

/**
 * 测试插件请求参数
 */
export interface TestPluginRequest {
  /** JavaScript 脚本内容 */
  script_content: string
  /** 测试环境变量值 */
  test_env_value?: string
}

/**
 * 测试插件响应数据
 */
export interface TestPluginResponse {
  /** 执行是否成功 */
  success: boolean
  /** 输出数据 */
  output_data?: string
  /** 错误信息 */
  error_message?: string
  /** 执行耗时(毫秒) */
  execution_time: number
}

/**
 * 绑定插件到环境变量请求参数
 */
export interface BindPluginToEnvRequest {
  /** 插件 ID */
  plugin_id: number
  /** 环境变量 ID */
  env_id: number
  /** 插件配置参数 */
  config?: string
  /** 执行顺序 */
  execution_order?: number
}

/**
 * 绑定插件到环境变量响应数据
 */
export interface BindPluginToEnvResponse {
  /** 响应消息 */
  message: string
}

/**
 * 解绑插件与环境变量请求参数
 */
export interface UnbindPluginFromEnvRequest {
  /** 插件 ID */
  plugin_id: number
  /** 环境变量 ID */
  env_id: number
}

/**
 * 解绑插件与环境变量响应数据
 */
export interface UnbindPluginFromEnvResponse {
  /** 响应消息 */
  message: string
}

/**
 * 插件环境变量关联信息
 */
export interface PluginEnvRelationInfo extends EnableStatusField {
  /** 环境变量 ID */
  env_id: number
  /** 环境变量名称 */
  env_name: string
  /** 插件配置参数 */
  config: string
  /** 执行顺序 */
  execution_order: number
  /** 创建时间 */
  created_at: string
}

/**
 * 获取插件关联环境变量响应数据
 */
export interface PluginEnvsResponse {
  /** 插件 ID */
  plugin_id: number
  /** 关联环境变量列表 */
  envs: PluginEnvRelationInfo[]
}

/**
 * 插件执行日志信息
 */
export interface PluginExecutionLogInfo {
  /** 日志 ID */
  id: number
  /** 插件 ID */
  plugin_id: number
  /** 插件名称 */
  plugin_name: string
  /** 环境变量 ID */
  env_id: number
  /** 环境变量名称 */
  env_name: string
  /** 执行状态 */
  execution_status: string
  /** 输入数据 */
  input_data: string
  /** 输出数据 */
  output_data: string
  /** 错误信息 */
  error_message: string
  /** 执行耗时(毫秒) */
  execution_time: number
  /** 创建时间 */
  created_at: string
}

/**
 * 插件执行日志查询参数
 */
export interface PluginExecutionLogsParams {
  /** 页码 */
  page?: number
  /** 每页数量 */
  page_size?: number
  /** 插件 ID */
  plugin_id?: number
  /** 环境变量 ID */
  env_id?: number
  /** 执行状态 */
  execution_status?: string
  /** 开始时间 */
  start_time?: string
  /** 结束时间 */
  end_time?: string
}

/**
 * 插件执行日志响应数据
 */
export interface PluginExecutionLogsResponse extends PaginationResponse<PluginExecutionLogInfo> {}

/**
 * 插件相关响应类型别名
 */
export type CreatePluginResponse = CreateResponse
export type UpdatePluginResponse = UpdateResponse
export type DeletePluginResponse = DeleteResponse
export type TogglePluginStatusRequest = ToggleStatusParams
export type TogglePluginStatusResponse = ToggleStatusResponse
