<template>
  <div class="user-page">
    <el-container>
      <!-- 侧边导航 -->
      <el-aside width="200px">
        <el-menu :default-active="activeMenu" router>
          <el-menu-item index="/user/orders">我的订单</el-menu-item>
          <el-menu-item index="/user/profile">账户设置</el-menu-item>
        </el-menu>
      </el-aside>

      <!-- 子路由出口 -->
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const activeMenu = computed(() => route.path)
</script>

<style scoped>
.user-page {
  padding: 20px;
}

.el-container {
  min-height: 60vh;
}
</style>
