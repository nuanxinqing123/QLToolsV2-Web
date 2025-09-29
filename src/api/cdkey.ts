/*
 * @Descripttion: Descripttion
 * @Author: LiLei
 * @Date: 2024-04-26 09:22:54
 * @LastEditors: LiLei
 * @LastEditTime: 2024-04-26 17:27:00
 */
import axios from 'axios';

// 查询卡密
export function queryVariableList(data: any) {
    return axios.get('/api/admin/cdk/list', { params: data });
}

// 新增卡密
export function addVariable(data: any) {
    return axios.post('/api/admin/cdk/add', data);
}

// 编辑卡密
export function editVariable(data: any) {
    return axios.put('/api/admin/cdk/update', data);
}

// 删除卡密
export function deleteVariable(data: any) {
    return axios.delete('/api/admin/cdk/delete', { data });
}

// 批量启用
export function batchOperation(data: any) {
    return axios.put('/api/admin/cdk/batch/operation', data);
}

// 批量添加
export function batchAdd(data: any) {
    return axios.post('/api/admin/cdk/batch/add', data);
}
