import { httpClient } from '../config'
import type { ApiResponse } from '../types/common'
import type {
  Env,
  AddEnvRequest,
  AddEnvResponse,
  UpdateEnvRequest,
  UpdateEnvResponse,
  DeleteEnvResponse,
  EnvListParams,
  EnvListResponse,
  ToggleEnvStatusRequest,
  ToggleEnvStatusResponse,
  UpdateEnvPanelsRequest,
  UpdateEnvPanelsResponse,
  EnvPanelsResponse,
} from '../types/env'

/**
 * 环境变量管理 API 服务
 */
export class EnvService {
  /**
   * 添加环境变量
   * @param data 添加环境变量请求参数
   * @returns 添加环境变量响应数据
   */
  static async addEnv(data: AddEnvRequest): Promise<ApiResponse<AddEnvResponse>> {
    const response = await httpClient.post<ApiResponse<AddEnvResponse>>('/env/create', data)
    return response.data
  }

  /**
   * 获取环境变量列表
   * @param params 查询参数
   * @returns 环境变量列表响应数据
   */
  static async getEnvList(params?: EnvListParams): Promise<ApiResponse<EnvListResponse>> {
    const response = await httpClient.get<ApiResponse<EnvListResponse>>('/env/list', { params })
    return response.data
  }

  /**
   * 获取环境变量信息
   * @param id 环境变量 ID
   * @returns 环境变量信息
   */
  static async getEnv(id: number): Promise<ApiResponse<Env>> {
    const response = await httpClient.get<ApiResponse<Env>>(`/env/${id}`)
    return response.data
  }

  /**
   * 更新环境变量
   * @param data 更新环境变量请求参数
   * @returns 更新环境变量响应数据
   */
  static async updateEnv(data: UpdateEnvRequest): Promise<ApiResponse<UpdateEnvResponse>> {
    const response = await httpClient.put<ApiResponse<UpdateEnvResponse>>('/env/update', data)
    return response.data
  }

  /**
   * 切换环境变量状态
   * @param data 切换状态请求参数
   * @returns 切换状态响应数据
   */
  static async toggleEnvStatus(data: ToggleEnvStatusRequest): Promise<ApiResponse<ToggleEnvStatusResponse>> {
    const response = await httpClient.post<ApiResponse<ToggleEnvStatusResponse>>('/env/toggle-status', data)
    return response.data
  }

  /**
   * 删除环境变量
   * @param id 环境变量 ID
   * @returns 删除环境变量响应数据
   */
  static async deleteEnv(id: number): Promise<ApiResponse<DeleteEnvResponse>> {
    const response = await httpClient.delete<ApiResponse<DeleteEnvResponse>>(`/env/${id}`)
    return response.data
  }

  /**
   * 获取环境变量关联的面板
   * @param envId 环境变量 ID
   * @returns 环境变量关联面板响应数据
   */
  static async getEnvPanels(envId: number): Promise<ApiResponse<EnvPanelsResponse>> {
    const response = await httpClient.get<ApiResponse<EnvPanelsResponse>>(`/env/panels/${envId}`)
    return response.data
  }

  /**
   * 更新环境变量面板绑定关系
   * @param data 更新绑定关系请求参数
   * @returns 更新绑定关系响应数据
   */
  static async updateEnvPanels(data: UpdateEnvPanelsRequest): Promise<ApiResponse<UpdateEnvPanelsResponse>> {
    const response = await httpClient.post<ApiResponse<UpdateEnvPanelsResponse>>('/env/panels', data)
    return response.data
  }
}

/**
 * 导出环境变量相关的便捷方法
 */
export const envApi = {
  /**
   * 添加环境变量
   */
  add: (data: AddEnvRequest) => EnvService.addEnv(data),

  /**
   * 获取环境变量列表
   */
  getList: (params?: EnvListParams) => EnvService.getEnvList(params),

  /**
   * 获取环境变量信息
   */
  get: (id: number) => EnvService.getEnv(id),

  /**
   * 更新环境变量
   */
  update: (data: UpdateEnvRequest) => EnvService.updateEnv(data),

  /**
   * 切换环境变量状态
   */
  toggleStatus: (data: ToggleEnvStatusRequest) => EnvService.toggleEnvStatus(data),

  /**
   * 删除环境变量
   */
  delete: (id: number) => EnvService.deleteEnv(id),

  /**
   * 获取环境变量关联的面板
   */
  getPanels: (envId: number) => EnvService.getEnvPanels(envId),

  /**
   * 更新环境变量面板绑定关系
   */
  updatePanels: (data: UpdateEnvPanelsRequest) => EnvService.updateEnvPanels(data),
}
