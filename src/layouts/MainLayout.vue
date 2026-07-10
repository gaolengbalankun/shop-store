<template>
  <div class="main-layout">
    <!-- 顶部导航 -->
    <header class="main-header">
      <div class="header-left">
        <router-link to="/" class="logo">🛒 购物商城</router-link>
        <nav class="header-nav">
          <router-link to="/">首页</router-link>
        </nav>
      </div>
      <div class="header-right">
        <!-- 搜索栏 -->
        <el-input
          v-model="searchKeyword"
          placeholder="搜索商品"
          class="header-search"
          clearable
          @keyup.enter="handleSearch"
        />
        <!-- 购物车 -->
        <router-link to="/cart" class="cart-link">
          🛒 购物车
          <el-badge v-if="cartStore.totalCount" :value="cartStore.totalCount" class="cart-badge" />
        </router-link>
        <!-- 用户 -->
        <template v-if="userStore.isLoggedIn">
          <el-dropdown>
            <span class="user-link">{{ userStore.nickname || '用户' }}</span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="$router.push('/user/orders')">我的订单</el-dropdown-item>
                <el-dropdown-item @click="$router.push('/user/profile')">账户设置</el-dropdown-item>
                <el-dropdown-item divided @click="handleLogout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </template>
        <template v-else>
          <router-link to="/login">登录</router-link>
          <router-link to="/register">注册</router-link>
        </template>
      </div>
    </header>

    <!-- 页面主体 -->
    <main class="main-content">
      <router-view />
    </main>

    <!-- 底部 -->
    <footer class="main-footer">
      <p>&copy; {{ new Date().getFullYear() }} 购物商城 —— 三人前端协作开发</p>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { useCartStore } from '@/stores/cart'

const router = useRouter()
const userStore = useUserStore()
const cartStore = useCartStore()

const searchKeyword = ref('')

function handleSearch() {
  const kw = searchKeyword.value.trim()
  if (kw) {
    // TODO: 跳转到搜索/商品列表页，携带关键词
    router.push({ name: 'Home', query: { keyword: kw } })
  }
}

function handleLogout() {
  userStore.logout()
  ElMessage.success('已退出登录')
  router.push({ name: 'Home' })
}
</script>

<style scoped>
/* ========== 顶部导航 ========== */
.main-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  height: 60px;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 32px;
}

.logo {
  font-size: 20px;
  font-weight: 700;
  color: #409eff;
  text-decoration: none;
}

.header-nav a {
  text-decoration: none;
  color: #333;
  margin-right: 20px;
  font-size: 14px;
}
.header-nav a.router-link-exact-active {
  color: #409eff;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.header-search {
  width: 200px;
}

.cart-link {
  text-decoration: none;
  color: #333;
  font-size: 14px;
  position: relative;
}

.cart-badge {
  position: absolute;
  top: -8px;
  right: -18px;
}

.user-link {
  cursor: pointer;
  color: #409eff;
  font-size: 14px;
}

.header-right > a {
  text-decoration: none;
  color: #333;
  font-size: 14px;
}

/* ========== 主体 ========== */
.main-content {
  min-height: calc(100vh - 140px);
}

/* ========== 底部 ========== */
.main-footer {
  text-align: center;
  padding: 20px 0;
  background: #f5f5f5;
  color: #999;
  font-size: 13px;
}
</style>
