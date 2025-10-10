/**
 * 代码编辑器主题管理工具
 * 用于统一管理 Monaco Editor 的主题设置,并持久化到 localStorage
 */

const THEME_STORAGE_KEY = 'code-editor-theme';
const DEFAULT_THEME = 'vs-dark';

// 主题变化监听器列表
const themeChangeListeners: Array<(theme: string) => void> = [];

/**
 * 获取保存的主题设置
 */
export function getEditorTheme(): string {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    return savedTheme || DEFAULT_THEME;
  } catch (error) {
    console.error('获取编辑器主题失败:', error);
    return DEFAULT_THEME;
  }
}

/**
 * 保存主题设置到 localStorage 并通知所有监听器
 */
export function setEditorTheme(theme: string): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    // 通知所有监听器主题已变化
    themeChangeListeners.forEach(listener => {
      try {
        listener(theme);
      } catch (error) {
        console.error('主题变化监听器执行失败:', error);
      }
    });
  } catch (error) {
    console.error('保存编辑器主题失败:', error);
  }
}

/**
 * 添加主题变化监听器
 * @param listener 监听器函数
 * @returns 取消监听的函数
 */
export function onThemeChange(listener: (theme: string) => void): () => void {
  themeChangeListeners.push(listener);
  // 返回取消监听的函数
  return () => {
    const index = themeChangeListeners.indexOf(listener);
    if (index > -1) {
      themeChangeListeners.splice(index, 1);
    }
  };
}

/**
 * 可用的主题列表
 */
export const AVAILABLE_THEMES = [
  { label: '浅色', value: 'vs' },
  { label: '深色', value: 'vs-dark' },
  { label: '高对比度', value: 'hc-black' },
] as const;
