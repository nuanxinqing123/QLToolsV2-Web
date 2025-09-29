// API接口统一导出文件
// 根据最新的swagger.json接口文档更新

// 认证相关接口
import * as AuthAPI from './auth'
export { AuthAPI }

// 用户相关接口（兼容旧版本）
import * as UserAPI from './user'
export { UserAPI }

// CDK管理接口
import * as CDKAPI from './cdkey'
export { CDKAPI }

// 环境变量管理接口
import * as VariableAPI from './variable'
export { VariableAPI }

// 面板管理接口
import * as PanelAPI from './panel'
export { PanelAPI }

// 插件管理接口
import * as PluginAPI from './plugin'
export { PluginAPI }

// 公开接口
import * as ServiceAPI from './service'
export { ServiceAPI }

// 其他现有接口
import * as DashboardAPI from './dashboard'
export { DashboardAPI }

import * as HomeAPI from './home'
export { HomeAPI }

import * as ListAPI from './list'
export { ListAPI }

import * as MessageAPI from './message'
export { MessageAPI }

import * as SendMessageAPI from './send-message'
export { SendMessageAPI }

import * as UserCenterAPI from './user-center'
export { UserCenterAPI }

import * as VisualizationAPI from './visualization'
export { VisualizationAPI }

// HTTP拦截器配置
export * from './interceptor'

// 为了向后兼容，也导出一些常用的函数
export {
  // 认证相关
  getCaptcha,
  login as authLogin,
  register as authRegister,
  logout as authLogout,
  refreshToken
} from './auth'

export {
  // 用户相关（兼容旧版本）
  login,
  register,
  logout,
  getUserInfo,
  getCaptchaImage
} from './user'

export {
  // CDK管理
  getCDKList,
  addCDK,
  updateCDK,
  deleteCDK,
  toggleCDKStatus,
  addCDKBatch
} from './cdkey'

export {
  // 环境变量管理
  getEnvList,
  addEnv,
  updateEnv,
  deleteEnv,
  toggleEnvStatus,
  updateEnvPanels,
  getEnvPanels
} from './variable'

export {
  // 面板管理
  getPanelList,
  addPanel,
  updatePanel,
  deletePanel,
  togglePanelStatus,
  testPanelConnection,
  refreshPanelToken
} from './panel'

export {
  // 插件管理
  getPluginList,
  createPlugin,
  updatePlugin,
  deletePlugin,
  togglePluginStatus,
  testPlugin,
  bindPluginToEnv,
  unbindPluginFromEnv,
  getPluginEnvs,
  getPluginExecutionLogs
} from './plugin'

export {
  // 公开接口
  getOnlineServices,
  checkCDK,
  submitVariable,
  calculateAvailableSlots
} from './service'
