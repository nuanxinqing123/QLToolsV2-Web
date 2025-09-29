/*
 * @Descripttion: Descripttion
 * @Author: LiLei
 * @Date: 2024-04-26 09:22:54
 * @LastEditors: LiLei
 * @LastEditTime: 2024-05-11 18:19:56
 */
import axios from "axios";

// 查询面板
export function queryVariableList(data: any) {
    return axios.get("/api/admin/panel/list", { params: data });
}

// 新增面板
export function addVariable(data: any) {
    return axios.post("/api/admin/panel/add", data);
}

// 编辑面板
export function editVariable(data: any) {
    return axios.put("/api/admin/panel/update", data);
}

// 删除面板
export function deleteVariable(data: any) {
    return axios.delete("/api/admin/panel/delete", { data });
}

// 批量启用
export function batchOperation(data: any) {
    return axios.put("/api/admin/panel/batch/operation", data);
}

// 全部面板

export function queryAllVariableList() {
    return axios.get("/api/admin/panel/all/list");
}


// 刷新token
export function refreshToken() {
    return axios.post("/api/admin/panel/refresh");
}