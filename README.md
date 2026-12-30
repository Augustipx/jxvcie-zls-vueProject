# 校园党建学习平台

基于 Vue 3、Vite 和 TypeScript 实现的校园党建学习平台，使用 Vue Router、Vuex 和本地 JSON 数据完成页面展示与交互。

## 功能

- 首页展示党建轮播、常用入口、工作要闻、学习资料、基层动态和工作展示
- 党建列表页支持按要闻、学习、基层、简报分类筛选和关键词搜索
- 党建详情页根据文章 ID 展示标题、正文、作者、发布时间和阅读量
- 登录页支持本地账号验证，登录状态使用 `localStorage` 保存
- 个人中心展示用户信息、学习记录，并支持退出登录
- 未登录访问个人中心时，通过路由守卫跳转到登录页
- 提供加载动画和响应式布局，适配电脑和手机

## 技术栈

- Vue 3 组合式 API
- Vite
- TypeScript
- Vue Router
- Vuex
- CSS Grid、Flex 和媒体查询

## 运行项目

```sh
npm install
npm run dev
```

### 构建项目

```sh
npm run build
```

### 预览构建结果

```sh
npm run preview
```

## 演示账号

- `student / 123456`
- `party / 123456`

## 目录结构

```text
src/
├── assets/       全局样式
├── components/   公共组件
├── data/         本地 JSON 数据
├── router/       路由配置
├── store/        Vuex 状态管理
├── types/        TypeScript 类型
└── views/        页面组件
```
