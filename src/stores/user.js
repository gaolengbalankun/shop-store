import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

/**
 * 用户状态管理
 * 管理登录态、用户信息、token
 */
export const useUserStore = defineStore('user', () => {
  // ---- 状态 ----
  const token = ref(sessionStorage.getItem('token') || '')
  const userInfo = ref(JSON.parse(sessionStorage.getItem('userInfo') || 'null'))

  // ---- 计算属性 ----
  const isLoggedIn = computed(() => !!token.value)
  const nickname = computed(() => userInfo.value?.nickname || userInfo.value?.username || '')

  // ---- 方法 ----
  function setToken(val) {
    token.value = val
    sessionStorage.setItem('token', val)
  }

  function setUserInfo(info) {
    userInfo.value = info
    sessionStorage.setItem('userInfo', JSON.stringify(info))
  }

  function login(data) {
    setToken(data.token)
    setUserInfo(data.userInfo || data)
  }

  function logout() {
    token.value = ''
    userInfo.value = null
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('userInfo')
  }

  return { token, userInfo, isLoggedIn, nickname, setToken, setUserInfo, login, logout }
})
