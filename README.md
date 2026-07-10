# 🛒 Shop Store - 购物商城前端

Vue 3 + Vite 构建的购物系统前端，三人协作开发。

## 技术栈

- **Vue 3** — Composition API + `<script setup>`
- **Vite** — 开发与构建
- **Vue Router 4** — 路由管理（含登录守卫）
- **Pinia** — 状态管理（用户 + 购物车）
- **Element Plus** — UI 组件库
- **Axios** — HTTP 请求封装

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 目录结构

```
src/
├── main.js              # 入口：挂载 Pinia / Router / ElementPlus
├── App.vue              # 根组件（router-view 出口）
├── style.css            # 全局样式
├── router/index.js      # 路由表 + 守卫
├── stores/              # Pinia 状态管理
│   ├── user.js          # 用户登录态
│   └── cart.js          # 购物车（localStorage 持久化）
├── layouts/
│   └── MainLayout.vue   # 全局布局（Header + router-view + Footer）
├── views/               # 页面组件
│   ├── Home.vue         # 首页 / 商品列表
│   ├── Login.vue        # 登录
│   ├── Register.vue     # 注册
│   ├── ProductDetail.vue# 商品详情
│   ├── Cart.vue         # 购物车
│   ├── User.vue         # 个人中心（含子路由）
│   ├── Orders.vue       # 我的订单
│   ├── Profile.vue      # 账户设置
│   └── NotFound.vue     # 404
└── utils/               # 工具函数
    ├── request.js       # Axios 封装 + 拦截器
    ├── errorHandler.js  # 统一错误处理
    ├── utils.js         # 通用工具
    └── imageUtils.js    # 图片处理
```

## 路由

| 路径 | 页面 | 权限 |
|---|---|---|
| `/` | 首页 | 公开 |
| `/login` | 登录 | 仅游客 |
| `/register` | 注册 | 仅游客 |
| `/product/:id` | 商品详情 | 公开 |
| `/cart` | 购物车 | 需登录 |
| `/user/orders` | 我的订单 | 需登录 |
| `/user/profile` | 账户设置 | 需登录 |

## 分工建议

- **商品模块**：`Home` / `ProductDetail` / 搜索与分类
- **用户模块**：`Login` / `Register` / `User` / `Orders` / `Profile`
- **购物车与下单**：`Cart` / 结算页 / 下单流程
