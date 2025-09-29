/*
 * @Descripttion: Descripttion
 * @Author: LiLei
 * @Date: 2024-04-26 09:22:54
 * @LastEditors: LiLei
 * @LastEditTime: 2024-05-11 17:55:20
 */
import axios from "axios";

// 在线服务
export function onlineService(data: any) {
    return axios.get("/api/online/service", { params: data });
}

// 提交服务

export function submitService(data: any) {
    return axios.post("/api/submit/service", data);
}
