import axios from 'axios'

// 插件管理相关接口类型定义
export interface PluginInfo {
  id: number
  name: string
  description: string
  author: string
  version: string
  script_content: string
  trigger_event: string
  priority: number
  execution_timeout: number
  is_enable: boolean
  created_at: string
  updated_at: string
}

export interface PluginListParams {
  page?: number
  page_size?: number
  name?: string
  trigger_event?: string
  is_enable?: boolean
}

export interface PluginListResponse {
  list: PluginInfo[]
  total: number
}

export interface CreatePluginRequest {
  name: string
  description?: string
  author?: string
  version: string
  script_content: string
  trigger_event: string
  priority?: number
  execution_timeout?: number
}

export interface CreatePluginResponse {
  id: number
  message: string
}

export interface UpdatePluginRequest {
  id: number
  name: string
  description?: string
  author?: string
  version: string
  script_content: string
  trigger_event: string
  priority?: number
  execution_timeout?: number
  is_enable?: boolean
}

export interface UpdatePluginResponse {
  message: string
}

export interface TogglePluginStatusRequest {
  id: number
  is_enable: boolean
}

export interface TogglePluginStatusResponse {
  message: string
}

export interface DeletePluginResponse {
  message: string
}

export interface TestPluginRequest {
  script_content: string
  test_env_value?: string
}

export interface TestPluginResponse {
  success: boolean
  output_data: string
  error_message: string
  execution_time: number
}

export interface BindPluginToEnvRequest {
  plugin_id: number
  env_id: number
  config?: string
  execution_order?: number
}

export interface BindPluginToEnvResponse {
  message: string
}

export interface UnbindPluginFromEnvRequest {
  plugin_id: number
  env_id: number
}

export interface UnbindPluginFromEnvResponse {
  message: string
}

export interface PluginEnvRelationInfo {
  env_id: number
  env_name: string
  config: string
  execution_order: number
  is_enable: boolean
  created_at: string
}

export interface GetPluginEnvsResponse {
  plugin_id: number
  envs: PluginEnvRelationInfo[]
}

export interface EnvPluginRelationInfo {
  plugin_id: number
  plugin_name: string
  description: string
  trigger_event: string
  config: string
  execution_order: number
  is_enable: boolean
  created_at: string
}

export interface GetEnvPluginsResponse {
  env_id: number
  plugins: EnvPluginRelationInfo[]
}

export interface PluginExecutionLogInfo {
  id: number
  plugin_id: number
  plugin_name: string
  env_id: number
  env_name: string
  execution_status: string
  input_data: string
  output_data: string
  error_message: string
  execution_time: number
  created_at: string
}

export interface PluginExecutionLogsParams {
  page?: number
  page_size?: number
  plugin_id?: number
  env_id?: number
  execution_status?: string
  start_time?: string
  end_time?: string
}

export interface GetPluginExecutionLogsResponse {
  list: PluginExecutionLogInfo[]
  total: number
}

/**
 * 获取插件列表
 * 分页获取插件列表，支持按名称搜索、触发事件和状态筛选
 */
export function getPluginList(params: PluginListParams) {
  return axios.get<PluginListResponse>('/api/plugin/list', { params })
}

/**
 * 获取插件信息
 * 根据插件ID获取插件详细信息
 */
export function getPluginInfo(id: number) {
  return axios.get<PluginInfo>(`/api/plugin/${id}`)
}

/**
 * 创建插件
 * 创建新的插件，需要提供插件名称、脚本内容等信息
 */
export function createPlugin(data: CreatePluginRequest) {
  return axios.post<CreatePluginResponse>('/api/plugin/create', data)
}

/**
 * 更新插件
 * 更新插件配置信息
 */
export function updatePlugin(data: UpdatePluginRequest) {
  return axios.put<UpdatePluginResponse>('/api/plugin/update', data)
}

/**
 * 切换插件状态
 * 启用或禁用插件
 */
export function togglePluginStatus(data: TogglePluginStatusRequest) {
  return axios.post<TogglePluginStatusResponse>('/api/plugin/toggle-status', data)
}

/**
 * 删除插件
 * 根据插件ID删除插件（软删除）
 */
export function deletePlugin(id: number) {
  return axios.delete<DeletePluginResponse>(`/api/plugin/${id}`)
}

/**
 * 测试插件
 * 测试插件脚本执行，验证脚本语法和逻辑
 */
export function testPlugin(data: TestPluginRequest) {
  return axios.post<TestPluginResponse>('/api/plugin/test', data)
}

/**
 * 绑定插件到环境变量
 * 将插件绑定到指定环境变量，可以配置插件参数和执行顺序
 */
export function bindPluginToEnv(data: BindPluginToEnvRequest) {
  return axios.post<BindPluginToEnvResponse>('/api/plugin/bind-env', data)
}

/**
 * 解绑插件与环境变量
 * 解除插件与环境变量的绑定关系
 */
export function unbindPluginFromEnv(data: UnbindPluginFromEnvRequest) {
  return axios.post<UnbindPluginFromEnvResponse>('/api/plugin/unbind-env', data)
}

/**
 * 获取插件关联环境变量
 * 获取指定插件关联的所有环境变量信息
 */
export function getPluginEnvs(pluginId: number) {
  return axios.get<GetPluginEnvsResponse>(`/api/plugin/envs/${pluginId}`)
}

/**
 * 获取环境变量关联插件
 * 获取指定环境变量关联的所有插件信息
 */
export function getEnvPlugins(envId: number) {
  return axios.get<GetEnvPluginsResponse>(`/api/env/plugins/${envId}`)
}

/**
 * 获取插件执行日志
 * 分页获取插件执行日志，支持多条件筛选
 */
export function getPluginExecutionLogs(params: PluginExecutionLogsParams) {
  return axios.get<GetPluginExecutionLogsResponse>('/api/plugin/execution-logs', { params })
}
