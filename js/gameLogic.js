// 注意：items, places, ACTION_COST 等由其他 JS 文件通过 window 全局暴露
// 加载顺序：constants.js → items.js → places.js → recipes.js → saveManager.js → gameLogic.js

// 工具函数：随机范围
function randomRange(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 添加日志
function addLog(state, message) {
  const timeStr = `${state.time.day}天 ${String(state.time.hour).padStart(2, '0')}:00`;
  state.logs.unshift({ time: timeStr, message });
  // 只保留最近20条日志
  if (state.logs.length > 20) {
    state.logs.pop();
  }
}

// 添加物品到背包
function addItemToBag(state, itemId, count) {
  const existingItem = state.bag.items.find(i => i.itemId === itemId);
  const item = items[itemId];
  
  if (existingItem) {
    // 检查堆叠上限
    const maxStack = item ? item.maxStack : 99;
    const newCount = Math.min(existingItem.count + count, maxStack);
    const actualAdded = newCount - existingItem.count;
    existingItem.count = newCount;
    return actualAdded;
  } else {
    // 检查背包容量
    if (state.bag.items.length >= state.bag.capacity) {
      return 0; // 背包已满
    }
    state.bag.items.push({ itemId, count });
    return count;
  }
}

// 从背包移除物品
function removeItemFromBag(state, itemId, count) {
  const index = state.bag.items.findIndex(i => i.itemId === itemId);
  if (index === -1) return false;
  
  const item = state.bag.items[index];
  if (item.count < count) return false;
  
  item.count -= count;
  if (item.count === 0) {
    state.bag.items.splice(index, 1);
  }
  return true;
}

// 检查是否有足够物品
function hasEnoughItems(state, itemId, count) {
  const item = state.bag.items.find(i => i.itemId === itemId);
  return item && item.count >= count;
}

// 检查是否有某物品
function hasItem(state, itemId) {
  return state.bag.items.some(i => i.itemId === itemId);
}

// 消耗工具耐久
function consumeItemDurability(state, itemId, amount) {
  const item = state.bag.items.find(i => i.itemId === itemId);
  if (!item) return false;
  
  const itemData = items[itemId];
  if (!itemData || !itemData.durability) return false;
  
  item.durability = (item.durability || itemData.durability) - amount;
  
  if (item.durability <= 0) {
    removeItemFromBag(state, itemId, 1);
    return true; // 物品损坏
  }
  return false;
}

// 执行行动
function performAction(actionType, state) {
  if (!state.isAlive) return { success: false, reason: '你已经死亡' };
  
  const cost = ACTION_COST[actionType];
  if (!cost) return { success: false, reason: '未知行动' };
  
  const newState = JSON.parse(JSON.stringify(state));
  
  // 1. 消耗体力
  newState.stamina.current -= cost.stamina;
  if (newState.stamina.current < 0) {
    return { success: false, reason: '体力不足' };
  }
  
  // 2. 推进时间
  newState.time.hour += cost.time;
  
  // 3. 处理昼夜切换
  if (newState.time.hour >= 24) {
    newState.time.hour -= 24;
    newState.time.day += 1;
    addLog(newState, `第${newState.time.day}天开始了`);
  }
  newState.time.isDay = newState.time.hour >= 6 && newState.time.hour < 18;
  
  // 4. 自然消耗（每4小时）
  const hoursPassed = cost.time;
  const consumptionCycles = Math.floor(hoursPassed / 4);
  
  for (let i = 0; i < consumptionCycles; i++) {
    newState.hunger.current -= NATURAL_CONSUMPTION.hunger;
    newState.thirst.current -= NATURAL_CONSUMPTION.thirst;
    newState.stamina.current = Math.min(
      newState.stamina.max,
      newState.stamina.current + NATURAL_CONSUMPTION.staminaRecovery
    );
  }
  
  // 5. 夜晚额外消耗
  if (!newState.time.isDay) {
    newState.temperature.current -= NIGHT_CONSUMPTION.temperature;
    newState.spirit.current -= NIGHT_CONSUMPTION.spirit;
  } else {
    // 白天恢复体温
    newState.temperature.current = Math.min(30, newState.temperature.current + 1);
  }
  
  // 6. 检查生存状态
  checkSurvival(newState);
  
  return { success: true, state: newState };
}

// 采集资源
function gatherResource(state) {
  const place = places[state.currentPlace];
  if (!place || !place.resources || place.resources.length === 0) {
    return { success: false, reason: '这里没有什么可采集的' };
  }
  
  const actionResult = performAction('gather', state);
  if (!actionResult.success) return actionResult;
  
  const newState = actionResult.state;
  const gainedItems = [];
  
  place.resources.forEach(res => {
    if (Math.random() < res.chance) {
      const amount = randomRange(res.amount[0], res.amount[1]);
      const actualAdded = addItemToBag(newState, res.id, amount);
      if (actualAdded > 0) {
        gainedItems.push({ id: res.id, count: actualAdded });
        const itemName = items[res.id]?.name || res.id;
        addLog(newState, `采集到了 ${actualAdded} 个${itemName}`);
      }
    }
  });
  
  if (gainedItems.length === 0) {
    addLog(newState, '你搜索了一番，但什么也没找到');
  }
  
  return { success: true, state: newState, gained: gainedItems };
}

// 伐木
function chopWood(state) {
  if (state.currentPlace !== 'forest') {
    return { success: false, reason: '只有在森林才能伐木' };
  }
  
  const actionResult = performAction('chop', state);
  if (!actionResult.success) return actionResult;
  
  const newState = actionResult.state;
  const hasAxe = hasItem(newState, 'axe');
  const baseAmount = hasAxe ? [3, 6] : [1, 3];
  const amount = randomRange(baseAmount[0], baseAmount[1]);
  
  const actualAdded = addItemToBag(newState, 'wood', amount);
  
  if (hasAxe) {
    const broken = consumeItemDurability(newState, 'axe', 1);
    if (broken) {
      addLog(newState, '你的石斧损坏了！');
    }
  }
  
  addLog(newState, `你砍伐树木，获得了 ${actualAdded} 个木材`);
  
  return { success: true, state: newState, gained: { id: 'wood', count: actualAdded } };
}

// 捕鱼
function fish(state) {
  if (state.currentPlace !== 'river') {
    return { success: false, reason: '只有在河流才能捕鱼' };
  }
  
  const actionResult = performAction('fish', state);
  if (!actionResult.success) return actionResult;
  
  const newState = actionResult.state;
  const hasRod = hasItem(newState, 'fishing_rod');
  const successRate = hasRod ? 0.7 : 0.3;
  
  if (Math.random() < successRate) {
    addItemToBag(newState, 'fish', 1);
    
    if (hasRod) {
      const broken = consumeItemDurability(newState, 'fishing_rod', 1);
      if (broken) {
        addLog(newState, '你的鱼竿损坏了！');
      }
    }
    
    addLog(newState, '你成功捕到了一条鱼！');
    return { success: true, state: newState, gained: { id: 'fish', count: 1 } };
  } else {
    addLog(newState, '鱼儿逃走了，你什么也没捕到');
    return { success: true, state: newState, gained: null };
  }
}

// 休息
function rest(state) {
  if (state.currentPlace !== 'home') {
    return { success: false, reason: '只有在家园才能休息' };
  }
  
  const actionResult = performAction('rest', state);
  if (!actionResult.success) return actionResult;
  
  const newState = actionResult.state;
  
  // 恢复HP和士气
  newState.hp.current = Math.min(newState.hp.max, newState.hp.current + 10);
  newState.spirit.current = Math.min(100, newState.spirit.current + 15);
  newState.temperature.current = Math.min(30, newState.temperature.current + 5);
  
  addLog(newState, '你好好休息了一番，感觉精神焕发');
  
  return { success: true, state: newState };
}

// 移动
function moveTo(state, targetPlaceId) {
  const currentPlace = places[state.currentPlace];
  
  if (!currentPlace.connected.includes(targetPlaceId)) {
    return { success: false, reason: '无法直接到达该地点' };
  }
  
  const actionResult = performAction('move', state);
  if (!actionResult.success) return actionResult;
  
  const newState = actionResult.state;
  newState.currentPlace = targetPlaceId;
  
  const placeName = places[targetPlaceId]?.name || targetPlaceId;
  addLog(newState, `你来到了${placeName}`);
  
  return { success: true, state: newState };
}

// 使用物品
function useItem(state, itemId) {
  const item = items[itemId];
  if (!item || !item.canUse) {
    return { success: false, reason: '该物品无法使用' };
  }
  
  if (!hasEnoughItems(state, itemId, 1)) {
    return { success: false, reason: '物品数量不足' };
  }
  
  const newState = JSON.parse(JSON.stringify(state));
  removeItemFromBag(newState, itemId, 1);
  
  // 应用效果
  if (item.effect) {
    if (item.effect.hp) {
      newState.hp.current = Math.min(
        newState.hp.max,
        Math.max(0, newState.hp.current + item.effect.hp)
      );
    }
    if (item.effect.hunger) {
      newState.hunger.current = Math.min(100, newState.hunger.current + item.effect.hunger);
    }
    if (item.effect.thirst) {
      newState.thirst.current = Math.min(100, newState.thirst.current + item.effect.thirst);
    }
    if (item.effect.spirit) {
      newState.spirit.current = Math.min(100, newState.spirit.current + item.effect.spirit);
    }
  }
  
  addLog(newState, `你使用了${item.name}`);
  
  // 检查生存状态
  checkSurvival(newState);
  
  return { success: true, state: newState };
}

// 合成物品
function craftItem(state, recipeId, recipes) {
  const recipe = recipes[recipeId];
  if (!recipe) {
    return { success: false, reason: '未知配方' };
  }
  
  // 检查材料
  for (const mat of recipe.materials) {
    if (!hasEnoughItems(state, mat.itemId, mat.count)) {
      const matName = items[mat.itemId]?.name || mat.itemId;
      return { success: false, reason: `${matName}不足` };
    }
  }
  
  // 检查前置条件
  if (recipe.requires && !hasItem(state, recipe.requires)) {
    const reqName = items[recipe.requires]?.name || recipe.requires;
    return { success: false, reason: `需要${reqName}` };
  }
  
  const actionResult = performAction('craft', state);
  if (!actionResult.success) return actionResult;
  
  const newState = actionResult.state;
  
  // 消耗材料
  for (const mat of recipe.materials) {
    removeItemFromBag(newState, mat.itemId, mat.count);
  }
  
  // 产出物品
  if (recipe.output) {
    addItemToBag(newState, recipe.output.itemId, recipe.output.count);
    const itemName = items[recipe.output.itemId]?.name || recipe.output.itemId;
    addLog(newState, `你制作了 ${itemName}`);
  }
  
  return { success: true, state: newState, output: recipe.output };
}

// 检查生存状态
function checkSurvival(state) {
  // 饥饿扣血
  if (state.hunger.current <= 0) {
    state.hp.current -= SURVIVAL_THRESHOLD.hungerDamage;
    state.hunger.current = 0;
    addLog(state, '你饿得头晕眼花，生命值下降');
  }
  
  // 口渴扣血
  if (state.thirst.current <= 0) {
    state.hp.current -= SURVIVAL_THRESHOLD.thirstDamage;
    state.thirst.current = 0;
    addLog(state, '你渴得喉咙冒烟，生命值下降');
  }
  
  // 体温过低
  if (state.temperature.current <= 0) {
    state.hp.current -= SURVIVAL_THRESHOLD.coldDamage;
    addLog(state, '你感到寒冷刺骨，生命值下降');
  }
  
  // 士气下限
  if (state.spirit.current <= 0) {
    state.spirit.current = 0;
  }
  
  // 属性上限
  state.hunger.current = Math.max(0, Math.min(100, state.hunger.current));
  state.thirst.current = Math.max(0, Math.min(100, state.thirst.current));
  state.spirit.current = Math.max(0, Math.min(100, state.spirit.current));
  
  // 检查死亡
  if (state.hp.current <= 0) {
    state.hp.current = 0;
    state.isAlive = false;
    addLog(state, '你倒下了...游戏结束');
  }
}

// 获取新游戏状态
function getNewGameState() {
  return JSON.parse(JSON.stringify(DEFAULT_PLAYER_STATE));
}

// 全局暴露（浏览器兼容）
window.performAction = performAction;
window.gatherResource = gatherResource;
window.chopWood = chopWood;
window.fish = fish;
window.rest = rest;
window.moveTo = moveTo;
window.useItem = useItem;
window.craftItem = craftItem;
window.addItemToBag = addItemToBag;
window.removeItemFromBag = removeItemFromBag;
window.hasEnoughItems = hasEnoughItems;
window.hasItem = hasItem;
window.addLog = addLog;
window.getNewGameState = getNewGameState;
window.randomRange = randomRange;
