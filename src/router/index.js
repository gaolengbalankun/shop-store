import { createRouter, createWebHistory } from 'vue-router'

/**
 * 购物系统路由配置
 * 三人协作开发时各模块独立维护，在 children 中统一注册即可
 *
 * 命名规范：
 *   path: kebab-case
 *   name: PascalCase
 *   component: 懒加载
 *
 * MainLayout 作为外层布局（Header + Footer + router-view）
 */

const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('@/views/Home.vue'),
        meta: { title: '首页' },
      },
      {
        path: 'login',
        name: 'Login',
        component: () => import('@/views/Login.vue'),
        meta: { title: '登录', guest: true },
      },
      {
        path: 'register',
        name: 'Register',
        component: () => import('@/views/Register.vue'),
        meta: { title: '注册', guest: true },
      },
      {
        path: 'product/:id',
        name: 'ProductDetail',
        component: () => import('@/views/ProductDetail.vue'),
        meta: { title: '商品详情' },
      },
      {
        path: 'cart',
        name: 'Cart',
        component: () => import('@/views/Cart.vue'),
        meta: { title: '购物车', auth: true },
      },
      {
        path: 'user',
        name: 'User',
        component: () => import('@/views/User.vue'),
        meta: { title: '个人中心', auth: true },
        redirect: '/user/orders',
        children: [
          {
            path: 'orders',
            name: 'Orders',
            component: () => import('@/views/Orders.vue'),
            meta: { title: '我的订单', auth: true },
          },
          {
            path: 'profile',
            name: 'Profile',
            component: () => import('@/views/Profile.vue'),
            meta: { title: '账户设置', auth: true },
          },
        ],
      },
      {
        path: ':pathMatch(.*)*',
        name: 'NotFound',
        component: () => import('@/views/NotFound.vue'),
        meta: { title: '页面不存在' },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

/**
 * 全局前置守卫
 *   auth: true   → 需要登录，未登录跳 /login
 *   guest: true  → 仅游客可访问，已登录跳 /
 */
router.beforeEach((to, from, next) => {
  const token = sessionStorage.getItem('token')

  if (to.meta.auth && !token) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
  } else if (to.meta.guest && token) {
    next({ name: 'Home' })
  } else {
    next()
  }
})

// 动态修改页面标题
router.afterEach((to) => {
  const title = to.meta.title || '购物商城'
  document.title = typeof title === 'string' ? title : '购物商城'
})

export default router
