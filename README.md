# 📚 2000 Core English Words - 背单词APP

一个简洁、现代化的英语单词学习网页应用，基于《2000 Core English Words 1》词汇表，帮助你轻松背单词！

## ✨ 特性

- 🎯 **16个学习单元** - 涵盖320个核心英语单词
- 🎲 **随机模式** - 随机选择10个单词进行练习
- 📊 **进度追踪** - 本地存储学习进度和统计数据
- 🎨 **现代UI设计** - 响应式设计，支持桌面和移动设备
- ✅ **选择题测验** - 每组10个单词，4选1的选择题形式
- 📝 **错题复习** - 自动记录错题并提供复习功能
- 💯 **实时反馈** - 答题后立即显示正确与否
- 🌈 **优雅动画** - 流畅的过渡效果和交互体验

## 🚀 快速开始

### 本地运行

1. 克隆或下载本项目
2. 用浏览器直接打开 `index.html` 文件即可运行
3. 无需任何服务器或构建工具！

### 在线体验

部署到 Vercel 后，可以直接访问在线版本。

## 📁 项目结构

```
vocab-app/
├── index.html          # 主HTML文件
├── data/
│   └── words.js        # 单词数据文件（320个单词）
├── js/
│   └── app.js          # 应用核心逻辑
├── styles/
│   └── main.css        # 样式文件
└── README.md           # 项目说明
```

## 🌐 部署到 Vercel

### 方法 1: 通过 Vercel CLI

1. 安装 Vercel CLI（如果还没安装）:
   ```bash
   npm install -g vercel
   ```

2. 在项目根目录运行:
   ```bash
   vercel
   ```

3. 按照提示完成部署

### 方法 2: 通过 Vercel 网站

1. 将项目推送到 GitHub
2. 访问 [vercel.com](https://vercel.com)
3. 点击 "Import Project"
4. 选择你的 GitHub 仓库
5. 点击 "Deploy" - Vercel 会自动检测并部署

### 方法 3: 通过 GitHub（推荐）

1. 在 GitHub 上创建新仓库
2. 将代码推送到 GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/你的用户名/vocab-app.git
   git push -u origin main
   ```

3. 在 Vercel 中连接你的 GitHub 账号并导入仓库
4. Vercel 会自动部署，以后每次推送代码都会自动重新部署

## 🎮 使用说明

### 选择学习模式

1. **按单元学习**: 点击 Unit 1-16 任意单元，学习该单元的10个单词
2. **随机学习**: 点击"随机10个单词"按钮，从全部320个单词中随机抽取

### 答题

- 看到单词后，从4个选项中选择正确的定义
- 选对：绿色提示，自动进入下一题
- 选错：红色提示，同时显示正确答案
- 跳过：点击"跳过"按钮跳过当前单词（计入错题）

### 查看结果

- 完成10题后自动显示结果
- 查看本次得分和正确率
- 如有错题，可以点击"复习错题"查看详细信息

### 进度追踪

- 应用自动保存你的学习进度
- 顶部显示已完成单元数、当前得分和正确率
- 进度条显示当前测验进度

## 🛠️ 技术栈

- **纯HTML/CSS/JavaScript** - 无需框架或构建工具
- **LocalStorage** - 本地存储学习进度
- **CSS Grid & Flexbox** - 响应式布局
- **CSS Animations** - 流畅的动画效果

## 📱 浏览器支持

- ✅ Chrome (推荐)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ 移动端浏览器

## 📝 单词来源

本应用基于《2000 Core English Words 1》教材，包含16个单元共320个核心英语单词，涵盖以下主题：

- Unit 1-2: 身体与健康
- Unit 3-4: 运动与活动
- Unit 5-7: 家居与建筑
- Unit 8-9: 食物与烹饪
- Unit 10-11: 购物
- Unit 12-13: 衣物与配饰
- Unit 14-15: 音乐与娱乐
- Unit 16: 自然

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可

MIT License

## 👨‍💻 作者

Made with ❤️ by Claude Code

---

## 🔄 更新日志

### v1.0.0 (2026-01-15)
- 首次发布
- 支持16个单元共320个单词
- 选择题测验功能
- 错题复习功能
- 进度追踪
- 响应式设计
