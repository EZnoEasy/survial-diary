# 蛮荒日记 - 网页版

一款生存类网页游戏，基于《蛮荒日记》APK 复刻的 MVP 版本。

## 游戏简介

在荒野中生存下去！管理你的饥饿、口渴、体温和健康，采集资源，制作工具，探索地图。

## 快速开始

### 本地运行

1. 直接用浏览器打开 `index.html` 文件
2. 或使用任意本地服务器：

```bash
# Python 3
python -m http.server 8080

# Node.js
npx serve .

# PHP
php -S localhost:8080
```

然后访问 `http://localhost:8080`

### 在线部署

#### 方案 1：GitHub Pages（推荐）

1. 将项目推送到 GitHub 仓库
2. 进入 Settings → Pages
3. Source 选择 Deploy from a branch
4. Branch 选择 main / (root)
5. 等待几分钟，访问 `https://你的用户名.github.io/仓库名`

#### 方案 2：Vercel

1. 访问 [vercel.com](https://vercel.com)
2. 导入 GitHub 仓库
3. 框架预设选择 "Other"
4. 点击 Deploy，自动获得域名

#### 方案 3：Netlify

1. 将项目文件夹拖拽到 [netlify.com](https://netlify.com)
2. 自动部署，获得随机域名
3. 可自定义域名

#### 方案 4：Cloudflare Pages

1. 访问 [pages.cloudflare.com](https://pages.cloudflare.com)
2. 连接 GitHub 仓库
3. 构建命令留空，输出目录填 `/`
4. 自动部署

## 项目结构

```
survival-diary-web/
├── index.html          # 首页（新游戏/继续游戏）
├── css/
│   └── style.css       # 全局样式
├── js/
│   ├── constants.js    # 游戏常量
│   ├── items.js        # 物品数据
│   ├── places.js       # 地点数据
│   ├── recipes.js      # 合成配方
│   ├── gameLogic.js    # 核心游戏逻辑
│   └── saveManager.js  # 存档管理
└── pages/
    ├── main.html       # 主游戏界面
    ├── map.html        # 地图
    ├── craft.html      # 制作
    └── bag.html        # 背包
```

## 核心玩法

### 6 大生存属性

| 属性 | 说明 |
|------|------|
| ❤️ 生命值 | 归零则死亡 |
| ⚡ 体力 | 行动消耗 |
| 🍖 饱食度 | 吃食物恢复 |
| 💧 口渴度 | 喝水恢复 |
| ✨ 士气 | 影响状态 |
| 🌡️ 体温 | 受昼夜影响 |

### 3 个地点

- 🏠 **家园** - 休息恢复
- 🌲 **森林** - 伐木、采集浆果
- 🌊 **河流** - 捕鱼、取水

### 5 种配方

- 🔥 **篝火** - 3 木材
- 🪓 **石斧** - 2 木材 + 3 石头
- 🎣 **鱼竿** - 3 木材
- 🍖 **烤鱼** - 1 鱼 + 1 木材
- ⛏️ **石镐** - 2 木材 + 4 石头

## 技术栈

- **前端**：原生 HTML5 + CSS3 + JavaScript（ES6+）
- **存储**：localStorage
- **样式**：CSS Variables + Flexbox + Grid
- **图标**：Emoji

## 浏览器兼容性

- ✅ Chrome / Edge（推荐）
- ✅ Firefox
- ✅ Safari
- ✅ 手机浏览器（iOS Safari / Chrome Android）

## 存档说明

游戏使用浏览器 localStorage 存储存档，注意：
- 清除浏览器数据会丢失存档
- 不同浏览器之间存档不互通
- 隐私模式下可能无法存档

## 开发计划

- [x] MVP 核心循环
- [x] 6 大生存属性
- [x] 3 个地点
- [x] 基础合成
- [ ] 四季系统
- [ ] 战斗系统
- [ ] 地牢探索
- [ ] 更多配方

## 许可证

MIT License - 仅供学习交流使用

原作《蛮荒日记》版权归卓越互娱所有
