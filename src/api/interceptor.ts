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

        Message.error({
            content: error.msg || '请求失败',
            duration: 5 * 1000,
        });
        return Promise.reject(error);
    }
);
