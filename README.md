# 减脂记录 - 个人减脂能量记录 PWA

个人减脂能量记录工具，PWA 网页应用，可添加到 iPhone 主屏幕使用。

## 功能

- 创建个人角色档案，自动计算基础代谢 (BMR)
- 每日记录食物摄入热量（含内置 80+ 中国常见食物库，支持模糊搜索）
- 每日记录运动消耗热量
- 自动计算每日净能量：摄入 - 运动 - BMR
- 历史记录查看
- 所有数据保存在本地 IndexedDB，无需账号

## 本地运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 部署到 GitHub Pages

```bash
npm run build
# 将 dist/ 目录的内容部署到 GitHub Pages
# 例如使用 gh-pages 工具:
npx gh-pages -d dist
```

## 添加到 iPhone 主屏幕

1. 在 Safari 中打开应用地址
2. 点击底部分享按钮（方框箭头图标）
3. 向下滑动，选择"添加到主屏幕"
4. 点击右上角"添加"

## 技术栈

- React 18 + TypeScript
- Vite 6
- IndexedDB (via idb)
- PWA (via vite-plugin-pwa)
- 纯 CSS，移动端优先

## 数据说明

所有数据仅保存在浏览器本地 IndexedDB 中：
- 角色档案
- 饮食记录
- 运动记录

清空浏览器数据或点击"清空所有数据"会删除全部记录。
