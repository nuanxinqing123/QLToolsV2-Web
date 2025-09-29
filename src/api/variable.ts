/*
 * @Descripttion: Descripttion
 * @Author: LiLei
 * @Date: 2024-04-28 17:33:31
 * @LastEditors: LiLei
 * @LastEditTime: 2024-04-28 17:37:34
 */
import axios from "axios";

export interface PolicyRecord {
    id: string;
    number: number;
    name: string;
    contentType: "img" | "horizontalVideo" | "verticalVideo";
    filterType: "artificial" | "rules";
    count: number;
    status: "online" | "offline";
    createdTime: string;
}
export interface PolicyParams extends Partial<PolicyRecord> {
    current: number;
    pageSize: number;
}
// 查询变量
export function queryVariableList(data: any) {
    return axios.get("/api/admin/env/list", { params: data });
}

// 新增变量
export function addVariable(data: any) {
    return axios.post("/api/admin/env/add", data);
}

// 编辑变量
export function editVariable(data: any) {
    return axios.put("/api/admin/env/update", data);
}

// 删除变量
export function deleteVariable(data: any) {
    return axios.delete("/api/admin/env/delete", { data });
}

// 批量启用
export function batchOperation(data: any) {
    return axios.put("/api/admin/env/batch/operation", data);
}

// 绑定面板

export function bindPanel(data: any) {
    return axios.put("/api/admin/env/bind/panel", data);
}

// 刷新缓存
export function refreshCache() {
    return axios.post("/api/admin/env/refresh");
}