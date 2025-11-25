# 电商平台商品列表页开发文档

本项目是一个基于 Vue 3 生态的电商商品列表页，实现了商品展示、筛选、排序、分页以及状态管理功能。

## 1. 项目概述

- **核心任务**：开发一个具备商品筛选、排序及分页功能的商品列表页。
- **技术栈**：Vue 3 (Composition API) + Vite + TypeScript + Ant Design Vue + Pinia。

## 2. 功能特性

- **商品展示**：
    - 以网格形式展示商品卡片。
    - 每个商品包含：图片、名称（Product-{id}）、价格、分类、日期。
    - 商品图片为本地生成的 SVG 矢量图，根据分类和 ID 具有不同的形状和颜色组合。
- **筛选功能**：
    - 支持按分类筛选：Electronics (电子产品), Clothing (服装), Books (书籍), Sports (运动)。
    - 侧边栏/顶部筛选器组件。
- **排序功能**：
    - 价格：从低到高、从高到低。
    - 日期：最新上架。
    - 默认排序。
- **分页功能**：
    - 前端模拟分页逻辑。
    - 每页显示 12 个商品。
    - 支持页码切换。
- **状态管理**：
    - 使用 Pinia 管理全局状态（商品列表、加载状态、筛选条件、排序条件、分页信息）。

## 3. 技术选型

| 模块 | 技术 | 说明 |
| --- | --- | --- |
| **框架** | Vue 3 | 使用 Composition API `<script setup>` 语法。 |
| **构建工具** | Vite | 极速的开发服务器和构建工具。 |
| **语言** | TypeScript | 提供静态类型检查，增强代码健壮性。 |
| **UI 组件库** | Ant Design Vue | 企业级 UI 组件库，用于布局、卡片、表单、分页等。 |
| **状态管理** | Pinia | Vue 官方推荐的状态管理库，替代 Vuex。 |
| **HTTP 请求** | 模拟 (Mock) | 使用 `setTimeout` 模拟异步 API 请求延迟。 |

## 4. 项目结构

```
src/
├── assets/              # 静态资源
├── components/          # Vue 组件
│   ├── ProductFilter.vue  # 侧边栏筛选组件
│   ├── ProductList.vue    # 商品列表及分页组件
│   └── ProductSort.vue    # 排序控制组件
├── services/            # 服务层
│   └── mockData.ts        # 模拟数据生成及 API 模拟函数
├── stores/              # Pinia 状态仓库
│   └── productStore.ts    # 商品模块状态管理
├── App.vue              # 根组件 (布局入口)
├── main.ts              # 应用入口 (插件注册)
└── style.css            # 全局样式
public/
└── images/
    └── products/        # 生成的商品 SVG 图片 (1.svg - 30.svg)
```

## 5. 核心实现细节

### 5.1 模拟数据 (Mock Data)
- 文件：`src/services/mockData.ts`
- 逻辑：
    - `generateProducts(30)`：生成 30 条模拟商品数据。
    - 商品名称格式统一为 `Product-{id}`。
    - 图片路径指向 `public/images/products/{id}.svg`。
    - `fetchProducts` 函数模拟后端接口，接收分页、筛选、排序参数，在本地进行数据处理后返回结果，并人为增加 500ms 延迟以模拟网络请求。

### 5.2 状态管理 (Pinia)
- 文件：`src/stores/productStore.ts`
- Store ID: `product`
- State:
    - `products`: 当前页显示的商品列表。
    - `loading`: 加载状态 (boolean)。
    - `total`: 商品总数 (用于分页)。
    - `currentPage`: 当前页码。
    - `pageSize`: 每页数量 (12)。
    - `filterCategory`: 当前选中的分类。
    - `sortOption`: 当前排序方式。
- Actions:
    - `loadProducts()`: 核心 Action，读取 State 中的参数调用 `fetchProducts`，并更新 State。
    - `setPage()`, `setCategory()`, `setSort()`: 修改对应状态并重新触发加载。

### 5.3 图片资源
- 图片为预生成的 SVG 文件，存放在 `public/images/products/`。
- 不同分类对应不同的 SVG 形状（如 Electronics 为设备形状，Clothing 为衣服形状等）。
- 每个商品的 SVG 颜色根据 ID 动态生成，确保视觉上的多样性。

## 6. 运行指南

### 安装依赖
```bash
npm install
```

### 启动开发环境
```bash
npm run dev
```
访问地址：`http://localhost:5173`

### 构建生产版本
```bash
npm run build
```

## 7. 扩展与优化
- **用户体验**：添加了加载 Loading 状态 (`a-spin`)，防止数据加载时的页面闪烁。
- **响应式布局**：使用 Ant Design 的 Grid 系统 (`a-row`, `a-col`) 实现响应式设计，适配不同屏幕尺寸。

