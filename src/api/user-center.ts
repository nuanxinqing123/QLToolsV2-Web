import axios from 'axios';

// 基础信息模型
export interface BasicInfoModel {
  email: string;
  nickname: string;
  countryRegion: string;
  area: string;
  address: string;
  profile: string;
}

// 企业认证模型
export interface EnterpriseCertificationModel {
  accountType?: number;
  status?: number;
  time?: string[];
  rejectType?: number;
  rejectReason?: string;
  name?: string;
  enterpriseType?: number;
  organizationCode?: string;
  enterpriseCertificate?: string;
  organizationCertificate?: string;
  legalPerson?: string;
  legalPersonIdCard?: string;
  legalPersonIdCardImage?: string;
}

// 认证记录
export interface CertificationRecord {
  certificationType: number;
  certificationContent: string;
  status: number;
  time: string;
}

// 单位认证
export interface UnitCertification {
  enterpriseInfo: EnterpriseCertificationModel;
  record: CertificationRecord[];
}

// 最新动态
export interface LatestActivity {
  id: number;
  title: string;
  description: string;
  avatar: string;
}

// 我的项目记录
export interface MyProjectRecord {
  id: number;
  name: string;
  description: string;
  peopleNumber: number;
  contributors: Array<{
    name: string;
    email: string;
    avatar: string;
  }>;
}

// 我的团队记录
export interface MyTeamRecord {
  id: number;
  avatar: string;
  name: string;
  peopleNumber: number;
}

/**
 * 查询认证信息
 */
export function queryCertification() {
  return axios.get<UnitCertification>('/api/user/certification');
}

/**
 * 查询最新动态
 */
export function queryLatestActivity() {
  return axios.get<LatestActivity[]>('/api/user/latest-activity');
}

/**
 * 查询我的项目列表
 */
export function queryMyProjectList() {
  return axios.get<MyProjectRecord[]>('/api/user/my-project');
}

/**
 * 查询我的团队列表
 */
export function queryMyTeamList() {
  return axios.get<MyTeamRecord[]>('/api/user/my-team');
}
