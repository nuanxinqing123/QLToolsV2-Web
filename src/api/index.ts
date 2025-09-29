/**
 * API 统一导出文件
 * 
 * 这个文件提供了所有 API 接口的统一入口，包括：
 * - HTTP 客户端配置
 * - 所有数据类型定义
 * - 所有 API 服务方法
 * - 便捷的 API 调用方法
 */

// 导出配置相关
export { httpClient, createAxiosInstance, API_BASE_URL } from './config'
export { getAccessToken, getRefreshToken, saveTokens, clearTokens } from './config/interceptors'

// 导出通用类型
export * from './types/common'

// 导出各模块的类型定义
export * from './types/auth'
export * from './types/cdk'
export * from './types/env'
export * from './types/panel'
export * from './types/plugin'
export * from './types/open'

// 导出各模块的服务类
export { AuthService } from './services/auth'
export { CDKService } from './services/cdk'
export { EnvService } from './services/env'
export { PanelService } from './services/panel'
export { PluginService } from './services/plugin'
export { OpenService } from './services/open'

// 导出便捷的 API 调用方法
export { authApi } from './services/auth'
export { cdkApi } from './services/cdk'
export { envApi } from './services/env'
export { panelApi } from './services/panel'
export { pluginApi } from './services/plugin'
export { openApi } from './services/open'

/**
 * 统一的 API 对象，包含所有模块的 API 方法
 * 
 * 使用示例：
 * ```typescript
 * import { api } from '@/api'
 * 
 * // 认证相关
 * const captcha = await api.auth.getCaptcha()
 * const loginResult = await api.auth.login(loginData)
 * 
 * // CDK 管理
 * const cdkList = await api.cdk.getList({ page: 1, page_size: 10 })
 * 
 * // 环境变量管理
 * const envList = await api.env.getList()
 * 
 * // 面板管理
 * const panelList = await api.panel.getList()
 * 
 * // 插件管理
 * const pluginList = await api.plugin.getList()
 * 
 * // 公开接口
 * const services = await api.open.getOnlineServices()
 * ```
 */
