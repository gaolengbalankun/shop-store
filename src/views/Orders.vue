<template>
  <div class="orders-page">
    <h2>我的订单</h2>
    <el-empty v-if="!orders.length" description="暂无订单" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElEmpty } from 'element-plus'
import request from '@/utils/request'

const orders = ref([])

onMounted(async () => {
  try {
    const res = await request.get('/api/orders')
    orders.value = res.data || []
  } catch {
    // 错误已在 errorHandler 中处理
  }
})
</script>

<style scoped>
.orders-page {
  padding: 20px;
}
</style>
