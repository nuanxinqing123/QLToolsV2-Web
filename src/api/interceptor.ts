/*
 * @Descripttion: Descripttion
 * @Author: LiLei
 * @Date: 2024-04-28 16:39:49
 * @LastEditors: LiLei
 * @LastEditTime: 2024-04-28 21:08:40
 */
/* eslint-disable no-restricted-syntax */
/*
 * @Descripttion: Descripttion
 * @Author: LiLei
 * @Date: 2024-04-26 09:22:54
 * @LastEditors: LiLei
 * @LastEditTime: 2024-04-28 16:52:10
 */
import axios, { AxiosRequestConfig, AxiosResponse } from "axios";
import { Message, Modal } from "@arco-design/web-vue";
import { useUserStore } from "@/store";
import { RenderContent } from "@arco-design/web-vue/es/_utils/types";
import { getToken } from "@/utils/auth";
import { v4 as uuidv4 } from 'uuid';

let showMsg = true;

export interface HttpResponse<T = unknown> {
    status: number;
    msg: string;
    code: number;
    data: T;
}

// 配置请求路径和超时时间
// axios.defaults.baseURL = process.env.BASE_API

if (import.meta.env.VITE_API_BASE_URL) {
    axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL;
}

axios.defaults.timeout = 5000;

// 生成幂等令牌函数
const generateIdempotentToken = () => {
  return uuidv4();
};

// 请求拦截器
axios.interceptors.request.use(
    // @ts-ignore
    (config: AxiosRequestConfig) => {
        if (config.headers && getToken()) {
            config.headers.Authorization = `Bearer ${getToken()}`;
        }
        // 非GET请求添加幂等令牌
        if (config.method?.toUpperCase() !== 'GET') {
            // @ts-ignore
          config.headers['Idempotent-Token'] = generateIdempotentToken();
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// 响应拦截器
axios.interceptors.response.use(
    (response: AxiosResponse<HttpResponse>) => {
        const res: any = response.data;
        if (res.code !== 2000) {
            if (
                [601, 602].includes(res.code) &&
                response.config.url !== "/api/user/info" &&
                showMsg
            ) {
                showMsg = false;
                Modal.warning({
                    title: "确认注销",
                    content: res.data as RenderContent,
                    okText: "确定",
                    maskClosable: false,
                    async onOk() {
                        const userStore = useUserStore();
                        await userStore.clearCache();
                        showMsg = true;
                        window.location.reload();
                    },
                });
            } else if (showMsg) {
                let msg = "";
                if (typeof res.msg === "string") {
                    msg = res.msg;
                } else if (typeof res.msg === "object" && res.msg !== null) {
                    // 获取res.msg对象里面所有的值拼接起来
                    /* eslint-disable */
                    for (const key in res.msg) {
                        msg += res.msg[key];
                    }
                }
                Message.error({
                    content: msg || "Error",
                    duration: 5 * 1000,
                });
            }
            return Promise.reject(new Error(res.msg || "Error"));
        }
        return res;
    },
    (error) => {
        Message.error({
            content: "请求失败",
            duration: 5 * 1000,
        });
        return Promise.reject(error);
    }
);
