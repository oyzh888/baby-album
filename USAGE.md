# Baby Album 使用指南

## 🚀 快速启动

### 方式一：一键启动（推荐）
```bash
./start.sh
```

### 方式二：手动启动
```bash
# 确保使用 Node 24+
export PATH="$HOME/.nvm/versions/node/v24.14.1/bin:$PATH"

# 启动服务（会 serve 前端静态文件）
npm start
```

## 🌐 访问地址

- **外网访问**: https://pluto-prod-zouyang-steve-train-1-0-41011.or2.colligo.dev
- **本地访问**: http://localhost:41011

## 📱 使用流程

1. **输入宝宝信息**
   - 填写宝宝名字
   - 选择出生日期
   - 点击"开始整理照片"

2. **上传照片**
   - 拖拽或点击上传 8-20 张照片
   - 或点击"体验 Demo"快速体验（无需真实照片）

3. **查看 AI 整理结果**
   - 自动按年龄节点和场景分组
   - 每张照片显示宝宝年龄和 caption
   - 相册分类：100天纪念、生日派对、日常成长等

4. **生成成长纪念卡**
   - 精美的成长纪念卡设计
   - 包含宝宝信息、照片拼图、重要里程碑
   - 点击"截图保存"或使用手机截图功能分享

## 🎨 设计特色

- 温暖柔和的配色（淡粉、奶油色、天空蓝）
- 圆角卡片设计，柔和阴影
- 可爱的 emoji 和动画效果
- 完全响应式，移动优先
- 精美的成长纪念卡（可截图分享）

## 🛠️ 开发

### 开发模式（前后端同时启动）
```bash
npm run dev
```
- 前端: http://localhost:3000 (Vite HMR)
- 后端: http://localhost:41011

### 构建生产版本
```bash
npm run build
```

## 📂 项目结构

```
baby-album/
├── client/              # React 前端
│   ├── src/
│   │   ├── pages/       # 4个页面
│   │   ├── App.jsx
│   │   └── index.css
│   └── dist/            # 构建产物
├── server/              # Express 后端
│   └── src/
├── package.json         # Monorepo 配置
└── start.sh             # 启动脚本
```

## 🔧 停止服务

```bash
# 查找进程
ps aux | grep "node src/index.js"

# 停止
kill $(cat server/baby-album.pid)
```

## 💡 提示

- Demo 模式使用 SVG 占位图，无需真实照片即可体验完整流程
- 上传真实照片时，支持拖拽或点击选择
- 成长纪念卡建议使用手机截图功能保存后分享
