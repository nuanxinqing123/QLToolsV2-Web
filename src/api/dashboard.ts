import axios from 'axios';

// ============ 数据总览相关 ============

// 数据总览响应接口
export interface OverviewResponse {
  online_services: number; // 在线服务数量（启用的变量数量）
  total_panels: number; // 总面板数
  active_cdk: number; // 活跃CDK数量
  today_submit: number; // 今日提交数量
}

// 获取数据总览
export function getOverview() {
  return axios.get<OverviewResponse>('/api/dashboard/overview');
}

// ============ 提交趋势相关 ============

// 提交趋势项接口
export interface SubmitTrendItem {
  date: string; // 日期
  count: number; // 提交数量
}

// 提交趋势响应接口
export interface SubmitTrendResponse {
  trend: SubmitTrendItem[]; // 趋势数据
}

// 获取提交趋势
export function getSubmitTrend() {
  return axios.get<SubmitTrendResponse>('/api/dashboard/submit-trend');
}

// ============ 最近活动相关 ============

// 活动项接口
export interface ActivityItem {
  type: string; // 类型：submit/login/error
  description: string; // 描述
  time: string; // 时间
  status: string; // 状态：success/warning/error
}

// 最近活动响应接口
export interface RecentActivityResponse {
  activities: ActivityItem[]; // 活动列表
}

// 获取最近活动
export function getRecentActivity() {
  return axios.get<RecentActivityResponse>('/api/dashboard/recent-activity');
}

// ============ 资源使用相关 ============

// 资源项接口
export interface ResourceItem {
  used: string; // 已使用（格式化字符串）
  total: string; // 总量（格式化字符串）
  percentage: number; // 使用百分比
}

// 资源使用响应接口
export interface ResourceUsageResponse {
  cpu: ResourceItem; // CPU使用情况
  memory: ResourceItem; // 内存使用情况
  disk: ResourceItem; // 磁盘使用情况
}

// 获取资源使用情况
export function getResourceUsage() {
  return axios.get<ResourceUsageResponse>('/api/dashboard/resource-usage');
}
