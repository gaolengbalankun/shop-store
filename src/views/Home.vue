<template>
  <div class="home-page">
    <h1>首页 - 商品列表</h1>
    <p>这里是商品展示区域，可添加搜索栏、分类筛选、商品卡片等。</p>
    <el-empty v-if="!products.length" description="暂无商品数据" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElEmpty } from 'element-plus'

const products = ref([])

onMounted(() => {
  // TODO: 调用 API 获取商品列表
})
</script>

<style scoped>
.home-page {
  padding: 20px;
}
</style>
