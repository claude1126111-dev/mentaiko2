// 遊戲進行中的一切：執行劇情事件、舞台、背景、手機、分割畫面、選項、存檔。
import STORY from './story.js';
import { audio } from './audio.js';
import { loadKey, saveKey, removeKey } from './storage.js';

const $ = (sel, root = document) => root.querySelector(sel);
const ABORT = { abort: true };
const SPEEDS = { slow: 70, mid: 38, fast: 16, instant: 0 };
// 語柔一律站右邊（分割畫面在下半部的右邊），其他人站左邊
const PREF_SIDE = { yurou: 'R', lingling: 'L', orm: 'L', gen: 'L', aguo: 'L' };
const CH_INDEX = Object.fromEntries(STORY.chapters.map((c, i) => [c.id, i]));
const ALL_SPRITES = Object.values(STORY.characters).flatMap(c => c.sprites);

export const spriteSrc = id => `assets/sprites/${id}.webp`;
// 同一角色各張表情圖的對齊微調（k：大小倍率、dx：水平位移 % 圖寬、dy：垂直位移 % 圖高），
// 由頭和肩膀輪廓對齊算出來，基準圖是 yurou_happy、lingling_smile、orm_seductive、aguo_bunnysmile、gen_haughty。
const SPRITE_FIX = {"yurou_determined":{"k":0.99,"dx":2.25,"dy":0.0},"yurou_moved":{"k":0.98,"dx":1.5,"dy":0.0},"yurou_shocked":{"k":0.99,"dx":1.43,"dy":0.34},"yurou_shy":{"k":0.99,"dx":1.98,"dy":0.34},"yurou_sparkle":{"k":1.0,"dx":1.44,"dy":0.0},"lingling_domineering":{"k":1.005,"dx":0.0,"dy":0.0},"lingling_gentle":{"k":1.005,"dx":0.0,"dy":0.0},"lingling_scheming":{"k":1.005,"dx":0.0,"dy":0.0},"lingling_surprised":{"k":0.995,"dx":0.0,"dy":0.0},"orm_lonely":{"k":1.005,"dx":0.0,"dy":0.0},"orm_serious":{"k":1.005,"dx":0.0,"dy":0.0},"orm_smirk":{"k":1.005,"dx":0.0,"dy":0.0},"orm_surprised":{"k":0.985,"dx":0.0,"dy":0.34},"aguo_serious":{"k":1.005,"dx":0.0,"dy":0.0},"gen_flirty":{"k":0.995,"dx":0.6,"dy":0.0},"gen_moved":{"k":0.99,"dx":0.61,"dy":0.0},"gen_shaken":{"k":0.995,"dx":0.6,"dy":0.0},"gen_shy":{"k":0.99,"dx":0.61,"dy":0.0},"gen_sneer":{"k":1.005,"dx":0.0,"dy":0.0},"gen_surprised":{"k":0.99,"dx":0.0,"dy":0.0}};
function applySpriteFix(node, id) {
  const f = SPRITE_FIX[id] || {};
  node.style.setProperty('--k', f.k ?? 1);
  node.style.setProperty('--dx', f.dx ?? 0);
  node.style.setProperty('--dy', f.dy ?? 0);
}
// 變暗用的立繪複本：同一張圖（瀏覽器已經載過，不會再下載一次），換表情時跟著換
function setShade(shade, id) {
  shade.src = spriteSrc(id);
  shade.dataset.sprite = id;
  applySpriteFix(shade, id);
}
export const bgSrc = id => `assets/bg/${id}.jpg`;
export const cgSrc = id => `assets/cg/${id}.jpg`;

// ───────────── 圖片預先載入 ─────────────
// 手機網路慢的時候，圖片會在台詞出現後才一格一格載入（人物晚出現、背景從上往下畫出來）。
// 所以每一幕開始前，先把這一幕會用到的背景、立繪、CG 全部下載並解碼好再開演。
const imgCache = new Map();   // 網址 → Promise<boolean>
const imgKeep = [];           // 留住 Image 物件，解碼好的圖才不會被丟掉
function loadImage(src) {
  let p = imgCache.get(src);
  if (!p) {
    p = new Promise(res => {
      const i = new Image();
      i.onload = () => (i.decode ? i.decode() : Promise.resolve()).then(() => res(true), () => res(true));
      i.onerror = () => res(false);
      i.src = src;
      imgKeep.push(i);
    });
    imgCache.set(src, p);
  }
  return p;
}
// 語柔的手機：頭像是信天翁「明太子」，自拍是抱著明太子的照片
const AVATAR_YUROU = 'assets/ui/albatross_avatar.webp';
const SELFIE_YUROU = 'assets/ui/selfie_yurou.webp';
function chapterImages(ch) {
  const set = new Set();
  for (const e of ch.events) {
    if (e.bg) set.add(bgSrc(e.bg));
    if (e.sprite) set.add(spriteSrc(e.sprite));
    if (e.cg) set.add(cgSrc(e.cg));
    if (e.t === 'pov' && e.mode === 'split') { set.add(bgSrc('sougetsu_room')); set.add(bgSrc('living_room_night')); }
    if (e.t === 'choice' && e.tag === '語柔的訊息') { set.add(AVATAR_YUROU); set.add(SELFIE_YUROU); }
    if (e.t === 'ending') {
      set.add(bgSrc(STORY.ending.bg));
      for (const egg of STORY.ending.eggs) { if (egg.sprite) set.add(spriteSrc(egg.sprite)); if (egg.cg) set.add(cgSrc(egg.cg)); }
    }
  }
  return [...set];
}
const chapterLoads = new Map();
// 回傳 { promise, total, loaded, done }；同一幕只會載一次。最多等 25 秒，網路再差也會繼續玩。
function ensureChapter(ch) {
  let r = chapterLoads.get(ch.id);
  if (r) return r;
  const urls = chapterImages(ch);
  r = { total: urls.length, loaded: 0, done: false };
  const all = Promise.all(urls.map(u => loadImage(u).then(() => { r.loaded++; })));
  r.promise = Promise.race([all, new Promise(res => setTimeout(res, 25000))]).then(() => { r.done = true; });
  chapterLoads.set(ch.id, r);
  return r;
}

export function freshState(aff = 0) {
  return {
    chapter: STORY.chapters[0].id, idx: 0, aff,
    bg: null, blur: 0, wake: 0, lampDim: false, black: false,
    bgm: null, stage: {}, lastSprite: {}, spoke: {}, tick: 0,
    split: false, interlude: false, snow: false,
    phone: { open: false, contact: '', thread: '' }, threads: {},
    log: [],
  };
}

