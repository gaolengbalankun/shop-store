<template>
  <div class="profile-page">
    <h2>账户设置</h2>
    <p>用户昵称：{{ userStore.nickname || '未设置' }}</p>
    <el-button type="danger" @click="handleLogout">退出登录</el-button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ElButton, ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

function handleLogout() {
  userStore.logout()
  ElMessage.success('已退出登录')
  router.push({ name: 'Home' })
}
</script>

<style scoped>
.profile-page {
  padding: 20px;
}
</style>
