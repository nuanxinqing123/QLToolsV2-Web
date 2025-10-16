import axios, { AxiosRequestConfig, AxiosResponse } from "axios";
import { Message, Modal } from '@arco-design/web-vue';
import { useUserStore } from '@/store';
import {
    getAccessToken,
    getRefreshToken,
    setAccessToken,
    clearTokens,
} from '@/utils/auth';
import { refreshToken as refreshTokenApi } from '@/api/auth';

// 标记是否正在刷新令牌
let isRefreshing = false;
// 存储因令牌过期而挂起的请求
let requests: ((token: string) => void)[] = [];

// 防抖相关：存储正在进行的请求
const pendingRequests = new Map<string, boolean>();

/**
 * 生成请求的唯一标识
 * 基于请求方法、URL和参数生成唯一key
 */
function generateRequestKey(config: AxiosRequestConfig): string {
    const { method, url, params, data } = config;
    // 将请求参数序列化为字符串，用于生成唯一标识
    const paramsStr = params ? JSON.stringify(params) : '';
    const dataStr = data ? JSON.stringify(data) : '';
    return `${method}:${url}:${paramsStr}:${dataStr}`;
}

/**
 * 检查请求是否正在进行中
 */
function isPending(key: string): boolean {
    return pendingRequests.has(key);
}

/**
 * 添加请求到待处理列表
 */
function addPendingRequest(key: string): void {
    pendingRequests.set(key, true);
}

/**
 * 从待处理列表中移除请求
 */
function removePendingRequest(key: string): void {
    pendingRequests.delete(key);
}

export interface HttpResponse<T = unknown> {
    status: number;
    msg: string;
    code: number;
    data: T;
}

if (import.meta.env.VITE_API_BASE_URL) {
    axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL;
}

axios.defaults.timeout = 5000;

// 请求拦截器
axios.interceptors.request.use(
    (config: any) => {
        // 生成请求唯一标识
        const requestKey = generateRequestKey(config);
        
        // 检查是否有相同的请求正在进行
        if (isPending(requestKey)) {
            // 如果有相同请求正在进行，取消当前请求
            return Promise.reject(new Error('重复请求已被拦截'));
        }
        
        // 将当前请求添加到待处理列表
        addPendingRequest(requestKey);
        // 将 requestKey 存储到 config 中，便于响应时移除
        config.requestKey = requestKey;
        
        const token = getAccessToken();
        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// 响应拦截器
axios.interceptors.response.use(
    // (response: AxiosResponse<HttpResponse>) => {
    (response: any) => {
        // 请求完成后，从待处理列表中移除
        const requestKey = response.config?.requestKey;
        if (requestKey) {
            removePendingRequest(requestKey);
        }
        
        const res = response.data;
        if (res.code !== 20000) {
            Message.error({
                content: res.msg || 'Error',
                duration: 5 * 1000,
            });
            return Promise.reject(new Error(res.msg || 'Error'));
        }
        return response.data;
    },
    async (error) => {
        const { response, config } = error;
        
        // 请求失败后，从待处理列表中移除
        const requestKey = config?.requestKey;
        if (requestKey) {
            removePendingRequest(requestKey);
        }
        // 当访问令牌过期时，响应状态码通常为401
        if (response && response.status === 401 && config && !config.url.includes('/api/auth/refresh')) {
            if (!isRefreshing) {
                isRefreshing = true;
                try {
                    const refreshToken = getRefreshToken();
                    if (!refreshToken) throw new Error('No refresh token');

                    const res = await refreshTokenApi({ refresh_token: refreshToken });
                    const newAccessToken = res.data.access_token;
                    setAccessToken(newAccessToken);

                    // 重试所有挂起的请求
                    requests.forEach((cb) => cb(newAccessToken));
                    requests = [];

                    // 重试原始请求
                    config.headers.Authorization = `Bearer ${newAccessToken}`;
                    return axios(config);
                } catch (e: any) {
                    // 判断是否为 refresh token 过期或无效 (业务 code 50003)
                    const errorCode = e?.response?.data?.code || e?.code;
                    if (errorCode === 50003) {
                        // 清除所有令牌
                        clearTokens();
                        // 清空所有挂起的请求
                        requests = [];
                        // 跳转到登录页
                        window.location.href = '/#/login';
                        return Promise.reject(new Error('Refresh token expired'));
                    }
                    
                    // 其他刷新失败情况，清除令牌并重新登录
                    clearTokens();
                    requests = [];
                    window.location.href = '/#/login';
                    return Promise.reject(e);
                } finally {
                    isRefreshing = false;
                }
            } else {
                // 如果正在刷新令牌，则将请求加入队列
                return new Promise((resolve) => {
                    requests.push((token: string) => {
                        config.headers.Authorization = `Bearer ${token}`;
                        resolve(axios(config));
                    });
                });
            }
        }

        // 如果是重复请求被拦截，不显示错误提示
        if (error.message !== '重复请求已被拦截') {
            Message.error({
                content: error.msg || '请求失败',
                duration: 5 * 1000,
            });
        }
        return Promise.reject(error);
    }
);
