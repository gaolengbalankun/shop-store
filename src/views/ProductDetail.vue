<template>
  <div class="product-detail-page">
    <h1>商品详情</h1>
    <p>商品 ID: {{ $route.params.id }}</p>
    <el-empty v-if="!product" description="商品不存在" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ElEmpty } from 'element-plus'
import request from '@/utils/request'

const route = useRoute()
const product = ref(null)

onMounted(async () => {
  try {
    const res = await request.get(`/api/product/${route.params.id}`)
    product.value = res.data
  } catch {
    // 错误已在 errorHandler 中处理
  }
})
</script>

<style scoped>
.product-detail-page {
  padding: 20px;
}
</style>
