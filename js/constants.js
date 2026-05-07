// 游戏常量定义

// 存档键名
const SAVE_KEY = 'survival_diary_save';

// 初始玩家状态
const DEFAULT_PLAYER_STATE = {
  // 基础属性
  hp: { current: 100, max: 100 },
  stamina: { current: 100, max: 100 },
  hunger: { current: 80, max: 100 },
  thirst: { current: 80, max: 100 },
  spirit: { current: 50, max: 100 },
  temperature: { current: 20, min: -20, max: 50 },
  
  // 时间系统
  time: {
    hour: 8,
    day: 1,
    isDay: true
  },
  
  // 位置
  currentPlace: 'home',
  
  // 背包
  bag: {
    capacity: 20,
    items: [
      { itemId: 'berry', count: 3 },
      { itemId: 'water', count: 2 }
    ]
  },
  
  // 已解锁配方
  unlockedRecipes: ['campfire', 'roasted_fish', 'axe', 'fishing_rod'],
  
  // 游戏状态
  isAlive: true,
  lastSaveTime: null,
  
  // 日志
  logs: []
};

// 行动消耗配置
const ACTION_COST = {
  gather: { stamina: 5, time: 2 },
  chop: { stamina: 8, time: 3 },
  fish: { stamina: 6, time: 2 },
  rest: { stamina: -30, time: 4 },
  move: { stamina: 3, time: 1 },
  craft: { stamina: 4, time: 2 }
};

// 自然消耗配置（每4小时）
const NATURAL_CONSUMPTION = {
  hunger: 5,
  thirst: 8,
  staminaRecovery: 2
};

// 夜晚额外消耗
const NIGHT_CONSUMPTION = {
  temperature: 2,
  spirit: 1
};

// 生存阈值
const SURVIVAL_THRESHOLD = {
  hungerDamage: 10,    // 饥饿扣血
  thirstDamage: 15,    // 口渴扣血
  coldDamage: 5        // 低温扣血
};

// 属性图标
const STAT_ICONS = {
  hp: '❤️',
  stamina: '⚡',
  hunger: '🍖',
  thirst: '💧',
  spirit: '✨',
  temperature: '🌡️'
};

// 属性名称
const STAT_NAMES = {
  hp: '生命值',
  stamina: '体力',
  hunger: '饱食度',
  thirst: '口渴度',
  spirit: '士气',
  temperature: '体温'
};

// 全局暴露（浏览器兼容）
window.SAVE_KEY = SAVE_KEY;
window.DEFAULT_PLAYER_STATE = DEFAULT_PLAYER_STATE;
window.ACTION_COST = ACTION_COST;
window.NATURAL_CONSUMPTION = NATURAL_CONSUMPTION;
window.NIGHT_CONSUMPTION = NIGHT_CONSUMPTION;
window.SURVIVAL_THRESHOLD = SURVIVAL_THRESHOLD;
window.STAT_ICONS = STAT_ICONS;
window.STAT_NAMES = STAT_NAMES;
