# Vue Cropper 最佳实践 🌟

> 一个基于 vue-cropper 的实用图片裁剪解决方案，简单易用，功能强大！

## 简介 💡

这是一个使用 Vue 3 + TypeScript + Vite 构建的图片裁剪示例项目，展示了如何在实际项目中集成和使用 vue-cropper 组件。

项目演示了完整的图片上传、编辑和保存流程，帮助开发者快速掌握 vue-cropper 的核心用法。

## 功能特性 🚀

- 🖼️ 图片上传与预览
- ✂️ 图片裁剪功能
- 🔧 图片编辑工具（旋转、缩放）
- 🎨 美观的 UI 设计（基于 Ant Design Vue）
- ⚡ 基于 Vite 构建，极速开发体验

## 技术栈 🛠️

- [Vue 3](https://v3.vuejs.org/) - 渐进式 JavaScript 框架
- [TypeScript](https://www.typescriptlang.org/) - JavaScript 的超集，添加静态类型定义
- [Vite](https://vitejs.dev/) - 下一代前端构建工具
- [vue-cropper](https://github.com/xyxiao001/vue-cropper) - Vue 图片裁剪插件
- [Ant Design Vue](https://www.antdv.com/) - Vue 版本的 Ant Design 组件库

## 项目结构 📁

```
src/
├── components/
│   ├── ImageCropper.vue     # 图片裁剪组件
│   └── PictureUpload.vue    # 图片上传组件
├── utils/
│   └── mockApi.ts          # 模拟 API 接口
├── App.vue                 # 主应用组件
├── main.ts                 # 应用入口文件
└── style.css               # 全局样式
```

## 核心组件详解 🔍

### 1. PictureUpload.vue - 图片上传组件

负责处理图片上传和预览功能：

- 支持拖拽上传和点击上传
- 图片格式校验（jpg/png）
- 图片大小限制（小于6MB）
- 图片预览展示

### 2. ImageCropper.vue - 图片裁剪组件

基于 vue-cropper 实现的核心裁剪功能：

- 图片裁剪区域
- 旋转功能（左旋/右旋）
- 缩放功能（放大/缩小）
- 裁剪结果确认与上传

## 安装与运行 ▶️

确保已安装 Node.js 和 yarn

```bash
# 安装依赖
yarn install

# 启动开发服务器
yarn dev

# 构建生产版本
yarn build
```

## 核心方法说明 📚

### ImageCropper.vue 中的关键方法

| 方法名 | 描述 |
|--------|------|
| `openModal()` | 打开裁剪弹窗 |
| `closeModal()` | 关闭裁剪弹窗 |
| `rotateLeft()` | 向左旋转图片 |
| `rotateRight()` | 向右旋转图片 |
| `changeScale(num)` | 缩放图片（num>0 放大，num<0 缩小）|
| `handleConfirm()` | 确认裁剪并上传结果 |

### PictureUpload.vue 中的关键方法

| 方法名 | 描述 |
|--------|------|
| `handleUpload()` | 处理图片上传逻辑 |
| `beforeUpload()` | 上传前验证图片格式和大小 |

## 使用示例 📖

在你的项目中使用 ImageCropper 组件：

```vue
<template>
  <ImageCropper 
    ref="imageCropperRef" 
    :imageUrl="picture" 
    :onSuccess="onSuccess" />
</template>

<script setup>
import ImageCropper from './components/ImageCropper.vue'

const imageCropperRef = ref()

const doEditPicture = () => {
  imageCropperRef.value?.openModal()
}
</script>
```

## 许可证 📄

MIT License

---

如果你喜欢这个项目，欢迎 ⭐ Star ⭐ 支持我们！
