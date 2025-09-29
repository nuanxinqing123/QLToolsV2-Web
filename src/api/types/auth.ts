/**
 * 验证码响应数据
 */
export interface CaptchaResponse {
  /** 验证码 ID */
  captcha_id: string
  /** 验证码图片 Base64 编码 */
  captcha_base64: string
}

/**
 * 登录请求参数
 */
export interface LoginRequest {
  /** 用户名 */
  username: string
  /** 密码 */
  password: string
  /** 验证码 ID */
  captcha_id: string
  /** 验证码 */
  captcha_code: string
}

/**
 * 登录响应数据
 */
export interface LoginResponse {
  /** 访问令牌 */
  access_token: string
  /** 刷新令牌 */
  refresh_token: string
  /** 响应消息 */
  message: string
}

/**
 * 注册请求参数
 */
export interface RegisterRequest {
  /** 用户名 */
  username: string
  /** 密码 */
  password: string
  /** 验证码 ID */
  captcha_id: string
  /** 验证码 */
  captcha_code: string
}

/**
 * 注册响应数据
 */
export interface RegisterResponse {
  /** 响应消息 */
  message: string
}

/**
 * 刷新令牌请求参数
 */
export interface RefreshTokenRequest {
  /** 刷新令牌 */
  refresh_token: string
}

/**
 * 刷新令牌响应数据
 */
export interface RefreshTokenResponse {
  /** 新的访问令牌 */
  access_token: string
  /** 响应消息 */
  message: string
}

/**
 * 登出响应数据
 */
export interface LogoutResponse {
  /** 响应消息 */
  message: string
}
