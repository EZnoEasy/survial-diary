**简体中文** · [English](README.en.md)

# 蛮荒日记 — 网页版生存游戏 MVP

基于《蛮荒日记》APK 核心玩法抽象重建的浏览器生存游戏 MVP：管理生命、体力与体温等生存属性，采集资源、制作工具、在不同地点之间探索。使用原生 HTML / CSS / JavaScript 实现，零构建、零框架依赖。

![license](https://img.shields.io/badge/license-MIT-green)
![stack](https://img.shields.io/badge/stack-vanilla%20JS-orange)

## 项目定位

这是一个「从零搭建游戏 MVP」的练习项目：将生存类游戏的核心循环抽象为数据模型与状态机，再用原生浏览器技术栈实现 UI 与交互，重点放在状态管理与模块化数据组织上。

## 技术结构

| 模块 | 职责 |
|---|---|
| `js/constants.js` | 全局常量与数值平衡参数 |
| `js/items.js` / `places.js` / `recipes.js` | 物品、地点、配方静态数据层 |
| `js/gameLogic.js` | 核心状态机：属性衰减、采集结算、合成判定 |
| `js/saveManager.js` | `localStorage` 本地存档读写 |
| `pages/*.html` | 主界面 / 地图 / 制作 / 背包页面 |
| `index.html` | 入口页 |

## 玩法内容

- **6 项生存属性**：生命、体力、饱食度、口渴度、士气、体温
- **3 个地点**：家园（休息恢复）、森林（伐木与采集浆果）、河流（捕鱼与取水）
- **5 个配方**：篝火、石斧、鱼竿、烤鱼、石镐，构成「采集—制作—生存」基础循环

## 运行方法

```bash
# 方式一：直接用现代浏览器打开 index.html
# 方式二：启动本地静态服务器
python -m http.server 8080
# 浏览器访问 http://localhost:8080
```

项目为纯静态站点，也可直接部署到任意静态托管服务（如 GitHub Pages、Vercel、Netlify 等）。

## 版权与许可说明

代码与状态机实现由 EZnoEasy 编写；原版游戏《蛮荒日记》的玩法创意及相关美术/文字素材版权归原作者与发行方所有。本项目仅作为学习状态机与前端架构用途的非商业练习项目，采用 MIT 许可发布的部分为本项目原创代码。
