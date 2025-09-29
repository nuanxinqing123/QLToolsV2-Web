import { httpClient } from '../config'
import type { ApiResponse } from '../types/common'
import type {
  Panel,
  AddPanelRequest,
  AddPanelResponse,
  UpdatePanelRequest,
  UpdatePanelResponse,
  DeletePanelResponse,
  PanelListParams,
  PanelListResponse,
  TogglePanelStatusRequest,
  TogglePanelStatusResponse,
  TestPanelConnectionRequest,
  TestPanelConnectionResponse,
  RefreshPanelTokenRequest,
  RefreshPanelTokenResponse,
} from '../types/panel'

/**
 * 面板管理 API 服务
 */
export class PanelService {
  /**
   * 添加面板
   * @param data 添加面板请求参数
   * @returns 添加面板响应数据
   */
  static async addPanel(data: AddPanelRequest): Promise<ApiResponse<AddPanelResponse>> {
    const response = await httpClient.post<ApiResponse<AddPanelResponse>>('/panel/create', data)
    return response.data
  }

  /**
   * 获取面板列表
   * @param params 查询参数
   * @returns 面板列表响应数据
   */
  static async getPanelList(params?: PanelListParams): Promise<ApiResponse<PanelListResponse>> {
    const response = await httpClient.get<ApiResponse<PanelListResponse>>('/panel/list', { params })
    return response.data
  }

  /**
   * 获取面板信息
   * @param id 面板 ID
   * @returns 面板信息
   */
  static async getPanel(id: number): Promise<ApiResponse<Panel>> {
    const response = await httpClient.get<ApiResponse<Panel>>(`/panel/${id}`)
    return response.data
  }

  /**
   * 更新面板
   * @param data 更新面板请求参数
   * @returns 更新面板响应数据
   */
  static async updatePanel(data: UpdatePanelRequest): Promise<ApiResponse<UpdatePanelResponse>> {
    const response = await httpClient.put<ApiResponse<UpdatePanelResponse>>('/panel/update', data)
    return response.data
  }

  /**
   * 切换面板状态
   * @param data 切换状态请求参数
   * @returns 切换状态响应数据
   */
  static async togglePanelStatus(data: TogglePanelStatusRequest): Promise<ApiResponse<TogglePanelStatusResponse>> {
    const response = await httpClient.post<ApiResponse<TogglePanelStatusResponse>>('/panel/toggle-status', data)
    return response.data
  }

  /**
   * 删除面板
   * @param id 面板 ID
   * @returns 删除面板响应数据
   */
  static async deletePanel(id: number): Promise<ApiResponse<DeletePanelResponse>> {
    const response = await httpClient.delete<ApiResponse<DeletePanelResponse>>(`/panel/${id}`)
    return response.data
  }

  /**
   * 测试面板连接
   * @param data 测试连接请求参数
   * @returns 测试连接响应数据
   */
  static async testPanelConnection(data: TestPanelConnectionRequest): Promise<ApiResponse<TestPanelConnectionResponse>> {
    const response = await httpClient.post<ApiResponse<TestPanelConnectionResponse>>('/panel/test-connection', data)
    return response.data
  }

  /**
   * 刷新面板 Token
   * @param data 刷新 Token 请求参数
   * @returns 刷新 Token 响应数据
   */
  static async refreshPanelToken(data: RefreshPanelTokenRequest): Promise<ApiResponse<RefreshPanelTokenResponse>> {
    const response = await httpClient.post<ApiResponse<RefreshPanelTokenResponse>>('/panel/refresh-token', data)
    return response.data
  }
}

/**
 * 导出面板相关的便捷方法
 */
export const panelApi = {
  /**
   * 添加面板
   */
  add: (data: AddPanelRequest) => PanelService.addPanel(data),

  /**
   * 获取面板列表
   */
  getList: (params?: PanelListParams) => PanelService.getPanelList(params),

  /**
   * 获取面板信息
   */
  get: (id: number) => PanelService.getPanel(id),

  /**
   * 更新面板
   */
  update: (data: UpdatePanelRequest) => PanelService.updatePanel(data),

  /**
   * 切换面板状态
   */
  toggleStatus: (data: TogglePanelStatusRequest) => PanelService.togglePanelStatus(data),

  /**
   * 删除面板
   */
  delete: (id: number) => PanelService.deletePanel(id),

  /**
   * 测试面板连接
   */
  testConnection: (data: TestPanelConnectionRequest) => PanelService.testPanelConnection(data),

  /**
   * 刷新面板 Token
   */
  refreshToken: (data: RefreshPanelTokenRequest) => PanelService.refreshPanelToken(data),
}
