// 進入點：主畫面、章節選擇、回憶相簿、設定、確認視窗。
import STORY from './story.js';
import { audio } from './audio.js';
import { loadKey, saveKey, removeKey, clearAllKeys, loadSettings } from './storage.js';
import { createGame, bgSrc, cgSrc } from './game.js';

const $ = (sel, root = document) => root.querySelector(sel);
const gameEl = $('#game');

// 測試用：網址加 ?fast 會把轉場時間縮短（不影響一般遊玩）
const params = new URLSearchParams(location.search);
const TS = params.has('fast') ? 0.12 : 1;
gameEl.style.setProperty('--ts', String(TS));

let settings = loadSettings();
function saveSettings() { saveKey('settings', settings); }
function applyAudioSettings() {
  audio.setVolumes({ bgm: settings.bgm / 100, sfx: settings.sfx / 100, muted: settings.muted });
  game.syncMute(settings.muted);
}

// ───────────── 共用：提示、確認視窗 ─────────────
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
}
function confirmBox(msg, okLabel = '確定', cancelLabel = '取消') {
  return new Promise(resolve => {
    const m = $('#modal');
    $('.modal-msg', m).textContent = msg;
    const btns = $('.modal-btns', m);
    btns.innerHTML = '';
    const mk = (label, val, cls) => {
      const b = document.createElement('button');
      b.className = `btn ${cls}`; b.textContent = label; b.dataset.modal = val ? 'ok' : 'cancel';
      b.addEventListener('click', e => { e.stopPropagation(); audio.sfx('pop'); m.classList.remove('show'); resolve(val); });
      btns.appendChild(b);
    };
    mk(okLabel, true, '');
    mk(cancelLabel, false, 'primary');
    m.classList.add('show');
  });
}

// ───────────── 畫面切換 ─────────────
let currentScreen = null;
function show(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === `screen-${id}`));
  currentScreen = id;
  gameEl.dataset.screen = id;
}

// ───────────── 設定面板 ─────────────
let settingsClose = null;
function openSettings(onClose) {
  settingsClose = onClose || null;
  syncSettingsUI();
  $('#settings').classList.add('show');
}
function closeSettings() {
  $('#settings').classList.remove('show');
  const cb = settingsClose; settingsClose = null;
  if (cb) cb();
}
function syncSettingsUI() {
  $('#set-bgm').value = settings.bgm; $('#out-bgm').textContent = settings.bgm;
  $('#set-sfx').value = settings.sfx; $('#out-sfx').textContent = settings.sfx;
  $('#set-mute').checked = settings.muted;
  $('#set-auto').value = settings.auto; $('#out-auto').textContent = `${(settings.auto / 10).toFixed(1)} 秒`;
  document.querySelectorAll('#set-speed button').forEach(b => b.classList.toggle('on', b.dataset.v === settings.speed));
}
$('#set-bgm').addEventListener('input', e => { settings.bgm = +e.target.value; $('#out-bgm').textContent = settings.bgm; applyAudioSettings(); saveSettings(); });
$('#set-sfx').addEventListener('input', e => { settings.sfx = +e.target.value; $('#out-sfx').textContent = settings.sfx; applyAudioSettings(); saveSettings(); });
$('#set-sfx').addEventListener('change', () => audio.sfx('ding'));
$('#set-mute').addEventListener('change', e => { settings.muted = e.target.checked; applyAudioSettings(); saveSettings(); });
$('#set-auto').addEventListener('input', e => { settings.auto = +e.target.value; syncSettingsUI(); saveSettings(); });
$('#set-speed').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  settings.speed = b.dataset.v; syncSettingsUI(); saveSettings(); audio.sfx('pop');
});
$('#settings [data-action="close-settings"]').addEventListener('click', () => { audio.sfx('pop'); closeSettings(); });
$('#btn-clear').addEventListener('click', async () => {
  if (!(await confirmBox('要清除所有存檔嗎？\n（進度、章節、回憶相簿都會重置）', '清除', '取消'))) return;
  if (!(await confirmBox('真的要清除嗎？這個動作無法復原。', '確定清除', '先不要'))) return;
  clearAllKeys(['settings']);
  refreshTitle();
  toast('存檔已清除');
});

function toggleMute() {
  settings.muted = !settings.muted;
  applyAudioSettings(); saveSettings();
  toast(settings.muted ? '已靜音' : '已開啟聲音');
}

// ───────────── 遊戲本體 ─────────────
const game = createGame({
  ts: TS,
  settings: () => settings,
  confirm: confirmBox,
  toast,
  openSettings,
  toggleMute,
  onExit: () => goTitle(),
  onNewGame: () => startNew(true),
  onStateChange: () => {},
});

function startNew(skipConfirm) {
  game.stop();
  show('play');
  game.newGame();
}

// ───────────── 主畫面 ─────────────
const titleEl = $('#screen-title');
function refreshTitle() {
  const save = loadKey('save', null);
  $('[data-action="continue"]', titleEl).disabled = !(save && save.state && save.state.chapter);
}
function goTitle() {
  game.stop();
  show('title');
  refreshTitle();
  if (audio.ready) audio.play('title_theme');
}

$('#tap-start').addEventListener('click', () => {
  audio.init();
  applyAudioSettings();
  audio.play('title_theme');
  audio.sfx('ding');
  $('#tap-start').classList.add('hidden');
  titleEl.classList.add('started');
  game.preload();
});

