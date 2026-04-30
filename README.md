# 🍼 Baby Album — 宝宝成长相册

AI 自动整理宝宝照片，按年龄和场景分组，生成成长纪念卡。

## MVP 功能

1. 输入宝宝出生日期
2. 上传 8-20 张照片
3. 自动读取 EXIF 拍摄时间，计算宝宝当时年龄
4. AI 识别场景标签（demo 阶段用 mock）
5. 自动分组到相册（100天纪念、生日回忆、日常成长…）
6. 生成可分享的成长纪念卡

## 技术栈

- **前端**: Expo / React Native
- **后端**: Node.js Express
- **存储**: 本地 JSON（MVP 阶段）
- **图像识别**: Mock 标签 → Apple Vision / ML Kit → OpenAI/Qwen-VL

## 核心数据结构

```json
{
  "photoId": "p001",
  "takenAt": "2026-04-29",
  "babyAgeDays": 100,
  "babyAgeLabel": "100天",
  "scene": "birthday",
  "tags": ["宝宝", "蛋糕", "家庭", "笑容"],
  "album": "100天纪念",
  "caption": "宝宝100天啦，留下这个开心的瞬间。"
}
```

## 自动分组规则

**年龄节点优先**: 30天、100天、6个月、1岁
**事件场景其次**: birthday、eating、sleep、outing、family
**兜底**: 日常成长

## 页面

1. 出生日期输入页
2. 上传照片页
3. AI 整理结果页
4. 分享卡片 / 成长相册页

## Quick Start

```bash
# 后端
cd server && npm install && npm run dev

# 前端
cd client && npx expo start
```

## License

MIT
