<template>
  <div class="cart-page">
    <h1>购物车</h1>
    <el-empty v-if="!cartStore.items.length" description="购物车是空的">
      <el-button type="primary" @click="$router.push({ name: 'Home' })">去逛逛</el-button>
    </el-empty>
  </div>
</template>

<script setup>
import { ElEmpty, ElButton } from 'element-plus'
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()
</script>

<style scoped>
.cart-page {
  padding: 20px;
}
</style>
