import axios from 'axios'

// 提交服务
export const submitService = (params:any) => {
  return axios.post('/api/submit/service', params)
}

// 在线服务

export function onlineService(params:any) {
  return axios.get('/api/online/service', { params: params })
}