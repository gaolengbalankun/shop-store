import { ElMessage } from 'element-plus'

/**
 * 错误码映射
 */
const ERROR_CODE_MAP = {
  400: '请求参数错误',
  401: '未授权，请重新登录',
  403: '拒绝访问',
  404: '请求的资源不存在',
  429: '访问过于频繁，请稍后再试',
  500: '服务器内部错误',
  501: '服务未实现',
  502: '网关错误',
  503: '服务不可用',
  504: '网关超时'
}

/**
 * 统一错误处理函数
 * @param {Error} error 错误对象
 * @returns {Promise<Error>} 返回拒绝的Promise
 */
export const handleError = (error) => {
  console.error('========== 请求错误 ==========')
  console.error('错误时间:', new Date().toLocaleString())
  console.error('错误类型:', error.name)
  console.error('错误信息:', error.message)

  let message = '未知错误'

  if (error && error.response) {
    // 服务器返回的错误
    const status = error.response.status
    const data = error.response.data
    message = ERROR_CODE_MAP[status] || `请求失败 (${status})`

    console.error('HTTP状态码:', status)
    console.error('响应数据:', data)
    console.error('响应头:', error.response.headers)

    // 特殊处理 401
    if (status === 401) {
      // 清除sessionStorage中的token
      sessionStorage.removeItem('token');
      message = '登录已过期，请重新登录'
      window.location.href = '/'
    }
  } else if (error && error.request) {
    // 请求发送但没有收到响应
    message = '网络错误，请检查网络连接'
    console.error('请求已发送但未收到响应:', error.request)
  } else {
    // 其他错误
    message = error.message || '未知错误'
    console.error('错误堆栈:', error.stack)
  }

  console.error('========== 错误处理完成 ==========\n')

  ElMessage.error(message)
  return Promise.reject(error)
}

/**
 * 处理API响应错误
 * @param {Object} response 响应对象
 * @returns {Promise<Error>} 返回拒绝的Promise
 */
export const handleResponseError = (response) => {
  if (response && response.data && response.data.code !== 200) {
    const message = response.data.message || '请求失败'
    const code = response.data.code

    console.error('========== API响应错误 ==========')
    console.error('错误时间:', new Date().toLocaleString())
    console.error('错误码:', code)
    console.error('错误信息:', message)
    console.error('完整响应数据:', response.data)
    console.error('========== 错误处理完成 ==========\n')

    ElMessage.error(message)
    return Promise.reject(new Error(message))
  }
  return response.data
}