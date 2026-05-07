// 合成配方定义
const recipes = {
  campfire: {
    id: 'campfire',
    name: '篝火',
    icon: '🔥',
    description: '用于烹饪和取暖',
    materials: [
      { itemId: 'wood', count: 3 }
    ],
    output: { itemId: 'campfire', count: 1 },
    unlockLevel: 1,
    type: 'building'
  },
  
  roasted_fish: {
    id: 'roasted_fish',
    name: '烤鱼',
    icon: '🍖',
    description: '恢复大量饱食度',
    materials: [
      { itemId: 'fish', count: 1 },
      { itemId: 'wood', count: 1 }
    ],
    output: { itemId: 'roasted_fish', count: 1 },
    unlockLevel: 1,
    type: 'cook',
    requires: 'campfire'
  },
  
  axe: {
    id: 'axe',
    name: '石斧',
    icon: '🪓',
    description: '提高伐木效率',
    materials: [
      { itemId: 'wood', count: 2 },
      { itemId: 'stone', count: 3 }
    ],
    output: { itemId: 'axe', count: 1 },
    unlockLevel: 1,
    type: 'tool'
  },
  
  fishing_rod: {
    id: 'fishing_rod',
    name: '鱼竿',
    icon: '🎣',
    description: '捕鱼工具',
    materials: [
      { itemId: 'wood', count: 3 }
    ],
    output: { itemId: 'fishing_rod', count: 1 },
    unlockLevel: 1,
    type: 'tool'
  },
  
  pickaxe: {
    id: 'pickaxe',
    name: '石镐',
    icon: '⛏️',
    description: '采矿工具',
    materials: [
      { itemId: 'wood', count: 2 },
      { itemId: 'stone', count: 4 }
    ],
    output: { itemId: 'pickaxe', count: 1 },
    unlockLevel: 1,
    type: 'tool'
  }
};

// 获取配方
function getRecipe(recipeId) {
  return recipes[recipeId] || null;
}

// 获取所有配方
function getAllRecipes() {
  return recipes;
}

// 获取某类型的配方
function getRecipesByType(type) {
  return Object.values(recipes).filter(r => r.type === type);
}

// 检查是否可以合成
function canCraft(recipeId, playerItems) {
  const recipe = recipes[recipeId];
  if (!recipe) return false;
  
  // 检查材料
  for (const mat of recipe.materials) {
    const hasItem = playerItems.find(i => i.itemId === mat.itemId);
    if (!hasItem || hasItem.count < mat.count) {
      return false;
    }
  }
  
  // 检查前置条件
  if (recipe.requires) {
    const hasRequired = playerItems.find(i => i.itemId === recipe.requires);
    if (!hasRequired) return false;
  }
  
  return true;
}

// 全局暴露（浏览器兼容）
window.recipes = recipes;
window.getRecipe = getRecipe;
window.getAllRecipes = getAllRecipes;
window.getRecipesByType = getRecipesByType;
window.canCraft = canCraft;
