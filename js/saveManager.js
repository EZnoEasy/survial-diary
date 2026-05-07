// 存档管理 - 网页版（使用 localStorage）

const SAVE_KEY = 'survival_diary_save';

// 保存游戏
function saveGame(playerState) {
  try {
    const saveData = {
      ...playerState,
      lastSaveTime: Date.now()
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
    return { success: true };
  } catch (e) {
    console.error('保存游戏失败', e);
    return { success: false, error: e.message };
  }
}

// 读取存档
function loadGame() {
  try {
    const data = localStorage.getItem(SAVE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.error('读取存档失败', e);
  }
  return null;
}

// 检查是否有存档
function hasSave() {
  try {
    const data = localStorage.getItem(SAVE_KEY);
    return !!data;
  } catch (e) {
    return false;
  }
}

// 删除存档
function deleteSave() {
  try {
    localStorage.removeItem(SAVE_KEY);
    return { success: true };
  } catch (e) {
    console.error('删除存档失败', e);
    return { success: false, error: e.message };
  }
}

// 自动存档
function autoSave(playerState) {
  return saveGame(playerState);
}

// 全局暴露（浏览器兼容）
window.saveGame = saveGame;
window.loadGame = loadGame;
window.hasSave = hasSave;
window.deleteSave = deleteSave;
window.autoSave = autoSave;
