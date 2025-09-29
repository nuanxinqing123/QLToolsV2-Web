import { httpClient } from '../config'
import type { ApiResponse } from '../types/common'
import type {
  CheckCDKRequest,
  CheckCDKResponse,
  OnlineServicesResponse,
  CalculateAvailableSlotsResponse,
  SubmitVariableRequest,
  SubmitVariableResponse,
} from '../types/open'

/**
 * 公开接口 API 服务
 */
export class OpenService {
  /**
   * 检查 CDK
   * @param data 检查 CDK 请求参数
   * @returns 检查 CDK 响应数据
   */
  static async checkCDK(data: CheckCDKRequest): Promise<ApiResponse<CheckCDKResponse>> {
    const response = await httpClient.post<ApiResponse<CheckCDKResponse>>('/open/check-cdk', data)
    return response.data
  }

  /**
   * 获取在线服务
   * @returns 在线服务响应数据
   */
  static async getOnlineServices(): Promise<ApiResponse<OnlineServicesResponse>> {
    const response = await httpClient.get<ApiResponse<OnlineServicesResponse>>('/open/services')
    return response.data
  }

  /**
   * 计算剩余位置
   * @param envId 环境变量 ID
   * @returns 计算剩余位置响应数据
   */
  static async calculateAvailableSlots(envId: number): Promise<ApiResponse<CalculateAvailableSlotsResponse>> {
    const response = await httpClient.get<ApiResponse<CalculateAvailableSlotsResponse>>(`/open/slots/${envId}`)
    return response.data
  }

  /**
   * 提交变量
   * @param data 提交变量请求参数
   * @returns 提交变量响应数据
   */
  static async submitVariable(data: SubmitVariableRequest): Promise<ApiResponse<SubmitVariableResponse>> {
    const response = await httpClient.post<ApiResponse<SubmitVariableResponse>>('/open/submit', data)
    return response.data
  }
}

/**
 * 导出公开接口相关的便捷方法
 */
export const openApi = {
  /**
   * 检查 CDK
   */
  checkCDK: (data: CheckCDKRequest) => OpenService.checkCDK(data),

  /**
   * 获取在线服务
   */
  getOnlineServices: () => OpenService.getOnlineServices(),

  /**
   * 计算剩余位置
   */
  calculateAvailableSlots: (envId: number) => OpenService.calculateAvailableSlots(envId),

  /**
   * 提交变量
   */
  submitVariable: (data: SubmitVariableRequest) => OpenService.submitVariable(data),
}
