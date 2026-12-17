// localStorage 小幫手：所有 key 都加 mentaiko2_ 前綴；任何讀寫失敗都不影響遊戲，只是不存檔。
const PREFIX = 'mentaiko2_';

export function loadKey(key, fallback) {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    if (raw == null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveKey(key, value) {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeKey(key) {
  try { window.localStorage.removeItem(PREFIX + key); } catch { /* 無法存取就算了 */ }
}

export function clearAllKeys(keep = []) {
  try {
    const ls = window.localStorage;
    const keys = [];
    for (let i = 0; i < ls.length; i++) {
      const k = ls.key(i);
      if (k && k.startsWith(PREFIX) && !keep.includes(k.slice(PREFIX.length))) keys.push(k);
    }
    keys.forEach(k => ls.removeItem(k));
  } catch { /* 無法存取就算了 */ }
}

export const DEFAULT_SETTINGS = { bgm: 70, sfx: 80, muted: false, speed: 'mid', auto: 20 };

export function loadSettings() {
  const s = loadKey('settings', {});
  return { ...DEFAULT_SETTINGS, ...(s && typeof s === 'object' ? s : {}) };
}
