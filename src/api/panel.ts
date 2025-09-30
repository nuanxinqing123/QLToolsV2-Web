import axios from 'axios'

// 面板管理相关接口类型定义
// 面板信息接口，对应 schema.GetPanelResponse
export interface PanelInfo {
  id: number // 面板ID
  name: string // 面板名称
  url: string // 连接地址
  client_id: string // Client_ID
  client_secret: string // Client_Secret（敏感信息，可考虑脱敏）
  token: string // Token
  params: number // Params
  is_enable: boolean // 是否启用
  created_at: string // 创建时间
  updated_at: string // 更新时间
}

// 面板列表查询参数
export interface PanelListParams {
  page?: number // 页码
  page_size?: number // 每页数量
  name?: string // 面板名称（模糊搜索）
  is_enable?: boolean // 是否启用（筛选）
}

// 面板列表响应，对应 schema.GetPanelListResponse
export interface PanelListResponse {
  list: PanelInfo[] // 面板列表
  total: number // 总数
}

// 添加面板请求，对应 schema.AddPanelRequest
export interface AddPanelRequest {
  name: string // 面板名称
  url: string // 连接地址
  client_id: string // Client_ID
  client_secret: string // Client_Secret
}

// 添加面板响应，对应 schema.AddPanelResponse
export interface AddPanelResponse {
  id: number // 面板ID
  message: string // 消息
}

// 更新面板请求，对应 schema.UpdatePanelRequest
export interface UpdatePanelRequest {
  id: number // 面板ID
  name: string // 面板名称
  url: string // 连接地址
  client_id: string // Client_ID
  client_secret: string // Client_Secret
  is_enable?: boolean // 是否启用（可选）
}

// 更新面板响应，对应 schema.UpdatePanelResponse
export interface UpdatePanelResponse {
  message: string // 消息
}

// 切换面板状态请求，对应 schema.TogglePanelStatusRequest
export interface TogglePanelStatusRequest {
  id: number // 面板ID
  is_enable: boolean // 是否启用
}

// 切换面板状态响应，对应 schema.TogglePanelStatusResponse
export interface TogglePanelStatusResponse {
  message: string // 消息
}

// 删除面板响应，对应 schema.DeletePanelResponse
export interface DeletePanelResponse {
  message: string // 消息
}

// 测试面板连接请求，对应 schema.TestPanelConnectionRequest
export interface TestPanelConnectionRequest {
  url: string // 连接地址
  client_id: string // Client_ID
  client_secret: string // Client_Secret
}

// 测试面板连接响应，对应 schema.TestPanelConnectionResponse
export interface TestPanelConnectionResponse {
  success: boolean // 连接是否成功
  message: string // 消息
  token?: string // Token（连接成功时返回）
  expiration?: number // Token过期时间（连接成功时返回）
  response_msg?: string // API响应消息（连接失败时的详细信息）
}

// 刷新面板Token请求，对应 schema.RefreshPanelTokenRequest
export interface RefreshPanelTokenRequest {
  id: number // 面板ID
}

// 刷新面板Token响应，对应 schema.RefreshPanelTokenResponse
export interface RefreshPanelTokenResponse {
  token: string // 新Token
  message: string // 消息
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

// ==================== 批量操作相关接口 ====================

/**
 * 批量切换面板状态
 * 批量启用或禁用多个面板
 */
export function batchTogglePanelStatus(ids: number[], is_enable: boolean) {
  // 使用Promise.all并行调用多个切换状态接口
  const promises = ids.map(id => togglePanelStatus({ id, is_enable }))
  return Promise.all(promises)
}

/**
 * 批量删除面板
 * 批量删除多个面板
 */
export function batchDeletePanel(ids: number[]) {
  // 使用Promise.all并行调用多个删除接口
  const promises = ids.map(id => deletePanel(id))
  return Promise.all(promises)
}