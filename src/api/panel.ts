import axios from 'axios'

// 面板管理相关接口类型定义
export interface PanelInfo {
  id: number
  name: string
  url: string
  client_id: string
  client_secret: string
  token: string
  params: number
  is_enable: boolean
  created_at: string
  updated_at: string
}

export interface PanelListParams {
  page?: number
  page_size?: number
  name?: string
  is_enable?: boolean
}

export interface PanelListResponse {
  list: PanelInfo[]
  total: number
}

export interface AddPanelRequest {
  name: string
  url: string
  client_id: string
  client_secret: string
}

export interface AddPanelResponse {
  id: number
  message: string
}

export interface UpdatePanelRequest {
  id: number
  name: string
  url: string
  client_id: string
  client_secret: string
  is_enable?: boolean
}

export interface UpdatePanelResponse {
  message: string
}

export interface TogglePanelStatusRequest {
  id: number
  is_enable: boolean
}

export interface TogglePanelStatusResponse {
  message: string
}

export interface DeletePanelResponse {
  message: string
}

export interface TestPanelConnectionRequest {
  url: string
  client_id: string
  client_secret: string
}

export interface TestPanelConnectionResponse {
  success: boolean
  message: string
  token?: string
  expiration?: number
  response_msg?: string
}

export interface RefreshPanelTokenRequest {
  id: number
}

export interface RefreshPanelTokenResponse {
  token: string
  message: string
}

/**
 * 获取面板列表
 * 分页获取面板列表，支持按名称搜索和状态筛选
 */
export function getPanelList(params: PanelListParams) {
  return axios.get<PanelListResponse>('/api/panel/list', { params })
}

/**
 * 获取面板信息
 * 根据面板ID获取面板详细信息
 */
export function getPanelInfo(id: number) {
  return axios.get<PanelInfo>(`/api/panel/${id}`)
}

/**
 * 添加面板
 * 添加新的面板配置，需要提供面板名称、连接地址、Client_ID和Client_Secret
 */
export function addPanel(data: AddPanelRequest) {
  return axios.post<AddPanelResponse>('/api/panel/create', data)
}

/**
 * 更新面板
 * 更新面板配置信息
 */
export function updatePanel(data: UpdatePanelRequest) {
  return axios.put<UpdatePanelResponse>('/api/panel/update', data)
}

/**
 * 切换面板状态
 * 启用或禁用面板
 */
export function togglePanelStatus(data: TogglePanelStatusRequest) {
  return axios.post<TogglePanelStatusResponse>('/api/panel/toggle-status', data)
}

/**
 * 删除面板
 * 根据面板ID删除面板（软删除）
 */
export function deletePanel(id: number) {
  return axios.delete<DeletePanelResponse>(`/api/panel/${id}`)
}

/**
 * 测试面板连接
 * 测试面板连接是否正常，验证连接地址、Client_ID和Client_Secret是否有效
 */
export function testPanelConnection(data: TestPanelConnectionRequest) {
  return axios.post<TestPanelConnectionResponse>('/api/panel/test-connection', data)
}

/**
 * 刷新面板Token
 * 重新获取面板的访问Token
 */
export function refreshPanelToken(data: RefreshPanelTokenRequest) {
  return axios.post<RefreshPanelTokenResponse>('/api/panel/refresh-token', data)
}

// 兼容旧版本的函数名
export const queryVariableList = getPanelList
export const queryAllVariableList = getPanelList
export const addVariable = addPanel
export const editVariable = updatePanel
export const deleteVariable = deletePanel
export const refreshToken = refreshPanelToken