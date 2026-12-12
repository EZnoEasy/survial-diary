# 蛮荒日记 — 网页版生存游戏

基于《蛮荒日记》APK 复刻的浏览器生存游戏 MVP：管理饥饿、口渴、体温与健康，采集资源、制作工具、探索地图。原生 HTML/CSS/JavaScript 实现，零构建、零依赖。

![license](https://img.shields.io/badge/license-MIT-green)
![stack](https://img.shields.io/badge/stack-vanilla%20JS-orange)

## 为什么做这个项目

这是一次完整的「从零复刻一个游戏 MVP」练习：把一个 APK 里的核心玩法抽象成数据模型与状态机，再在浏览器里用原生技术栈重建 UI 与交互。不依赖任何框架，重点在状态管理与模块化组织。

## 技术结构

| 模块 | 职责 |
|---|---|
| `js/constants.js` | 全局常量与平衡参数 |
| `js/items.js` / `places.js` / `recipes.js` | 物品、地点、配方数据层 |
| `js/gameLogic.js` | 核心状态机：属性衰减、采集、合成判定 |
| `js/saveManager.js` | localStorage 存档读写 |
| `pages/*.html` | 主界面 / 地图 / 制作 / 背包 |

## 核心玩法

- 6 大生存属性：生命、体力、饱食度、口渴度、士气、体温
- 3 个地点：家园（休息）、森林（伐木采浆果）、河流（捕鱼取水）
- 5 种配方：篝火、石斧、鱼竿、烤鱼、石镐，构成基础采集—制作循环

## 运行

```bash
# 方式 1：直接浏览器打开 index.html
# 方式 2：本地静态服务器
python -m http.server 8080   # 然后访问 http://localhost:8080
```

项目为纯静态站点，可直接部署到 GitHub Pages / Vercel / Netlify / Cloudflare Pages。

## 贡献说明

本项目由 EZnoEasy 独立设计并实现，包括玩法抽象、数据层设计、状态机与存档逻辑、全部页面实现。原作《蛮荒日记》版权归卓越互娱所有，本项目为学习用途的复刻练习。

## 许可

MIT © 2026 EZnoEasy
