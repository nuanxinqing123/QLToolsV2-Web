/**
 * 检查 CDK 请求参数
 */
export interface CheckCDKRequest {
  /** CDK 密钥 */
  key: string
}

/**
 * 检查 CDK 响应数据
 */
export interface CheckCDKResponse {
  /** 是否有效 */
  valid: boolean
  /** 剩余使用次数 */
  remaining_uses: number
  /** 响应消息 */
  message: string
}

/**
 * 在线服务信息
 */
export interface OnlineServiceInfo {
  /** 环境变量 ID */
  id: number
  /** 变量名称 */
  name: string
  /** 负载数量 */
  quantity: number
  /** 可用位置数 */
  available_slots: number
  /** 单次消耗卡密额度 */
  cdk_limit: number
  /** 是否启用 KEY */
  enable_key: boolean
  /** 是否提示 */
  is_prompt: boolean
  /** 提示内容 */
  prompt_content: string
  /** 提示等级 */
  prompt_level: string
  /** 备注 */
  remarks: string
}

/**
 * 获取在线服务响应数据
 */
export interface OnlineServicesResponse {
  /** 在线服务列表 */
  list: OnlineServiceInfo[]
  /** 总数 */
  total: number
}

/**
 * 计算剩余位置响应数据
 */
export interface CalculateAvailableSlotsResponse {
  /** 环境变量 ID */
  env_id: number
  /** 总位置数 */
  total_slots: number
  /** 已使用位置数 */
  used_slots: number
  /** 可用位置数 */
  available_slots: number
}

/**
 * 提交变量请求参数
 */
export interface SubmitVariableRequest {
  /** 环境变量 ID */
  env_id: number
  /** 变量值 */
  value: string
  /** CDK 密钥（如果启用 KEY 验证） */
  key?: string
  /** 备注 */
  remarks?: string
}

/**
 * 提交变量响应数据
 */
export interface SubmitVariableResponse {
  /** 是否成功 */
  success: boolean
  /** 响应消息 */
  message: string
  /** 提交到的面板数量 */
  submitted_to: number
  /** 剩余 CDK 次数（如果使用了 CDK） */
  remaining_cdk?: number
}