titleEl.addEventListener('click', async e => {
  const b = e.target.closest('[data-action]'); if (!b) return;
  audio.sfx('pop');
  switch (b.dataset.action) {
    case 'new': {
      const save = loadKey('save', null);
      if (save && save.state && !(await confirmBox('會從第一幕重新開始，目前的進度會被覆蓋。確定嗎？', '重新開始', '取消'))) return;
      startNew();
      break;
    }
    case 'continue': {
      const save = loadKey('save', null);
      if (!save || !save.state) { refreshTitle(); return; }
      show('play');
      if (!game.resume(save)) { toast('存檔讀取失敗'); goTitle(); }
      break;
    }
    case 'chapters': renderChapters(); show('chapters'); break;
    case 'gallery': renderGallery(); show('gallery'); break;
    case 'settings': openSettings(); break;
    default: break;
  }
});

// 標題連點 7 下：全部解鎖（測試用）
let taps = 0, tapTimer;
$('#title-logo').addEventListener('click', () => {
  taps++;
  clearTimeout(tapTimer);
  tapTimer = setTimeout(() => { taps = 0; }, 1500);
  if (taps >= 7) {
    taps = 0;
    saveKey('unlocked', STORY.chapters.map(c => c.id));
    saveKey('cgs', STORY.cgs.map(c => c.id));
    audio.sfx('love');
    toast('🔓 已解鎖全部章節與 CG（測試用）');
  }
});

// ───────────── 章節選擇 ─────────────
function renderChapters() {
  const list = $('#chapter-list');
  list.innerHTML = '';
  list.scrollTop = 0;
  const unlocked = new Set(loadKey('unlocked', []));
  unlocked.add(STORY.chapters[0].id);
  if (loadKey('cleared', false)) STORY.chapters.forEach(c => unlocked.add(c.id));
  for (const ch of STORY.chapters) {
    const open = unlocked.has(ch.id);
    const card = document.createElement('button');
    card.className = 'chapter-card' + (open ? '' : ' locked');
    card.dataset.chapter = ch.id;
    card.disabled = !open;
    const th = document.createElement('span');
    th.className = 'thumb' + (ch.thumb && ch.thumb.filter === 'night' ? ' night' : '');
    if (ch.thumb) th.style.backgroundImage = `url("${bgSrc(ch.thumb.bg)}")`;
    const meta = document.createElement('span'); meta.className = 'meta';
    const nm = document.createElement('span'); nm.className = 'ch-name';
    nm.textContent = `${ch.name}：`;
    const small = document.createElement('small'); small.textContent = ch.title; nm.appendChild(small);
    const tag = document.createElement('span'); tag.className = 'pov-tag' + (ch.pov === '玲玲' ? ' ling' : ''); tag.textContent = `${ch.pov}視角`;
    meta.append(nm, tag);
    card.append(th, meta);
    card.setAttribute('aria-label', `${ch.name}：${ch.title}${open ? '' : '（未解鎖）'}`);
    list.appendChild(card);
  }
}
$('#chapter-list').addEventListener('click', e => {
  const c = e.target.closest('.chapter-card'); if (!c || c.disabled) return;
  audio.sfx('ding');
  show('play');
  game.startChapter(c.dataset.chapter);
});

// ───────────── 回憶相簿 ─────────────
function renderGallery() {
  const grid = $('#gallery-grid');
  grid.innerHTML = '';
  const got = new Set(loadKey('cgs', []));
  for (const cg of STORY.cgs) {
    const open = got.has(cg.id);
    const b = document.createElement('button');
    b.className = 'cg-card' + (open ? '' : ' locked');
    b.dataset.cg = cg.id;
    const th = document.createElement('span'); th.className = 'cg-thumb';
    if (open) th.style.backgroundImage = `url("${cgSrc(cg.id)}")`;
    const t = document.createElement('span'); t.className = 'cg-title'; t.textContent = open ? cg.title : '？？？';
    b.append(th, t);
    grid.appendChild(b);
  }
}
$('#gallery-grid').addEventListener('click', e => {
  const c = e.target.closest('.cg-card'); if (!c || c.classList.contains('locked')) return;
  audio.sfx('pop');
  const v = $('#cg-view');
  $('img', v).src = cgSrc(c.dataset.cg);
  v.classList.add('show');
  requestAnimationFrame(() => requestAnimationFrame(() => v.classList.add('visible')));
});
$('#cg-view').addEventListener('click', () => {
  if (currentScreen !== 'gallery') return;
  const v = $('#cg-view');
  v.classList.remove('visible');
  setTimeout(() => v.classList.remove('show'), 300);
});

document.querySelectorAll('.sub-screen [data-action="back"]').forEach(b => b.addEventListener('click', () => {
  audio.sfx('pop'); show('title'); refreshTitle();
}));

// ───────────── 啟動 ─────────────
applyAudioSettings();
show('title');
refreshTitle();
gameEl.classList.remove('booting');

// 給自動測試讀取目前狀態用
window.__mentaiko = {
  state: () => ({ screen: currentScreen, audio: { id: audio.currentId, mode: audio.mode, gain: audio.musicGain, players: audio.activePlayers }, ...game.debug() }),
  storage: { load: loadKey, remove: removeKey },
};