export const api = {
  /** 认证管理 API */
  auth: {
    /** 获取验证码 */
    getCaptcha: () => AuthService.getCaptcha(),
    /** 用户登录 */
    login: (data: import('./types/auth').LoginRequest) => AuthService.login(data),
    /** 用户注册 */
    register: (data: import('./types/auth').RegisterRequest) => AuthService.register(data),
    /** 刷新令牌 */
    refreshToken: (data: import('./types/auth').RefreshTokenRequest) => AuthService.refreshToken(data),
    /** 用户登出 */
    logout: () => AuthService.logout(),
  },

  /** CDK 管理 API */
  cdk: {
    /** 添加 CDK */
    add: (data: import('./types/cdk').AddCDKRequest) => CDKService.addCDK(data),
    /** 批量添加 CDK */
    addBatch: (data: import('./types/cdk').AddCDKBatchRequest) => CDKService.addCDKBatch(data),
    /** 获取 CDK 列表 */
    getList: (params?: import('./types/cdk').CDKListParams) => CDKService.getCDKList(params),
    /** 更新 CDK */
    update: (data: import('./types/cdk').UpdateCDKRequest) => CDKService.updateCDK(data),
    /** 切换 CDK 状态 */
    toggleStatus: (data: import('./types/cdk').ToggleCDKStatusRequest) => CDKService.toggleCDKStatus(data),
    /** 删除 CDK */
    delete: (id: number) => CDKService.deleteCDK(id),
  },

  /** 环境变量管理 API */
  env: {
    /** 添加环境变量 */
    add: (data: import('./types/env').AddEnvRequest) => EnvService.addEnv(data),
    /** 获取环境变量列表 */
    getList: (params?: import('./types/env').EnvListParams) => EnvService.getEnvList(params),
    /** 获取环境变量信息 */
    get: (id: number) => EnvService.getEnv(id),
    /** 更新环境变量 */
    update: (data: import('./types/env').UpdateEnvRequest) => EnvService.updateEnv(data),
    /** 切换环境变量状态 */
    toggleStatus: (data: import('./types/env').ToggleEnvStatusRequest) => EnvService.toggleEnvStatus(data),
    /** 删除环境变量 */
    delete: (id: number) => EnvService.deleteEnv(id),
    /** 获取环境变量关联的面板 */
    getPanels: (envId: number) => EnvService.getEnvPanels(envId),
    /** 更新环境变量面板绑定关系 */
    updatePanels: (data: import('./types/env').UpdateEnvPanelsRequest) => EnvService.updateEnvPanels(data),
  },

  /** 面板管理 API */
  panel: {
    /** 添加面板 */
    add: (data: import('./types/panel').AddPanelRequest) => PanelService.addPanel(data),
    /** 获取面板列表 */
    getList: (params?: import('./types/panel').PanelListParams) => PanelService.getPanelList(params),
    /** 获取面板信息 */
    get: (id: number) => PanelService.getPanel(id),
    /** 更新面板 */
    update: (data: import('./types/panel').UpdatePanelRequest) => PanelService.updatePanel(data),
    /** 切换面板状态 */
    toggleStatus: (data: import('./types/panel').TogglePanelStatusRequest) => PanelService.togglePanelStatus(data),
    /** 删除面板 */
    delete: (id: number) => PanelService.deletePanel(id),
    /** 测试面板连接 */
    testConnection: (data: import('./types/panel').TestPanelConnectionRequest) => PanelService.testPanelConnection(data),
    /** 刷新面板 Token */
    refreshToken: (data: import('./types/panel').RefreshPanelTokenRequest) => PanelService.refreshPanelToken(data),
  },

  /** 插件管理 API */
  plugin: {
    /** 创建插件 */
    create: (data: import('./types/plugin').CreatePluginRequest) => PluginService.createPlugin(data),
    /** 获取插件列表 */
    getList: (params?: import('./types/plugin').PluginListParams) => PluginService.getPluginList(params),
    /** 获取插件信息 */
    get: (id: number) => PluginService.getPlugin(id),
    /** 更新插件 */
    update: (data: import('./types/plugin').UpdatePluginRequest) => PluginService.updatePlugin(data),
    /** 切换插件状态 */
    toggleStatus: (data: import('./types/plugin').TogglePluginStatusRequest) => PluginService.togglePluginStatus(data),
    /** 删除插件 */
    delete: (id: number) => PluginService.deletePlugin(id),
    /** 测试插件 */
    test: (data: import('./types/plugin').TestPluginRequest) => PluginService.testPlugin(data),
    /** 绑定插件到环境变量 */
    bindToEnv: (data: import('./types/plugin').BindPluginToEnvRequest) => PluginService.bindPluginToEnv(data),
    /** 解绑插件与环境变量 */
    unbindFromEnv: (data: import('./types/plugin').UnbindPluginFromEnvRequest) => PluginService.unbindPluginFromEnv(data),
    /** 获取插件关联环境变量 */
    getEnvs: (pluginId: number) => PluginService.getPluginEnvs(pluginId),
    /** 获取插件执行日志 */
    getExecutionLogs: (params?: import('./types/plugin').PluginExecutionLogsParams) => PluginService.getPluginExecutionLogs(params),
  },

  /** 公开接口 API */
  open: {
    /** 检查 CDK */
    checkCDK: (data: import('./types/open').CheckCDKRequest) => OpenService.checkCDK(data),
    /** 获取在线服务 */
    getOnlineServices: () => OpenService.getOnlineServices(),
    /** 计算剩余位置 */
    calculateAvailableSlots: (envId: number) => OpenService.calculateAvailableSlots(envId),
    /** 提交变量 */
    submitVariable: (data: import('./types/open').SubmitVariableRequest) => OpenService.submitVariable(data),
  },
} as const

// 重新导入服务类以确保类型正确
import { AuthService } from './services/auth'
import { CDKService } from './services/cdk'
import { EnvService } from './services/env'
import { PanelService } from './services/panel'
import { PluginService } from './services/plugin'
import { OpenService } from './services/open'
