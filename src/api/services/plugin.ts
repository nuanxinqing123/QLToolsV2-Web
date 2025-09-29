import { httpClient } from '../config'
import type { ApiResponse } from '../types/common'
import type {
  Plugin,
  CreatePluginRequest,
  CreatePluginResponse,
  UpdatePluginRequest,
  UpdatePluginResponse,
  DeletePluginResponse,
  PluginListParams,
  PluginListResponse,
  TogglePluginStatusRequest,
  TogglePluginStatusResponse,
  TestPluginRequest,
  TestPluginResponse,
  BindPluginToEnvRequest,
  BindPluginToEnvResponse,
  UnbindPluginFromEnvRequest,
  UnbindPluginFromEnvResponse,
  PluginEnvsResponse,
  PluginExecutionLogsParams,
  PluginExecutionLogsResponse,
} from '../types/plugin'

/**
 * 插件管理 API 服务
 */
export class PluginService {
  /**
   * 创建插件
   * @param data 创建插件请求参数
   * @returns 创建插件响应数据
   */
  static async createPlugin(data: CreatePluginRequest): Promise<ApiResponse<CreatePluginResponse>> {
    const response = await httpClient.post<ApiResponse<CreatePluginResponse>>('/plugin/create', data)
    return response.data
  }

  /**
   * 获取插件列表
   * @param params 查询参数
   * @returns 插件列表响应数据
   */
  static async getPluginList(params?: PluginListParams): Promise<ApiResponse<PluginListResponse>> {
    const response = await httpClient.get<ApiResponse<PluginListResponse>>('/plugin/list', { params })
    return response.data
  }

  /**
   * 获取插件信息
   * @param id 插件 ID
   * @returns 插件信息
   */
  static async getPlugin(id: number): Promise<ApiResponse<Plugin>> {
    const response = await httpClient.get<ApiResponse<Plugin>>(`/plugin/${id}`)
    return response.data
  }

  /**
   * 更新插件
   * @param data 更新插件请求参数
   * @returns 更新插件响应数据
   */
  static async updatePlugin(data: UpdatePluginRequest): Promise<ApiResponse<UpdatePluginResponse>> {
    const response = await httpClient.put<ApiResponse<UpdatePluginResponse>>('/plugin/update', data)
    return response.data
  }

  /**
   * 切换插件状态
   * @param data 切换状态请求参数
   * @returns 切换状态响应数据
   */
  static async togglePluginStatus(data: TogglePluginStatusRequest): Promise<ApiResponse<TogglePluginStatusResponse>> {
    const response = await httpClient.post<ApiResponse<TogglePluginStatusResponse>>('/plugin/toggle-status', data)
    return response.data
  }

  /**
   * 删除插件
   * @param id 插件 ID
   * @returns 删除插件响应数据
   */
  static async deletePlugin(id: number): Promise<ApiResponse<DeletePluginResponse>> {
    const response = await httpClient.delete<ApiResponse<DeletePluginResponse>>(`/plugin/${id}`)
    return response.data
  }

  /**
   * 测试插件
   * @param data 测试插件请求参数
   * @returns 测试插件响应数据
   */
  static async testPlugin(data: TestPluginRequest): Promise<ApiResponse<TestPluginResponse>> {
    const response = await httpClient.post<ApiResponse<TestPluginResponse>>('/plugin/test', data)
    return response.data
  }

  /**
   * 绑定插件到环境变量
   * @param data 绑定插件请求参数
   * @returns 绑定插件响应数据
   */
  static async bindPluginToEnv(data: BindPluginToEnvRequest): Promise<ApiResponse<BindPluginToEnvResponse>> {
    const response = await httpClient.post<ApiResponse<BindPluginToEnvResponse>>('/plugin/bind-env', data)
    return response.data
  }

  /**
   * 解绑插件与环境变量
   * @param data 解绑插件请求参数
   * @returns 解绑插件响应数据
   */
  static async unbindPluginFromEnv(data: UnbindPluginFromEnvRequest): Promise<ApiResponse<UnbindPluginFromEnvResponse>> {
    const response = await httpClient.post<ApiResponse<UnbindPluginFromEnvResponse>>('/plugin/unbind-env', data)
    return response.data
  }

  /**
   * 获取插件关联环境变量
   * @param pluginId 插件 ID
   * @returns 插件关联环境变量响应数据
   */
  static async getPluginEnvs(pluginId: number): Promise<ApiResponse<PluginEnvsResponse>> {
    const response = await httpClient.get<ApiResponse<PluginEnvsResponse>>(`/plugin/envs/${pluginId}`)
    return response.data
  }

  /**
   * 获取插件执行日志
   * @param params 查询参数
   * @returns 插件执行日志响应数据
   */
  static async getPluginExecutionLogs(params?: PluginExecutionLogsParams): Promise<ApiResponse<PluginExecutionLogsResponse>> {
    const response = await httpClient.get<ApiResponse<PluginExecutionLogsResponse>>('/plugin/execution-logs', { params })
    return response.data
  }
}

/**
 * 导出插件相关的便捷方法
 */
export const pluginApi = {
  /**
   * 创建插件
   */
  create: (data: CreatePluginRequest) => PluginService.createPlugin(data),

  /**
   * 获取插件列表
   */
  getList: (params?: PluginListParams) => PluginService.getPluginList(params),

  /**
   * 获取插件信息
   */
  get: (id: number) => PluginService.getPlugin(id),

  /**
   * 更新插件
   */
  update: (data: UpdatePluginRequest) => PluginService.updatePlugin(data),

  /**
   * 切换插件状态
   */
  toggleStatus: (data: TogglePluginStatusRequest) => PluginService.togglePluginStatus(data),

  /**
   * 删除插件
   */
  delete: (id: number) => PluginService.deletePlugin(id),

  /**
   * 测试插件
   */
  test: (data: TestPluginRequest) => PluginService.testPlugin(data),

  /**
   * 绑定插件到环境变量
   */
  bindToEnv: (data: BindPluginToEnvRequest) => PluginService.bindPluginToEnv(data),

  /**
   * 解绑插件与环境变量
   */
  unbindFromEnv: (data: UnbindPluginFromEnvRequest) => PluginService.unbindPluginFromEnv(data),

  /**
   * 获取插件关联环境变量
   */
  getEnvs: (pluginId: number) => PluginService.getPluginEnvs(pluginId),

  /**
   * 获取插件执行日志
   */
  getExecutionLogs: (params?: PluginExecutionLogsParams) => PluginService.getPluginExecutionLogs(params),
}
