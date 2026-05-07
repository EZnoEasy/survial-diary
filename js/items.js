// 物品定义
const items = {
  // 资源类
  wood: {
    id: 'wood',
    name: '木材',
    icon: '🪵',
    type: 'resource',
    description: '可用于建造和生火',
    stackable: true,
    maxStack: 99
  },
  
  stone: {
    id: 'stone',
    name: '石头',
    icon: '🪨',
    type: 'resource',
    description: '坚硬的石头',
    stackable: true,
    maxStack: 99
  },
  
  // 食物类
  fish: {
    id: 'fish',
    name: '生鱼',
    icon: '🐟',
    type: 'food',
    description: '新鲜的鱼，最好烹饪后食用',
    stackable: true,
    maxStack: 20,
    effect: { hunger: 10, hp: -5 },
    canUse: true
  },
  
  berry: {
    id: 'berry',
    name: '浆果',
    icon: '🫐',
    type: 'food',
    description: '森林里的野果',
    stackable: true,
    maxStack: 30,
    effect: { hunger: 5, thirst: 3 },
    canUse: true
  },
  
  roasted_fish: {
    id: 'roasted_fish',
    name: '烤鱼',
    icon: '🍖',
    type: 'food',
    description: '香喷喷的烤鱼',
    stackable: true,
    maxStack: 10,
    effect: { hunger: 25, spirit: 5 },
    canUse: true
  },
  
  roasted_meat: {
    id: 'roasted_meat',
    name: '烤肉',
    icon: '🥩',
    type: 'food',
    description: '美味的烤肉',
    stackable: true,
    maxStack: 10,
    effect: { hunger: 30 },
    canUse: true
  },
  
  // 饮品类
  water: {
    id: 'water',
    name: '清水',
    icon: '💧',
    type: 'drink',
    description: '生命之源',
    stackable: true,
    maxStack: 10,
    effect: { thirst: 30 },
    canUse: true
  },
  
  herb: {
    id: 'herb',
    name: '草药',
    icon: '🌿',
    type: 'resource',
    description: '可用于炼金',
    stackable: true,
    maxStack: 50
  },
  
  // 工具类
  axe: {
    id: 'axe',
    name: '石斧',
    icon: '🪓',
    type: 'tool',
    description: '提高伐木效率',
    stackable: false,
    durability: 20,
    maxDurability: 20
  },
  
  fishing_rod: {
    id: 'fishing_rod',
    name: '鱼竿',
    icon: '🎣',
    type: 'tool',
    description: '用于捕鱼',
    stackable: false,
    durability: 15,
    maxDurability: 15
  },
  
  pickaxe: {
    id: 'pickaxe',
    name: '石镐',
    icon: '⛏️',
    type: 'tool',
    description: '用于采矿',
    stackable: false,
    durability: 20,
    maxDurability: 20
  },
  
  // 特殊物品
  campfire: {
    id: 'campfire',
    name: '篝火',
    icon: '🔥',
    type: 'building',
    description: '用于烹饪和取暖',
    stackable: false
  }
};

// 获取物品信息
function getItem(itemId) {
  return items[itemId] || null;
}

// 获取所有物品
function getAllItems() {
  return items;
}

// 获取某类型的物品
function getItemsByType(type) {
  return Object.values(items).filter(item => item.type === type);
}

// 全局暴露（浏览器兼容）
window.items = items;
window.getItem = getItem;
window.getAllItems = getAllItems;
window.getItemsByType = getItemsByType;
