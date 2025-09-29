import axios from 'axios'
// 导入新的公开接口API
import { 
  getOnlineServices, 
  submitVariable,
  checkCDK,
  calculateAvailableSlots,
  type OnlineServiceInfo,
  type SubmitVariableRequest,
  type CheckCDKRequest
} from './service'

/**
 * 获取在线服务 - 兼容旧版本接口
 */
export function onlineService(data?: any) {
  return getOnlineServices()
}

/**
 * 提交服务 - 兼容旧版本接口
 * 将旧版本的提交数据转换为新版本格式
 */
export function submitService(data: any) {
  const submitRequest: SubmitVariableRequest = {
    env_id: data.env_id || data.envId,
    value: data.value,
    key: data.key,
    remarks: data.remarks
  }
  return submitVariable(submitRequest)
}

// 导出新的API函数供直接使用
export { 
  getOnlineServices,
  submitVariable,
  checkCDK,
  calculateAvailableSlots
}
