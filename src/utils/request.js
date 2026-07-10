import axios from 'axios'
import { handleError, handleResponseError } from './errorHandler'

//1. 创建新的axios实例，
const request = axios.create({
	// 超时时间 单位是ms，这里设置了30s的超时时间
	baseURL: import.meta.env.VITE_APP_BASE_API || 'http://localhost:8080/',
	timeout: 30 * 1000,
	withCredentials: true // 允许携带Cookie
})

// 获取Cookie的辅助函数
function getCookie(name) {
	const value = `; ${document.cookie}`;
	const parts = value.split(`; ${name}=`);
	if (parts.length === 2) return parts.pop().split(';').shift();
	return null;
}

// 请求拦截器（可添加 Token 和 CSRF Token）
request.interceptors.request.use(
	(config) => {
		console.log('========== 发送请求 ==========')
		console.log('请求时间:', new Date().toLocaleString())
		console.log('请求方法:', config.method?.toUpperCase())
		console.log('请求URL:', config.baseURL + config.url)
		console.log('请求参数:', config.params || config.data)
		console.log('请求头:', config.headers)
		console.log('==============================\n')

		// 从sessionStorage获取token
		const token = sessionStorage.getItem('token');
		if (token) {
			config.headers.Authorization = `Bearer ${token}`;
		}

		// 添加CSRF Token到请求头
		const csrfToken = getCookie('XSRF-TOKEN');
		if (csrfToken) {
			config.headers['X-XSRF-TOKEN'] = csrfToken;
		}
		return config;
	},
	(error) => {
		console.error('========== 请求发送失败 ==========')
		console.error('错误时间:', new Date().toLocaleString())
		console.error('错误信息:', error.message)
		console.error('==================================\n')
		return Promise.reject(error);
	}
);

// 3.响应拦截器
request.interceptors.response.use(
	response => {
		console.log('========== 收到响应 ==========')
		console.log('响应时间:', new Date().toLocaleString())
		console.log('响应URL:', response.config.url)
		console.log('响应状态码:', response.status)
		console.log('响应数据:', response.data)
		console.log('==============================\n')

		// 处理blob响应
		if (response.config.responseType === 'blob') {
			return response;
		}
		return handleResponseError(response);
	},
	error => handleError(error)
)


export default request;