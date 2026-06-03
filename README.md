# 🎮 2048 游戏

一个使用 React + TypeScript + Vite 构建的经典 2048 游戏。

## ✨ 功能特性

### 游戏核心
- 🎯 经典 2048 游戏玩法
- ⌨️ 支持键盘操作（方向键/WASD）
- 📱 支持触屏滑动操作
- 🖱️ 支持鼠标滚轮操作

### 游戏控制
- ⏸️ 暂停/继续游戏
- 🔄 重新开始游戏
- 🎚️ 难度选择（简单/普通/困难）

### 数据统计
- 📊 实时分数显示
- 🏆 最高分本地保存
- 📈 本地排行榜系统

### 成就系统
- 🏅 多种成就可解锁
- 🎨 成就展示界面
- 💾 成就进度保存

### 分享功能
- 📤 复制分享文本
- 📋 一键复制到剪贴板

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 部署到 GitHub Pages

```bash
npm run deploy
```

## 🎮 游戏说明

### 目标
通过滑动合并相同数字的方块，最终合成 **2048** 方块即可获胜！

### 操作方式
- **键盘**: 使用方向键 ↑↓←→ 或 WASD
- **触屏**: 在游戏区域滑动手指
- **鼠标**: 使用鼠标滚轮上下滑动
- **暂停**: 按 ESC 键或点击暂停按钮

### 计分规则
每次合并方块，得分会增加合并后的数值。例如：两个 2 合并成 4，得 4 分。

## 🛠️ 技术栈

- **框架**: React 18
- **语言**: TypeScript
- **构建工具**: Vite
- **样式**: CSS3

## 📁 项目结构

```
src/
├── components/          # 组件目录
│   ├── Achievements.tsx    # 成就系统组件
│   ├── GameBoard.tsx       # 游戏面板组件
│   ├── GameControls.tsx    # 游戏控制组件
│   ├── GameOverModal.tsx   # 游戏结束弹窗
│   ├── Leaderboard.tsx     # 排行榜组件
│   ├── LoadingScreen.tsx   # 加载画面组件
│   ├── ScoreBoard.tsx      # 分数面板组件
│   ├── ShareModal.tsx      # 分享弹窗组件
│   └── Tutorial.tsx        # 游戏说明组件
├── hooks/               # 自定义 Hooks
│   └── useGame.ts          # 游戏逻辑 Hook
├── utils/               # 工具函数
│   └── gameLogic.ts        # 游戏核心逻辑
├── App.tsx              # 主应用组件
├── App.css              # 应用样式
├── index.css            # 全局样式
└── main.tsx             # 入口文件
```

## 📱 响应式设计

支持桌面端和移动端访问，布局自适应不同屏幕尺寸。

## 📄 许可证

MIT License

## 🤝 作者

- **作者**: 2048 Game Developer
- **项目**: 经典小游戏复刻项目
