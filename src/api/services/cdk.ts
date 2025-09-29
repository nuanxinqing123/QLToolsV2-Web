import { httpClient } from '../config'
import type { ApiResponse, IdParam } from '../types/common'
import type {
  CDK,
  AddCDKRequest,
  AddCDKResponse,
  AddCDKBatchRequest,
  AddCDKBatchResponse,
  UpdateCDKRequest,
  UpdateCDKResponse,
  DeleteCDKResponse,
  CDKListParams,
  CDKListResponse,
  ToggleCDKStatusRequest,
  ToggleCDKStatusResponse,
} from '../types/cdk'

/**
 * CDK 管理 API 服务
 */
export class CDKService {
  /**
   * 添加 CDK
   * @param data 添加 CDK 请求参数
   * @returns 添加 CDK 响应数据
   */
  static async addCDK(data: AddCDKRequest): Promise<ApiResponse<AddCDKResponse>> {
    const response = await httpClient.post<ApiResponse<AddCDKResponse>>('/cdk/create', data)
    return response.data
  }

  /**
   * 批量添加 CDK
   * @param data 批量添加 CDK 请求参数
   * @returns 批量添加 CDK 响应数据
   */
  static async addCDKBatch(data: AddCDKBatchRequest): Promise<ApiResponse<AddCDKBatchResponse>> {
    const response = await httpClient.post<ApiResponse<AddCDKBatchResponse>>('/cdk/create/batch', data)
    return response.data
  }

  /**
   * 获取 CDK 列表
   * @param params 查询参数
   * @returns CDK 列表响应数据
   */
  static async getCDKList(params?: CDKListParams): Promise<ApiResponse<CDKListResponse>> {
    const response = await httpClient.get<ApiResponse<CDKListResponse>>('/cdk/list', { params })
    return response.data
  }

  /**
   * 更新 CDK
   * @param data 更新 CDK 请求参数
   * @returns 更新 CDK 响应数据
   */
  static async updateCDK(data: UpdateCDKRequest): Promise<ApiResponse<UpdateCDKResponse>> {
    const response = await httpClient.put<ApiResponse<UpdateCDKResponse>>('/cdk/update', data)
    return response.data
  }

  /**
   * 切换 CDK 状态
   * @param data 切换状态请求参数
   * @returns 切换状态响应数据
   */
  static async toggleCDKStatus(data: ToggleCDKStatusRequest): Promise<ApiResponse<ToggleCDKStatusResponse>> {
    const response = await httpClient.post<ApiResponse<ToggleCDKStatusResponse>>('/cdk/toggle-status', data)
    return response.data
  }

  /**
   * 删除 CDK
   * @param id CDK ID
   * @returns 删除 CDK 响应数据
   */
  static async deleteCDK(id: number): Promise<ApiResponse<DeleteCDKResponse>> {
    const response = await httpClient.delete<ApiResponse<DeleteCDKResponse>>(`/cdk/${id}`)
    return response.data
  }
}

/**
 * 导出 CDK 相关的便捷方法
 */
export const cdkApi = {
  /**
   * 添加 CDK
   */
  add: (data: AddCDKRequest) => CDKService.addCDK(data),

  /**
   * 批量添加 CDK
   */
  addBatch: (data: AddCDKBatchRequest) => CDKService.addCDKBatch(data),

  /**
   * 获取 CDK 列表
   */
  getList: (params?: CDKListParams) => CDKService.getCDKList(params),

  /**
   * 更新 CDK
   */
  update: (data: UpdateCDKRequest) => CDKService.updateCDK(data),

  /**
   * 切换 CDK 状态
   */
  toggleStatus: (data: ToggleCDKStatusRequest) => CDKService.toggleCDKStatus(data),

  /**
   * 删除 CDK
   */
  delete: (id: number) => CDKService.deleteCDK(id),
}