export function createGame(ui) {
  // ui：{ ts, settings(), confirm(msg, ok, cancel), toast(msg), openSettings(), onExit(), onNewGame(), onStateChange() }
  const el = {
    game: $('#game'), play: $('#screen-play'), bgA: $('#bg-a'), bgB: $('#bg-b'), bgLayer: $('#bg-layer'), tint: $('#night-tint'),
    stage: $('#stage'), split: $('#split'), snow: $('#snow'), vignette: $('#vignette'), blackout: $('#blackout'),
    phone: $('#phone'), phoneContact: $('.phone-contact'), phoneMsgs: $('.phone-msgs'), phoneReplies: $('.phone-replies'),
    dialog: $('#dialog'), name: $('.nameplate'), text: $('.dialog-text'), choices: $('#choices'),
    aff: $('#affection'), affNum: $('.aff-num'), menu: $('#menu'), log: $('#log'), logList: $('.log-list'),
    pov: $('#pov'), povName: $('.pov-name'), card: $('#chapter-card'), cardName: $('.cc-name'), cardTitle: $('.cc-title'),
    back: $('#btn-back'), loading: $('#loading'), loadingNum: $('#loading .ld-num'),
    cg: $('#cg-view'), cgImg: $('#cg-view img'), ending: $('#ending'), mute: $('#btn-mute'),
  };
  // 對話框裡有沒有字，記在 #screen-play 上（手機的位置跟著它變；只用來擋人物下緣的空白框不算）
  new MutationObserver(() => el.play.classList.toggle('dialog-on', el.dialog.classList.contains('show') && !el.dialog.classList.contains('idle')))
    .observe(el.dialog, { attributes: true, attributeFilter: ['class'] });
  // 舊瀏覽器不支援 overflow: clip 時，畫面被捲動就立刻拉回來
  el.play.addEventListener('scroll', () => { if (el.play.scrollLeft || el.play.scrollTop) { el.play.scrollLeft = 0; el.play.scrollTop = 0; } });
  const slotEl = {};
  document.querySelectorAll('#screen-play .slot').forEach(s => { slotEl[s.dataset.slot] = s; });

  let state = freshState();
  let session = 0;
  let paused = 0;
  let pending = null;        // 等待玩家前進：{ resolve, reject, wasRead, len }
  let typing = null;         // 打字中：{ finish }
  let cgWait = null;
  let auto = false, skip = false;
  let autoTimer = null;
  let restoring = false;
  let bgFront = el.bgA;
  let snowAnim = null;
  let lastWaiting = '';
  let history = [];          // 上一句：每一句台詞／選項當下的進度（和「繼續遊戲」的存檔同一種）

  // ───────────── 小工具 ─────────────
  const T = ms => ms * ui.ts;
  function wait(ms) {
    const my = session;
    return new Promise((res, rej) => setTimeout(() => (my === session ? res() : rej(ABORT)), T(ms)));
  }
  const nextFrame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  function setWaiting(kind) { lastWaiting = kind; el.game.dataset.waiting = kind; syncBack(); ui.onStateChange && ui.onStateChange(); }
  const chapterOf = id => STORY.chapters[CH_INDEX[id]];

  // ───────────── 存檔與進度 ─────────────
  function persist(idx) {
    state.idx = idx;
    const copy = JSON.parse(JSON.stringify(state));
    copy.log = copy.log.slice(-300);
    saveKey('save', { v: 1, time: Date.now(), state: copy });
    el.game.dataset.chapter = state.chapter;
    el.game.dataset.idx = idx;
    return copy;
  }
  // ───────────── 上一句 ─────────────
  function remember(copy) {
    const last = history[history.length - 1];
    if (last && last.chapter === copy.chapter && last.idx === copy.idx) history[history.length - 1] = copy;
    else { history.push(copy); if (history.length > 150) history.shift(); }
    syncBack();
  }
  function syncBack() {
    el.back.disabled = !(history.length >= 2 && ['line', 'typing', 'choice'].includes(lastWaiting));
  }
  function goBack() {
    if (paused || el.back.disabled || history.length < 2) return;
    history.pop();
    audio.sfx('pop');
    restoreSnapshot(history[history.length - 1]);
  }
  // 把畫面直接還原到某一句（讀檔和上一句共用）：對話框不做淡入，人物的下緣不會露出來
  function restoreSnapshot(snap) {
    resetView();
    state = { ...freshState(), ...JSON.parse(JSON.stringify(snap)) };
    const chIdx = CH_INDEX[state.chapter];
    el.game.dataset.chapter = state.chapter;
    el.dialog.style.transition = 'none';
    applyState();
    void el.dialog.offsetWidth;
    requestAnimationFrame(() => requestAnimationFrame(() => { el.dialog.style.transition = ''; }));
    restoring = true;
    run(chIdx, state.idx || 0, true);
  }
  function markRead(chId, idx) {
    const read = loadKey('read', {});
    const arr = Array.isArray(read[chId]) ? read[chId] : [];
    const was = arr.includes(idx);
    if (!was) { arr.push(idx); read[chId] = arr; saveKey('read', read); }
    return was;
  }
  function unlockChapter(id) {
    const u = loadKey('unlocked', []);
    if (!u.includes(id)) { u.push(id); saveKey('unlocked', u); }
  }
  function unlockCg(id) {
    const u = loadKey('cgs', []);
    if (!u.includes(id)) { u.push(id); saveKey('cgs', u); }
  }

  // ───────────── 背景 ─────────────
  function setBg(id, filter, instant = false) {
    state.bg = { id, filter: filter || null };
    const next = bgFront === el.bgA ? el.bgB : el.bgA;
    const prev = bgFront;
    next.style.backgroundImage = `url("${bgSrc(id)}")`;
    if (instant) {
      next.style.transition = prev.style.transition = 'none';
      next.classList.add('show'); prev.classList.remove('show');
      void next.offsetWidth;
      next.style.transition = prev.style.transition = '';
    } else {
      next.style.zIndex = 2; prev.style.zIndex = 1;
      next.classList.add('show');
      const my = session;
      setTimeout(() => { if (my === session && bgFront === next) prev.classList.remove('show'); }, T(650));
    }
    bgFront = next;
    el.tint.classList.toggle('night', state.bg.filter === 'night');
    applyBgFilter();
  }
  function applyBgFilter() {
    const f = state.bg ? state.bg.filter : null;
    let b = f === 'night' ? 0.5 : f === 'dim' ? 0.8 : 1;
    if (state.lampDim) b = 0.25;
    const parts = [`brightness(${b})`];
    if (f === 'night') parts.push('saturate(0.85)');
    if (state.blur > 0) parts.push(`blur(${state.blur}px)`);
    el.bgLayer.style.filter = parts.join(' ');
  }

  // ───────────── 舞台與立繪 ─────────────
  function poolFor(char) {
    if (state.split) return char === 'yurou' ? ['B'] : ['TL', 'TR'];
    return ['L', 'R'];
  }
  function placeChar(char) {
    const pool = poolFor(char);
    if (char === 'yurou' && pool.includes('R')) {
      // 語柔固定在右邊：右邊原本的人移到左邊（左邊也有人時，留下比較近說過話的那個）
      const r = state.stage.R, l = state.stage.L;
      if (r && r.char !== 'yurou') {
        const keepL = l && l.char !== 'yurou' && (state.spoke[l.char] || 0) >= (state.spoke[r.char] || 0);
        if (!keepL) { state.stage.L = r; renderSlot('L', r); }
      } else if (l && l.char === 'yurou') { delete state.stage.L; renderSlot('L', null); }
      return 'R';
    }
    // 語柔站右邊時，其他人只能用左邊（不會把語柔擠走）
    if (pool.includes('R') && state.stage.R && state.stage.R.char === 'yurou') pool.splice(pool.indexOf('R'), 1);
    const here = pool.find(s => state.stage[s] && state.stage[s].char === char);
    if (here) return here;
    const prefSide = PREF_SIDE[char] || 'L';
    const pref = pool.length === 1 ? pool[0] : pool.find(s => s.endsWith(prefSide));
    if (!state.stage[pref]) return pref;
    const free = pool.find(s => !state.stage[s]);
    if (free) return free;
    // 滿了：優先讓配角退場，否則讓最久沒說話的人退場
    const ranked = pool.slice().sort((a, b) => {
      const ca = state.stage[a].char, cb = state.stage[b].char;
      const pa = ca === 'aguo' ? -1e9 : 0, pb = cb === 'aguo' ? -1e9 : 0;
      return (pa + (state.spoke[ca] || 0)) - (pb + (state.spoke[cb] || 0));
    });
    return ranked[0];
  }

  function renderSlot(slot, data, { hop = false, instant = false } = {}) {
    const host = slotEl[slot];
    const cur = host.querySelector('.fig:not(.leave)');
    if (!data) {
      if (cur) leaveFig(cur, instant);
      return;
    }
    const tall = STORY.characters[data.char] && STORY.characters[data.char].tall;
    if (cur && cur.dataset.char === data.char) {
      const wrap = cur.querySelector('.hop-wrap');
      const imgs = wrap.querySelectorAll('img:not(.shade)');
      const img = imgs[imgs.length - 1];
      if (!img || img.dataset.sprite !== data.sprite) {
        const n = new Image();
        n.src = spriteSrc(data.sprite); n.dataset.sprite = data.sprite; n.alt = '';
        applySpriteFix(n, data.sprite);
        const shade = wrap.querySelector('.shade');
        if (instant) { imgs.forEach(i => i.remove()); wrap.insertBefore(n, shade); setShade(shade, data.sprite); }
        else {
          // 換表情：新表情先在舊表情上面淡入，淡入完才把舊表情淡出再拿掉。
          // 兩張的姿勢不同的地方（例如手的位置）也是慢慢消失，不會突然跳掉。
          const older = [...imgs];
          n.className = 'fading';
          wrap.insertBefore(n, shade);
          const show = () => {
            setShade(shade, data.sprite);
            requestAnimationFrame(() => requestAnimationFrame(() => {
              n.classList.remove('fading');
              setTimeout(() => {
                older.forEach(i => i.classList.add('fading'));
                setTimeout(() => older.forEach(i => i.remove()), T(220));
              }, T(200));
            }));
          };
          loadImage(n.src).then(() => (n.decode ? n.decode() : null)).then(show, show);
        }
      }
      if (hop) { cur.classList.remove('hop'); void cur.offsetWidth; cur.classList.add('hop'); }
      return;
    }
    if (cur) leaveFig(cur, instant);
    const fig = document.createElement('div');
    fig.className = 'fig' + (tall ? ' tall' : '') + (instant ? '' : ' enter');
    fig.dataset.char = data.char;
    const wrap = document.createElement('div'); wrap.className = 'hop-wrap';
    const img = new Image(); img.src = spriteSrc(data.sprite); img.dataset.sprite = data.sprite; img.alt = '';
    applySpriteFix(img, data.sprite);
    const shade = new Image(); shade.className = 'shade'; shade.alt = '';
    setShade(shade, data.sprite);
    wrap.appendChild(img); wrap.appendChild(shade); fig.appendChild(wrap); host.appendChild(fig);
    if (!el.dialog.classList.contains('show')) hideDialog();   // 人物一上場，空的對話框就先出來擋住下緣
    if (!instant) loadImage(img.src).then(() => requestAnimationFrame(() => requestAnimationFrame(() => fig.classList.remove('enter'))));
    if (hop) fig.classList.add('hop');
  }
  function leaveFig(fig, instant) {
    if (instant) { fig.remove(); syncDialog(); return; }
    fig.classList.add('leave');
    setTimeout(() => { fig.remove(); syncDialog(); }, T(300));
  }
  function clearStage(instant = false) {
    state.stage = {};
    for (const s of Object.keys(slotEl)) renderSlot(s, null, { instant });
  }
  function renderStage(instant = true) {
    for (const s of Object.keys(slotEl)) renderSlot(s, state.stage[s] || null, { instant });
  }
  function setSpeaking(char, half) {
    document.querySelectorAll('#screen-play .fig:not(.leave)').forEach(f => {
      const on = char && f.dataset.char === char;
      f.classList.toggle('speaking', !!on);
      f.classList.toggle('dim', !on);
    });
    if (state.split) {
      $('.half.top').classList.toggle('dim', half === 'bottom');
      $('.half.bottom').classList.toggle('dim', half === 'top');
    }
  }

  // ───────────── 對話框與打字 ─────────────
  // 立繪只畫到腰或大腿，切口一直藏在對話框後面。所以畫面上還有人物時，對話框不收起來，只把字清空；
  // 人物都離場（淡出完、從畫面拿掉）之後，空的對話框才收起來。這樣永遠看不到沒有下半身的立繪。
  function figsOnStage(includeLeaving) {
    if (el.play.classList.contains('phone-on')) return false;   // 手機拿出來時人物已經淡掉，不用對話框擋
    return !!el.play.querySelector(includeLeaving ? '.fig' : '.fig:not(.leave)');
  }
  // 對話框配色依劇情調性（css/style.css 的 data-tone）
  const BG_TONE = { bedroom_morning: 'morning', home_kitchen: 'morning', aquarium: 'aqua', harbor_market: 'market',
    french_restaurant: 'sunset', living_room_night: 'night', office: 'office', sougetsu_room: 'tense', entrance: 'lamp' };
  function toneFor() {
    const ch = state.chapter, bg = state.bg && state.bg.id;
    if (ch === 'ch8') return 'lamp';                        // 終幕＋結局：深夜回家的暖燈
    if (state.split || ch === 'ch7') return 'thaw';         // 第七幕：用愛感化
    if (ch === 'ch6' && bg === 'home_kitchen') return 'lamp'; // 鴻門宴同一時間，家裡的廚房
    return BG_TONE[bg] || 'morning';
  }
  // 只在對話框要出現時換色，畫面上正在顯示的對話框不會突然變色
  function applyTone() { const t = toneFor(); if (el.game.dataset.tone !== t) el.game.dataset.tone = t; }
  function hideDialog() {
    el.dialog.classList.remove('done', 'prompt');
    if (figsOnStage(true)) {
      el.name.textContent = ''; el.text.textContent = '';
      el.dialog.classList.remove('narr');
      el.dialog.classList.toggle('in-split', state.split);
      if (!el.dialog.classList.contains('show')) applyTone();
      el.dialog.classList.add('show', 'idle');
    } else el.dialog.classList.remove('show', 'idle');
  }
  function syncDialog() {
    if (el.dialog.classList.contains('idle') && !figsOnStage(true)) el.dialog.classList.remove('show', 'idle', 'prompt');
  }
  function typeText(text) {
    const speed = skip ? 0 : SPEEDS[ui.settings().speed] ?? 38;
    el.text.textContent = '';
    if (!speed) { el.text.textContent = text; return Promise.resolve(); }
    return new Promise(res => {
      const t0 = performance.now();
      let shown = 0, done = false;
      const finish = () => { if (done) return; done = true; clearInterval(iv); el.text.textContent = text; typing = null; res(); };
      const iv = setInterval(() => {
        const n = Math.min(text.length, Math.floor((performance.now() - t0) / speed) + 1);
        if (n !== shown) { shown = n; el.text.textContent = text.slice(0, n); }
        if (n >= text.length) finish();
      }, 16);
      typing = { finish };
    });
  }
  async function showText(text, { name = '', narr = false, wasRead = false } = {}) {
    el.name.textContent = name;
    el.dialog.classList.toggle('narr', narr);
    el.dialog.classList.toggle('in-split', state.split);
    el.dialog.classList.remove('done', 'idle', 'prompt');
    if (!el.dialog.classList.contains('show') || el.game.dataset.tone !== toneFor()) applyTone();
    el.dialog.classList.add('show');
    setWaiting('typing');
    const my = session;
    await typeText(text);
    if (my !== session) throw ABORT;
    el.dialog.classList.add('done');
    await waitAdvance(wasRead, text.length);
  }
  function waitAdvance(wasRead, len) {
    setWaiting('line');
    return new Promise((resolve, reject) => {
      pending = { resolve, reject, wasRead, len };
      if (skip) {
        if (wasRead) scheduleAdvance(70);
        else { setSkip(false); ui.toast('已快轉到未讀的句子'); }
      }
      if (auto && !skip) scheduleAuto();
    });
  }
  function scheduleAdvance(ms) {
    clearTimeout(autoTimer);
    autoTimer = setTimeout(() => {
      if (!pending) return;
      if (paused) { pending.resumeAuto = true; return; }
      advance();
    }, ms);
  }
  function scheduleAuto() {
    if (!pending) return;
    const s = ui.settings();
    scheduleAdvance(s.auto * 100 + pending.len * 45);
  }
  function advance() {
    if (!pending) return;
    clearTimeout(autoTimer);
    const p = pending; pending = null;
    audio.sfx('pop');
    p.resolve();
  }

  // ───────────── 玩家輸入 ─────────────
  function onTap(e) {
    if (!el.play.classList.contains('active')) return;
    if (e && e.target.closest('#hud, #menu, #choices, .phone-replies, .panel, #modal, #ending .ending-score')) return;
    if (el.menu.classList.contains('show')) { toggleMenu(false); return; }
    if (paused) return;
    if (cgWait) { const c = cgWait; cgWait = null; c(); return; }
    if (typing) { typing.finish(); return; }
    if (pending) advance();
  }
  el.play.addEventListener('click', onTap);
  el.cg.addEventListener('click', () => { if (cgWait && el.play.classList.contains('active')) onTap(null); });
  document.addEventListener('keydown', e => {
    if (!el.play.classList.contains('active')) return;
    if (e.key === ' ' || e.key === 'Enter') {
      if ($('#modal').classList.contains('show') || $('#settings').classList.contains('show') || el.log.classList.contains('show')) return;
      e.preventDefault();
      onTap(null);
    } else if (e.key === 'Escape') {
      if (el.log.classList.contains('show')) closeLog();
      else if (el.menu.classList.contains('show')) toggleMenu(false);
    }
  });

  function pause() { paused++; clearTimeout(autoTimer); }
  function resume() {
    paused = Math.max(0, paused - 1);
    if (!paused && pending) {
      if (skip && pending.wasRead) scheduleAdvance(70);
      else if (auto) scheduleAuto();
    }
  }

  // ───────────── HUD、選單、紀錄 ─────────────
  function setAff(n, animate) {
    el.affNum.textContent = n;
    el.game.dataset.aff = n;
    if (!animate) return;
    el.aff.classList.remove('pop'); void el.aff.offsetWidth; el.aff.classList.add('pop');
    const f = document.createElement('span');
    f.className = 'aff-float'; f.textContent = `♥ +${animate}`;
    el.aff.appendChild(f);
    setTimeout(() => f.remove(), 2500);
    // 幾顆小愛心從愛心旁邊輕輕飄上去
    [-1, 0, 1].forEach((d, i) => {
      const p = document.createElement('span');
      p.className = 'aff-spark'; p.textContent = '♥';
      p.style.left = `${18 + i * 4}%`; p.style.setProperty('--sx', `${d * 3}cqw`);
      p.style.animationDelay = `${i * 140}ms`;
      el.aff.appendChild(p);
      setTimeout(() => p.remove(), 1900);
    });
    audio.sfx('love');
  }
  function toggleMenu(show) {
    const on = show ?? !el.menu.classList.contains('show');
    if (on === el.menu.classList.contains('show')) return;
    el.menu.classList.toggle('show', on);
    if (on) { pause(); syncMenu(); } else resume();
  }
  function syncMenu() {
    for (const [k, v] of [['auto', auto], ['skip', skip]]) {
      const st = el.menu.querySelector(`[data-menu="${k}"] .state`);
      st.textContent = v ? 'ON' : 'OFF'; st.classList.toggle('on', v);
    }
    el.play.classList.toggle('auto', auto);
    el.play.classList.toggle('skip', skip);
  }
  function setAuto(v) { auto = v; if (v) skip = false; syncMenu(); }
  function setSkip(v) { skip = v; if (v) auto = false; syncMenu(); if (v && typing) typing.finish(); }
  function openLog() {
    el.logList.innerHTML = '';
    if (!state.log.length) el.logList.innerHTML = '<p class="log-empty">還沒有對話紀錄</p>';
    for (const item of state.log) {
      const d = document.createElement('div');
      d.className = `log-item ${item.k}`;
      if (item.n) { const b = document.createElement('b'); b.textContent = item.n; d.appendChild(b); }
      d.appendChild(document.createTextNode(item.t));
      el.logList.appendChild(d);
    }
    el.log.classList.add('show');
    el.logList.scrollTop = el.logList.scrollHeight;
    pause();
  }
  function closeLog() { if (el.log.classList.contains('show')) { el.log.classList.remove('show'); resume(); } }
  function addLog(k, n, t) {
    if (restoring) { const l = state.log[state.log.length - 1]; if (l && l.k === k && l.n === n && l.t === t) return; }
    state.log.push({ k, n, t });
    if (state.log.length > 400) state.log.shift();
  }

  el.menu.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    const what = b.dataset.menu;
    toggleMenu(false);
    if (what === 'log') openLog();
    else if (what === 'auto') { setAuto(!auto); if (auto && pending) scheduleAuto(); ui.toast(auto ? '自動播放：開' : '自動播放：關'); }
    else if (what === 'skip') { setSkip(!skip); if (skip && pending && pending.wasRead) scheduleAdvance(70); ui.toast(skip ? '快轉已讀的句子' : '快轉：關'); }
    else if (what === 'settings') { pause(); ui.openSettings(() => resume()); }
    else if (what === 'home') askHome();
  });
  $('#btn-menu').addEventListener('click', e => { e.stopPropagation(); audio.sfx('pop'); toggleMenu(); });
  el.mute.addEventListener('click', e => { e.stopPropagation(); ui.toggleMute(); });
  el.back.addEventListener('click', e => { e.stopPropagation(); goBack(); });
  el.log.querySelector('[data-action="close-log"]').addEventListener('click', closeLog);
  el.ending.querySelector('[data-action="end-home"]').addEventListener('click', () => { audio.sfx('ding'); exit(); });
  el.ending.querySelector('[data-action="end-again"]').addEventListener('click', () => { audio.sfx('ding'); ui.onNewGame(); });

  async function askHome() {
    if (el.ending.classList.contains('score-on')) { exit(); return; }
    toggleMenu(false);
    pause();
    const yes = await ui.confirm('要回到主畫面嗎？目前進度已自動儲存。', '回主畫面', '繼續遊戲');
    if (yes) exit(); else resume();
  }

  // ───────────── 疊層：章節卡、視角切換、CG ─────────────
  async function chapterCard(ch, ready) {
    el.cardName.textContent = ch.name;
    el.cardTitle.textContent = ch.title;
    el.card.classList.add('on');
    await wait(1200);
    if (ready && !ready.done) {
      const my = session;
      showLoading(ready);
      await ready.promise;
      hideLoading();
      if (my !== session) throw ABORT;
    }
    el.card.classList.remove('on');
    await wait(300);
  }
  async function showCg(id, { unlock = true } = {}) {
    hideDialog();
    el.cgImg.src = cgSrc(id);
    el.cg.classList.add('show');
    await nextFrame();
    el.cg.classList.add('visible');
    if (unlock) unlockCg(id);
    setWaiting('cg');
    await wait(1200);
    await new Promise(res => { cgWait = res; });
    el.cg.classList.remove('visible');
    await wait(500);
    el.cg.classList.remove('show');
  }

  // ───────────── 手機 ─────────────
  function renderPhone() {
    const name = String(state.phone.contact || '').replace(/\s*🐣/u, '');   // 舊存檔裡的名字帶小雞
    el.phoneContact.textContent = '';
    if (state.phone.thread === 'yurou') {
      const a = new Image(); a.className = 'phone-avatar'; a.src = AVATAR_YUROU; a.alt = '';
      el.phoneContact.appendChild(a);
    }
    el.phoneContact.appendChild(document.createTextNode(name));
    el.phoneMsgs.innerHTML = '';
    const msgs = state.threads[state.phone.thread] || [];
    for (const m of msgs.slice(-4)) el.phoneMsgs.appendChild(msgEl(m, true));
  }
  function msgEl(m, older) {
    const d = document.createElement('div');
    // 這是玲玲的手機：訊息都是對方（語柔、Orm）傳來的，一律放左邊
    d.className = `msg them${older ? ' older' : ''}`;
    if (m.photo || m.text === '📷 抱著明太子的自拍') {
      d.classList.add('photo');
      const img = new Image(); img.className = 'ph-img'; img.src = SELFIE_YUROU; img.alt = '語柔的自拍：抱著明太子';
      d.appendChild(img);
    } else d.textContent = m.text;
    return d;
  }
  async function openPhone(contact, thread) {
    if (state.phone.open && state.phone.thread === thread) return;
    if (state.phone.open) await closePhone();
    state.phone = { open: true, contact, thread };
    renderPhone();
    el.phone.classList.remove('leaving', 'with-replies');
    el.phone.classList.add('show');
    el.game.dataset.phone = thread;
    audio.sfx('whoosh');
    // 傳訊息時：人物和背景淡淡退到後面，畫面只留手機；人物淡完才收掉空的對話框
    el.play.classList.add('phone-on');
    // 手機一路滑到畫面正中間；人物淡完以後才收起空白的對話框，下緣不會露出來
    if (el.dialog.classList.contains('show')) { el.dialog.classList.add('idle'); el.dialog.classList.remove('done'); el.name.textContent = ''; el.text.textContent = ''; }
    await wait(420);
    hideDialog();
    await wait(130);
  }
  async function closePhone() {
    if (!state.phone.open) return;
    state.phone = { open: false, contact: '', thread: '' };
    el.phone.classList.add('leaving');
    el.phoneReplies.classList.remove('show');
    el.game.dataset.phone = '';
    await wait(500);
    el.phone.classList.remove('show', 'leaving', 'with-replies');
    // 收起手機：先讓對話框出來，人物再淡回來，下緣不會露出來
    el.play.classList.remove('phone-on');
    if (!el.dialog.classList.contains('show')) hideDialog();
  }
  function pushMsg(thread, m) {
    (state.threads[thread] = state.threads[thread] || []).push(m);
    const node = msgEl(m, false);
    el.phoneMsgs.appendChild(node);
    while (el.phoneMsgs.children.length > 6) el.phoneMsgs.firstChild.remove();
    return node;
  }

  // ───────────── 分割畫面 ─────────────
  async function enterSplit(instant = false) {
    clearStage(instant);
    state.split = true;
    el.split.querySelector('.top .half-bg').style.backgroundImage = `url("${bgSrc(state.bg ? state.bg.id : 'sougetsu_room')}")`;
    el.split.querySelector('.bottom .half-bg').style.backgroundImage = `url("${bgSrc('living_room_night')}")`;
    el.game.dataset.split = '1';
    if (instant) { el.split.classList.add('on'); return; }
    el.split.classList.add('entering', 'on');
    audio.sfx('whoosh');
    await nextFrame();
    el.split.classList.remove('entering');
    await wait(750);
  }
  async function exitSplit() {
    clearStage();
    el.split.classList.add('entering');
    await wait(700);
    el.split.classList.remove('on', 'entering');
    $('.half.top').classList.remove('dim'); $('.half.bottom').classList.remove('dim');
    state.split = false;
    el.game.dataset.split = '';
  }

  // ───────────── 飄雪 ─────────────
  function setSnow(on) {
    state.snow = on;
    el.snow.classList.toggle('on', on);
    if (on && !snowAnim) startSnow();
  }
  function startSnow() {
    const c = el.snow, g = c.getContext('2d');
    const flakes = [];
    let w = 0, h = 0, last = performance.now();
    const fit = () => { const r = c.getBoundingClientRect(); const d = Math.min(2, window.devicePixelRatio || 1); w = c.width = Math.max(1, r.width * d); h = c.height = Math.max(1, r.height * d); };
    fit();
    for (let i = 0; i < 90; i++) flakes.push({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 2.2, s: 0.02 + Math.random() * 0.05, p: Math.random() * 6.28 });
    const step = now => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!state.snow && !c.classList.contains('on')) { snowAnim = null; g.clearRect(0, 0, w, h); return; }
      if (c.width !== Math.round(c.getBoundingClientRect().width * Math.min(2, window.devicePixelRatio || 1))) fit();
      g.clearRect(0, 0, w, h);
      const k = w / 390;
      for (const f of flakes) {
        f.y += f.s * dt * 2.2; f.p += dt * 1.3;
        if (f.y > 1.02) { f.y = -0.02; f.x = Math.random(); }
        const x = (f.x + Math.sin(f.p) * 0.012) * w, y = f.y * h;
        g.beginPath(); g.fillStyle = `rgba(255,255,255,${0.55 + f.r / 6})`;
        g.arc(x, y, f.r * k, 0, 6.283); g.fill();
      }
      snowAnim = requestAnimationFrame(step);
    };
    snowAnim = requestAnimationFrame(step);
  }

  // ───────────── 事件執行 ─────────────
  async function doScene(ev, instant) {
    clearStage(instant);
    hideDialog();
    state.black = false; state.lampDim = false;
    el.blackout.classList.remove('on');
    state.blur = ev.wake ? 6 : 0;
    state.wake = ev.wake ? 3 : 0;
    el.bgLayer.classList.remove('waking');
    setBg(ev.bg, ev.filter, instant);
    if (ev.bgm) { state.bgm = ev.bgm; audio.play(ev.bgm); }
    el.game.dataset.bg = ev.bg;
    if (!instant) await wait(650);
  }

  async function doPov(ch, idx, ev) {
    hideDialog();
    if (ev.mode === 'split') { await enterSplit(); return idx + 1; }
    if (ev.mode === 'splitEnd') { await exitSplit(); return idx + 1; }
    const short = ev.mode === 'short';
    el.pov.classList.toggle('corner', short);
    el.povName.textContent = ev.name || '';
    el.pov.classList.add('on');
    await wait(short ? 350 : 550);
    clearStage(true);
    if (state.phone.open) { state.phone.open = false; el.phone.classList.remove('show', 'leaving'); }
    state.interlude = short;
    el.vignette.classList.toggle('on', short);
    el.pov.classList.add('name');
    // 黑幕底下先把下一個場景換好
    let next = idx + 1;
    if (ch.events[next] && ch.events[next].t === 'scene') { await doScene(ch.events[next], true); next++; }
    await wait(short ? 700 : 1300);
    el.pov.classList.remove('name');
    await wait(200);
    el.pov.classList.remove('on');
    await wait(450);
    return next;
  }

  async function doEffect(ev) {
    hideDialog();
    switch (ev.kind) {
      case 'phoneBuzz':
        el.play.classList.remove('shake'); void el.play.offsetWidth; el.play.classList.add('shake');
        audio.sfx('buzz');
        try { if (navigator.vibrate) navigator.vibrate([80, 60, 80]); } catch { /* 不支援就略過 */ }
        await wait(320);
        el.play.classList.remove('shake');
        await openPhone('語柔', 'yurou');
        break;
      case 'fadeBlack':
        if (ev.lamp) {
          state.lampDim = true; applyBgFilter();
          await wait(700);
          audio.sfx('click');
        }
        if (ev.bgmFade) { audio.fadeOut(1.2); state.bgm = null; }
        state.black = true;
        el.blackout.classList.add('on');
        await wait(1100);
        break;
      case 'cg':
        await showCg(ev.cg);
        break;
      case 'shake':
        el.play.classList.add('shake'); await wait(320); el.play.classList.remove('shake');
        break;
      case 'flash':
        el.blackout.style.background = '#fff'; el.blackout.classList.add('on'); await wait(400);
        el.blackout.classList.remove('on'); await wait(600); el.blackout.style.background = '';
        break;
      default: break;
    }
  }

  function wakeStep() {
    if (state.wake > 0) {
      state.wake--;
      state.blur = Math.round((6 * state.wake) / 3);
      el.bgLayer.classList.add('waking');
      applyBgFilter();
    }
  }

  async function doSpeech(ch, idx, ev) {
    if (state.phone.open && ev.t !== 'phone' && state.phone.thread === 'orm') await closePhone();
    wakeStep();
    state.tick++;
    let half = null;
    if (ev.t === 'line' && ev.char) {
      const slot = placeChar(ev.char);
      const sprite = ev.sprite || state.lastSprite[ev.char] || STORY.characters[ev.char].defaultSprite;
      state.lastSprite[ev.char] = sprite;
      state.spoke[ev.char] = state.tick;
      state.stage[slot] = { char: ev.char, sprite };
      renderSlot(slot, state.stage[slot], { hop: !!ev.hop && !restoring });
      half = ev.char === 'yurou' ? 'bottom' : 'top';
      setSpeaking(ev.char, half);
    } else {
      half = ev.t === 'narr' ? (ev.who === '語柔' ? 'bottom' : 'top') : 'top';
      setSpeaking(null, half);
    }
    el.game.dataset.stage = JSON.stringify(state.stage);
    remember(persist(idx));
    const wasRead = markRead(ch.id, idx);
    if (ev.t === 'phone') {
      addLog('phone', ev.from, ev.text);
      await openPhone(ev.from, ev.from === 'Orm' ? 'orm' : ev.from);
      hideDialog();
      el.phoneReplies.innerHTML = '<p class="hint">點擊畫面繼續 ▼</p>';
      el.phoneReplies.classList.add('show');
      if (!restoring) {
        const typingBubble = pushMsg(state.phone.thread, { me: false, text: '・・・' });
        typingBubble.classList.add('typing');
        state.threads[state.phone.thread].pop();
        await wait(skip ? 100 : 650);
        typingBubble.remove();
      }
      const already = (state.threads[state.phone.thread] || []).some(m => m.text === ev.text);
      if (!already) { pushMsg(state.phone.thread, { me: false, text: ev.text }); audio.sfx('sent'); }
      else if (restoring) renderPhone();
      restoring = false;
      await waitAdvance(wasRead, ev.text.length);
      el.phoneReplies.classList.remove('show');
      return idx + 1;
    }
    if (ev.t === 'narr') addLog('narr', '', ev.text);
    else addLog('line', ev.who, `「${ev.text}」`);
    restoring = false;
    await showText(ev.text, { name: ev.t === 'line' ? ev.who : '', narr: ev.t === 'narr', wasRead });
    return idx + 1;
  }

  async function doChoice(ch, idx, ev) {
    hideDialog();
    remember(persist(idx));
    restoring = false;
    if (skip) { setSkip(false); }
    const msgMode = ev.tag === '語柔的訊息';
    const inSplit = ev.tag === '語柔的回答' && state.split;
    if (msgMode) {
      if (!state.phone.open || state.phone.thread !== 'yurou') {
        audio.sfx('buzz');
        try { if (navigator.vibrate) navigator.vibrate([80, 60, 80]); } catch { /* 略過 */ }
        await openPhone('語柔', 'yurou');
      }
    }
    if (inSplit) setSpeaking(null, 'bottom');
    const pick = await new Promise(resolve => {
      const host = msgMode ? el.phoneReplies : el.choices;
      host.innerHTML = '';
      if (msgMode) {
        el.phone.classList.add('with-replies');
        const h = document.createElement('p'); h.className = 'hint'; h.textContent = ev.q; host.appendChild(h);
      } else if (inSplit) {
        const q = document.createElement('div'); q.className = 'question'; q.textContent = ev.q; host.appendChild(q);
      } else {
        // 題目寫在對話框裡：對話框也順便蓋住立繪的切口
        el.name.textContent = ''; el.text.textContent = ev.q;
        el.dialog.classList.remove('narr', 'idle', 'done', 'in-split');
        applyTone();
        el.dialog.classList.add('show', 'prompt');
      }
      el.choices.classList.toggle('in-split', inSplit);
      el.choices.classList.toggle('in-box', !inSplit && !msgMode);
      ev.options.forEach((o, i) => {
        const b = document.createElement('button');
        b.className = msgMode ? 'reply-btn' : 'choice-btn';
        b.dataset.choice = o.key;
        if (msgMode) {
          b.textContent = o.msg;
          if (o.attach) { const a = document.createElement('span'); a.className = 'att'; a.textContent = `📎 ${o.attach}`; b.appendChild(a); }
        } else b.textContent = o.text;
        b.addEventListener('click', e => {
          e.stopPropagation();
          if (paused || host.dataset.locked) return;
          host.dataset.locked = '1';
          b.classList.add('picked');
          host.querySelectorAll('button').forEach(x => { if (x !== b) x.classList.add('faded'); });
          audio.sfx('ding');
          resolve(i);
        });
        host.appendChild(b);
      });
      delete host.dataset.locked;
      host.classList.add('show');
      setWaiting('choice');
    });
    const opt = ev.options[pick];
    addLog('choice', '', msgMode ? `📱「${opt.msg}」` : opt.text);
    await wait(260);
    el.choices.classList.remove('show', 'in-split', 'in-box');
    el.phoneReplies.classList.remove('show');
    el.choices.innerHTML = '';
    el.phoneReplies.innerHTML = '';
    el.phone.classList.remove('with-replies');
    if (el.dialog.classList.contains('prompt')) hideDialog();
    state.aff += opt.score;
    setAff(state.aff, opt.score);
    if (msgMode) {
      await wait(200);
      pushMsg('yurou', { me: false, text: opt.msg });
      audio.sfx('sent');
      if (opt.attach) {
        await wait(350);
        const m = { me: false, photo: 'selfie', text: '📷 抱著明太子的自拍' };
        el.phoneMsgs.appendChild(msgEl(m, false));
        state.threads.yurou.push(m);
      }
      await wait(1000);
    } else {
      await wait(400);
    }
    return opt.start;
  }

  async function doEnding() {
    hideDialog();
    setWaiting('ending');
    if (state.phone.open) await closePhone();
    el.blackout.classList.add('on');
    audio.play(STORY.ending.bgm, 2);
    state.bgm = STORY.ending.bgm;
    await wait(1100);
    clearStage(true);
    if (state.split) { el.split.classList.remove('on'); state.split = false; }
    state.interlude = false; el.vignette.classList.remove('on');
    state.lampDim = false; state.blur = 0;
    setBg(STORY.ending.bg, null, true);
    el.game.dataset.bg = STORY.ending.bg;
    setSnow(false);   // 結局畫面不下雪
    el.blackout.classList.remove('on');
    state.black = false;
    el.play.classList.add('no-hud');
    $('.he', el.ending).textContent = STORY.ending.title;
    $('.he-sub', el.ending).textContent = STORY.ending.subtitle;
    el.ending.className = 'show';
    await nextFrame();
    el.ending.classList.add('title-on');
    await wait(1800);
    await tapOrWait(2500);

    // 依好感度顯示彩蛋台詞
    const eggs = STORY.ending.eggs;
    const aff = state.aff;
    const egg = eggs.find(e => aff >= e.min && aff <= e.max) || (aff > eggs[0].max ? eggs[0] : eggs[eggs.length - 1]);
    el.ending.classList.add('raised');
    await wait(500);
    const char = egg.char || 'yurou';
    const sprite = egg.sprite || STORY.characters[char].defaultSprite;
    state.stage = { L: null };
    state.stage[PREF_SIDE[char] === 'R' ? 'R' : 'L'] = { char, sprite };
    renderStage(false);
    setSpeaking(egg.t === 'line' ? char : null);
    addLog(egg.t, egg.t === 'line' ? egg.who : '', egg.text);
    await showText(egg.text, { name: egg.t === 'line' ? egg.who : '', narr: egg.t === 'narr' });
    clearStage();
    hideDialog();
    if (egg.cg) await showCg(egg.cg);

    // 破關：解鎖全部章節，清掉進行中的存檔
    saveKey('cleared', true);
    saveKey('unlocked', STORY.chapters.map(c => c.id));
    removeKey('save');
    $('.score-line', el.ending).innerHTML = `<span class="heart">♥</span> 玲玲好感度 ${aff} / ${STORY.maxScore}`;
    el.ending.classList.add('score-on');
    setWaiting('ending-score');
  }
  function tapOrWait(ms) {
    return new Promise(res => {
      const my = session;
      const t = setTimeout(() => { cgWait = null; res(); }, T(ms));
      cgWait = () => { clearTimeout(t); if (my === session) res(); };
    });
  }

  async function exec(ch, idx) {
    const ev = ch.events[idx];
    el.game.dataset.idx = idx;
    switch (ev.t) {
      case 'scene': await doScene(ev, false); return idx + 1;
      case 'bg':
        setBg(ev.bg, ev.filter, false);
        el.game.dataset.bg = ev.bg;
        await wait(650);
        return idx + 1;
      case 'snow': setSnow(ev.on); return idx + 1;
      case 'pov': return doPov(ch, idx, ev);
      case 'effect': await doEffect(ev); return idx + 1;
      case 'merge': if (ev.closePhone) await closePhone(); return idx + 1;
      case 'phoneClose': await closePhone(); return idx + 1;
      case 'goto': return ev.to;
      case 'choice': return doChoice(ch, idx, ev);
      case 'line': case 'narr': case 'phone': return doSpeech(ch, idx, ev);
      case 'ending': await doEnding(); return ch.events.length;
      default: console.warn('未知事件', ev); return idx + 1;
    }
  }

  async function chapterStart(ch) {
    unlockChapter(ch.id);
    const snaps = loadKey('snapshots', {});
    snaps[ch.id] = state.aff;
    saveKey('snapshots', snaps);
    state.chapter = ch.id;
    el.game.dataset.chapter = ch.id;
    hideDialog();
    if (state.phone.open) await closePhone();
    clearStage();
    // 換幕時連背景一起淡掉：幕卡後面是全黑，下一幕的第一個場景再從黑畫面淡入
    // （以前幕卡消失後會先閃回上一幕的背景）
    state.bg = null; delete el.game.dataset.bg;
    el.bgA.classList.remove('show'); el.bgB.classList.remove('show');
    el.tint.classList.remove('night');
    state.interlude = false; el.vignette.classList.remove('on');
    persist(0);
    const ready = ensureChapter(ch);
    await chapterCard(ch, ready);
    // 這一幕開演時，順便在背景先載下一幕
    const next = STORY.chapters[CH_INDEX[ch.id] + 1];
    if (next) ensureChapter(next);
  }
  let loadingTimer = null;
  function showLoading(r) {
    const upd = () => { el.loadingNum.textContent = r.total ? `${Math.min(r.loaded, r.total)} / ${r.total}` : ''; };
    upd();
    clearInterval(loadingTimer);
    loadingTimer = setInterval(upd, 200);
    el.loading.classList.add('on');
  }
  function hideLoading() { clearInterval(loadingTimer); loadingTimer = null; el.loading.classList.remove('on'); }

  async function run(chIdx, idx, resumed) {
    const my = ++session;
    try {
      while (chIdx < STORY.chapters.length) {
        const ch = STORY.chapters[chIdx];
        if (idx === 0 && !resumed) await chapterStart(ch);
        resumed = false;
        while (idx < ch.events.length) {
          if (my !== session) return;
          idx = await exec(ch, idx);
        }
        if (ch.events.some(e => e.t === 'ending')) return;
        chIdx++; idx = 0;
      }
    } catch (e) {
      if (e !== ABORT) { console.error(e); throw e; }
    }
  }

  // ───────────── 畫面還原 ─────────────
  function resetView() {
    session++;
    if (pending) { pending = null; }
    if (typing) typing = null;
    cgWait = null;
    clearTimeout(autoTimer);
    paused = 0;
    auto = false; skip = false; syncMenu();
    toggleMenu(false);
    el.menu.classList.remove('show');
    el.log.classList.remove('show');
    el.choices.classList.remove('show', 'in-split', 'in-box'); el.choices.innerHTML = '';
    hideDialog();
    hideLoading();
    el.phone.classList.remove('show', 'leaving', 'with-replies'); el.phoneReplies.classList.remove('show');
    el.split.classList.remove('on', 'entering');
    $('.half.top').classList.remove('dim'); $('.half.bottom').classList.remove('dim');
    el.pov.classList.remove('on', 'name'); el.card.classList.remove('on');
    el.cg.classList.remove('show', 'visible');
    el.ending.className = '';
    el.play.classList.remove('no-hud', 'shake', 'phone-on');
    el.blackout.classList.remove('on');
    el.vignette.classList.remove('on');
    el.snow.classList.remove('on');
    el.bgA.classList.remove('show'); el.bgB.classList.remove('show');
    el.bgLayer.style.filter = ''; el.bgLayer.style.transform = '';
    el.tint.classList.remove('night');
    for (const s of Object.values(slotEl)) s.innerHTML = '';
    el.dialog.classList.remove('show', 'idle', 'prompt', 'done');
    for (const k of ['chapter', 'idx', 'bg', 'split', 'phone', 'stage', 'waiting']) delete el.game.dataset[k];
    lastWaiting = ''; el.back.disabled = true;
  }

  function applyState() {
    if (state.bg) { setBg(state.bg.id, state.bg.filter, true); el.game.dataset.bg = state.bg.id; }
    applyBgFilter();
    if (state.split) {
      el.split.querySelector('.top .half-bg').style.backgroundImage = `url("${bgSrc(state.bg ? state.bg.id : 'sougetsu_room')}")`;
      el.split.querySelector('.bottom .half-bg').style.backgroundImage = `url("${bgSrc('living_room_night')}")`;
      el.split.classList.add('on'); el.game.dataset.split = '1';
    }
    renderStage(true);
    setSpeaking(null);
    el.vignette.classList.toggle('on', state.interlude);
    el.blackout.classList.toggle('on', state.black);
    if (state.snow) setSnow(true);
    if (state.phone.open) {
      renderPhone();
      el.play.classList.add('phone-on');
      el.phone.classList.add('show');
      el.game.dataset.phone = state.phone.thread;
    }
    setAff(state.aff, 0);
    if (state.bgm) audio.play(state.bgm); else audio.fadeOut(0.5);
  }

  function exit() {
    resetView();
    ui.onExit();
  }

  // ───────────── 對外 ─────────────
  return {
    newGame() {
      resetView();
      history = [];
      state = freshState(0);
      setAff(0, 0);
      run(0, 0, false);
    },
    startChapter(chId) {
      resetView();
      history = [];
      const ch = chapterOf(chId);
      const snaps = loadKey('snapshots', {});
      const aff = typeof snaps[chId] === 'number' ? snaps[chId] : ch.minBefore;
      state = freshState(aff);
      state.chapter = chId;
      setAff(aff, 0);
      run(CH_INDEX[chId], 0, false);
      return aff;
    },
    resume(save) {
      resetView();
      history = [];
      state = { ...freshState(), ...save.state };
      const chIdx = CH_INDEX[state.chapter];
      if (chIdx == null) return false;
      el.game.dataset.chapter = state.chapter;
      const my = session;
      const ready = ensureChapter(STORY.chapters[chIdx]);
      const go = () => {
        if (my !== session) return;
        hideLoading();
        restoreSnapshot(state);
      };
      if (ready.done) go();
      else { el.blackout.classList.add('on'); showLoading(ready); ready.promise.then(go); }
      return true;
    },
    stop() { resetView(); history = []; },
    back() { goBack(); },
    canBack() { return !el.back.disabled; },
    syncMute(muted) { el.mute.classList.toggle('muted', !!muted); el.mute.setAttribute('aria-label', muted ? '開啟聲音' : '靜音'); },
    preload() {
      // 一幕一幕依序載，第一幕最先好；最後再補上沒用到的立繪
      (async () => {
        for (const ch of STORY.chapters) await ensureChapter(ch).promise;
        for (const s of ALL_SPRITES) loadImage(spriteSrc(s));
      })();
    },
    debug() {
      return {
        chapter: state.chapter, idx: state.idx, aff: state.aff, bg: state.bg, bgm: state.bgm,
        stage: state.stage, split: state.split, phone: state.phone.open ? state.phone.thread : null,
        waiting: lastWaiting, black: state.black, snow: state.snow, interlude: state.interlude,
        dom: {
          sprites: [...document.querySelectorAll('#screen-play .fig:not(.leave)')].map(f => {
            const imgs = f.querySelectorAll('img:not(.shade)');
            return { slot: f.parentElement.dataset.slot, char: f.dataset.char, sprite: imgs.length ? imgs[imgs.length - 1].dataset.sprite : null };
          }),
          dialog: el.dialog.classList.contains('show') ? el.text.textContent : null,
          name: el.name.textContent,
        },
      };
    },
  };
}
