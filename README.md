# 🍼 Baby Album — 宝宝成长相册

AI 自动整理宝宝照片，按年龄和场景分组，生成成长纪念卡。

## ✨ MVP 功能

1. 🎉 输入宝宝名字和出生日期
2. 📸 上传照片或体验 Demo
3. 🤖 AI 自动识别场景、计算年龄、智能分组
4. 📚 按相册展示（100天纪念、生日派对、日常成长等）
5. 🎨 生成精美成长纪念卡，可截图分享

## 🎯 技术栈

- **前端**: React 18 + Vite + TailwindCSS
- **后端**: Node.js Express
- **UI 设计**: 温暖母婴风格，柔和色调，圆角卡片
- **Demo 模式**: 内置 SVG 占位图，无需真实上传即可体验

## 🚀 Quick Start

### 安装依赖
```bash
npm install
```

### 开发模式（前后端同时启动）
```bash
npm run dev
```
- 前端: http://localhost:3000
- 后端: http://localhost:3001

### 生产部署
```bash
# 1. 构建前端
npm run build

# 2. 启动服务（会 serve 前端静态文件）
npm start
```
访问 http://localhost:3001 即可使用完整应用。

## 📁 项目结构

```
baby-album/
├── client/           # React 前端
│   ├── src/
│   │   ├── pages/    # 4个页面：欢迎、上传、结果、分享卡
│   │   ├── App.jsx
│   │   └── index.css # TailwindCSS 样式
│   └── public/
│       └── demo/     # Demo 占位图（SVG）
├── server/           # Express 后端
│   └── src/
│       ├── index.js
│       └── routes/
└── package.json      # Monorepo 根配置
```

## 🎨 设计特色

- 💝 温暖柔和的配色（淡粉、奶油色、天空蓝）
- 🎯 圆角卡片设计，柔和阴影
- 📱 移动优先，完全响应式
- ✨ 可爱的 emoji 和动画效果
- 🎁 精美的成长纪念卡（可截图分享）

## 🧪 体验 Demo

点击"体验 Demo"按钮，使用内置的 SVG 占位图快速体验完整流程，无需上传真实照片。

## License

MIT
