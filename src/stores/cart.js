import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

/**
 * 购物车状态管理
 *
 * 商品项结构：
 * {
 *   id,           // 商品 ID
 *   name,         // 商品名称
 *   price,        // 单价
 *   image,        // 主图
 *   count,        // 数量
 *   checked,      // 是否选中
 *   stock,        // 库存（用于上限校验）
 * }
 */
export const useCartStore = defineStore('cart', () => {
  // 从 localStorage 恢复购物车
  const items = ref(JSON.parse(localStorage.getItem('cart') || '[]'))

  // ---- 计算属性 ----
  const totalCount = computed(() => items.value.reduce((sum, i) => sum + i.count, 0))
  const checkedItems = computed(() => items.value.filter((i) => i.checked))
  const checkedCount = computed(() => checkedItems.value.reduce((sum, i) => sum + i.count, 0))
  const totalPrice = computed(() =>
    checkedItems.value.reduce((sum, i) => sum + i.price * i.count, 0)
  )

  // ---- 持久化 ----
  function save() {
    localStorage.setItem('cart', JSON.stringify(items.value))
  }

  // ---- 方法 ----
  function add(item) {
    const exist = items.value.find((i) => i.id === item.id)
    if (exist) {
      exist.count += item.count || 1
    } else {
      items.value.push({ ...item, count: item.count || 1, checked: true })
    }
    save()
  }

  function remove(id) {
    items.value = items.value.filter((i) => i.id !== id)
    save()
  }

  function updateCount(id, count) {
    const item = items.value.find((i) => i.id === id)
    if (item) {
      item.count = Math.max(1, Math.min(count, item.stock || 999))
      save()
    }
  }

  function toggleCheck(id) {
    const item = items.value.find((i) => i.id === id)
    if (item) {
      item.checked = !item.checked
      save()
    }
  }

  function toggleCheckAll(checked) {
    items.value.forEach((i) => (i.checked = checked))
    save()
  }

  function clear() {
    items.value = []
    save()
  }

  // 移除已选中的（下单后调用）
  function removeChecked() {
    items.value = items.value.filter((i) => !i.checked)
    save()
  }

  return {
    items,
    totalCount,
    checkedItems,
    checkedCount,
    totalPrice,
    add,
    remove,
    updateCount,
    toggleCheck,
    toggleCheckAll,
    clear,
    removeChecked,
  }
})
