// 地点定义
const places = {
  home: {
    id: 'home',
    name: '家园',
    description: '你的避难所，可以休息和制作',
    icon: '🏠',
    isSafe: true,
    actions: ['rest', 'craft'],
    resources: [],
    connected: ['forest', 'river'],
    danger: 0
  },
  
  forest: {
    id: 'forest',
    name: '森林',
    description: '茂密的森林，资源丰富',
    icon: '🌲',
    isSafe: false,
    actions: ['gather', 'chop'],
    resources: [
      { id: 'wood', chance: 0.8, amount: [2, 5] },
      { id: 'berry', chance: 0.6, amount: [1, 3] },
      { id: 'herb', chance: 0.4, amount: [1, 2] }
    ],
    connected: ['home', 'river'],
    danger: 0.1
  },
  
  river: {
    id: 'river',
    name: '河流',
    description: '清澈的河水，鱼类丰富',
    icon: '🌊',
    isSafe: false,
    actions: ['gather', 'fish'],
    resources: [
      { id: 'water', chance: 1.0, amount: [1, 2] },
      { id: 'fish', chance: 0.5, amount: [1, 2] }
    ],
    connected: ['home', 'forest'],
    danger: 0.05
  }
};

// 获取地点信息
function getPlace(placeId) {
  return places[placeId] || null;
}

// 获取所有地点
function getAllPlaces() {
  return places;
}

// 获取可连接地点
function getConnectedPlaces(placeId) {
  const place = places[placeId];
  if (!place) return [];
  return place.connected.map(id => places[id]).filter(Boolean);
}

// 检查地点是否相连
function isConnected(fromId, toId) {
  const from = places[fromId];
  return from && from.connected.includes(toId);
}

// 全局暴露（浏览器兼容）
window.places = places;
window.getPlace = getPlace;
window.getAllPlaces = getAllPlaces;
window.getConnectedPlaces = getConnectedPlaces;
window.isConnected = isConnected;
