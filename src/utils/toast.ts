/**
 * DaisyUI Toast 工具函数
 */

// Toast 类型定义
export type ToastType = 'info' | 'success' | 'warning' | 'error'

// Toast 位置定义
export type ToastPosition = 
  | 'top-start' | 'top-center' | 'top-end'
  | 'middle-start' | 'middle-center' | 'middle-end'
  | 'bottom-start' | 'bottom-center' | 'bottom-end'

// Toast 配置接口
export interface ToastOptions {
  type?: ToastType
  duration?: number // 持续时间（毫秒），0 表示不自动关闭
  position?: ToastPosition
  showCloseButton?: boolean
}

// 默认配置
const DEFAULT_OPTIONS: Required<ToastOptions> = {
  type: 'info',
  duration: 3000,
  position: 'top-end',
  showCloseButton: false
}

// Toast 容器管理
const toastContainers = new Map<ToastPosition, HTMLElement>()

/**
 * 获取或创建 Toast 容器
 */
function getToastContainer(position: ToastPosition): HTMLElement {
  if (toastContainers.has(position)) {
    return toastContainers.get(position)!
  }

  const container = document.createElement('div')
  container.className = `toast ${getPositionClasses(position)}`
  container.style.zIndex = '9999'
  document.body.appendChild(container)
  
  toastContainers.set(position, container)
  return container
}

/**
 * 获取位置相关的 CSS 类
 */
function getPositionClasses(position: ToastPosition): string {
  const positionMap: Record<ToastPosition, string> = {
    'top-start': 'toast-top toast-start',
    'top-center': 'toast-top toast-center',
    'top-end': 'toast-top toast-end',
    'middle-start': 'toast-start toast-middle',
    'middle-center': 'toast-center toast-middle',
    'middle-end': 'toast-end toast-middle',
    'bottom-start': 'toast-start',
    'bottom-center': 'toast-center',
    'bottom-end': 'toast-end'
  }
  return positionMap[position]
}

/**
 * 获取 Alert 类型对应的 CSS 类
 */
function getAlertTypeClass(type: ToastType): string {
  const typeMap: Record<ToastType, string> = {
    info: 'alert-info',
    success: 'alert-success',
    warning: 'alert-warning',
    error: 'alert-error'
  }
  return typeMap[type]
}

/**
 * 创建并显示 Toast
 */
export function showToast(message: string, options: ToastOptions = {}): void {
  const config = { ...DEFAULT_OPTIONS, ...options }
  const container = getToastContainer(config.position)
  
  // 创建 alert 元素
  const alert = document.createElement('div')
  alert.className = `alert ${getAlertTypeClass(config.type)}`
  
  // 创建消息内容
  const messageSpan = document.createElement('span')
  messageSpan.textContent = message
  alert.appendChild(messageSpan)
  
  // 添加关闭按钮（如果需要）
  if (config.showCloseButton) {
    const closeButton = document.createElement('button')
    closeButton.className = 'btn btn-sm btn-circle btn-ghost ml-auto'
    closeButton.innerHTML = '✕'
    closeButton.onclick = () => removeToast(alert, container)
    alert.appendChild(closeButton)
  }
  
  // 添加到容器
  container.appendChild(alert)
  
  // 添加进入动画
  alert.style.opacity = '0'
  alert.style.transform = 'translateY(-10px)'
  alert.style.transition = 'all 0.3s ease-in-out'
  
  // 触发动画
  requestAnimationFrame(() => {
    alert.style.opacity = '1'
    alert.style.transform = 'translateY(0)'
  })
  
  // 自动关闭
  if (config.duration > 0) {
    setTimeout(() => {
      removeToast(alert, container)
    }, config.duration)
  }
}

/**
 * 移除 Toast
 */
function removeToast(alert: HTMLElement, container: HTMLElement): void {
  // 添加退出动画
  alert.style.opacity = '0'
  alert.style.transform = 'translateY(-10px)'
  
  setTimeout(() => {
    if (alert.parentNode === container) {
      container.removeChild(alert)
    }
    
    // 如果容器为空，移除容器
    if (container.children.length === 0) {
      document.body.removeChild(container)
      // 从缓存中移除
      for (const [position, cachedContainer] of toastContainers.entries()) {
        if (cachedContainer === container) {
          toastContainers.delete(position)
          break
        }
      }
    }
  }, 300)
}

/**
 * 便捷方法：显示信息提示
 */
export function showInfo(message: string, options?: Omit<ToastOptions, 'type'>): void {
  showToast(message, { ...options, type: 'info' })
}

/**
 * 便捷方法：显示成功提示
 */
export function showSuccess(message: string, options?: Omit<ToastOptions, 'type'>): void {
  showToast(message, { ...options, type: 'success' })
}

/**
 * 便捷方法：显示警告提示
 */
export function showWarning(message: string, options?: Omit<ToastOptions, 'type'>): void {
  showToast(message, { ...options, type: 'warning' })
}

/**
 * 便捷方法：显示错误提示
 */
export function showError(message: string, options?: Omit<ToastOptions, 'type'>): void {
  showToast(message, { ...options, type: 'error' })
}

/**
 * 清除所有 Toast
 */
export function clearAllToasts(): void {
  toastContainers.forEach((container) => {
    if (container.parentNode) {
      document.body.removeChild(container)
    }
  })
  toastContainers.clear()
}

// 默认导出对象，提供与 ElMessage 类似的 API
export default {
  info: showInfo,
  success: showSuccess,
  warning: showWarning,
  error: showError,
  clear: clearAllToasts
}
