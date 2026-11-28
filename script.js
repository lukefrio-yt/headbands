(function () {
  'use strict';

  /* ============================================================
     DATA
     ============================================================ */

  // CATEGORIES loaded from words1.js and words2.js

  const DIFF = {
    easy: { id: 'easy', name: 'Snadná', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>', mult: 1, color: 'green', desc: '×1 body' },
    normal: { id: 'normal', name: 'Normální', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 3"/></svg>', mult: 1.5, color: 'cyan', desc: '×1,5 body' },
    hard: { id: 'hard', name: 'Těžká', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>', mult: 2, color: 'red', desc: '×2 body' },
  };

  const TIME_OPTIONS = [30, 60, 90, 120];

  const CONTROLS = [
    { id: 'gyro', name: 'Gyroskop', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/></svg>', desc: 'náklon telefonu (mobil)' },
    { id: 'keys', name: 'Šipky (PC)', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.001"/><path d="M10 8h.001"/><path d="M14 8h.001"/><path d="M18 8h.001"/><path d="M8 12h.001"/><path d="M12 12h.001"/><path d="M16 12h.001"/><path d="M7 16h10"/></svg>', desc: '↓ správně · ↑ přeskočit' },
    { id: 'buttons', name: 'Tlačítka', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><rect width="14" height="20" x="5" y="2" rx="7"/><path d="M12 6v4"/></svg>', desc: 'klikací tlačítka na obrazovce' },
  ];

  const SHOP = [
    { id: 'f-gold', name: 'Zlatý rámeček', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><rect width="18" height="18" x="3" y="3" rx="3"/></svg>', type: 'frame', cost: 600, desc: 'Zlatý lesklý rámeček okolo slova' },
    { id: 'f-cyan', name: 'Neonový cyan rámeček', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><rect width="18" height="18" x="3" y="3" rx="3"/></svg>', type: 'frame', cost: 250, desc: 'Cyanová záře okolo slova' },
    { id: 'f-magenta', name: 'Neonová magenta', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><rect width="18" height="18" x="3" y="3" rx="3"/></svg>', type: 'frame', cost: 250, desc: 'Magenta rámeček' },
    { id: 'f-rainbow', name: 'Duhový rámeček', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><path d="M22 17a10 10 0 0 0-20 0"/><path d="M18 17a6 6 0 0 0-12 0"/><path d="M14 17a2 2 0 0 0-4 0"/></svg>', type: 'frame', cost: 800, desc: 'Animovaný duhový rámeček' },
    { id: 'f-diamond', name: 'Diamantový rámeček', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/></svg>', type: 'frame', cost: 1200, desc: 'Extrémně vzácný bílý rám' },

    { id: 'w-cyan', name: 'Cyanová písmena', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" x2="15" y1="20" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/></svg>', type: 'word', cost: 150, desc: 'Slovo v cyanové barvě' },
    { id: 'w-magenta', name: 'Magenta písmena', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" x2="15" y1="20" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/></svg>', type: 'word', cost: 150, desc: 'Slovo v magentě' },
    { id: 'w-green', name: 'Zelená písmena', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" x2="15" y1="20" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/></svg>', type: 'word', cost: 150, desc: 'Slovo v zelené' },
    { id: 'w-gold', name: 'Zlatá písmena', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>', type: 'word', cost: 400, desc: 'Zlatý text s leskem' },
    { id: 'w-rainbow', name: 'Duhová písmena', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><path d="M22 17a10 10 0 0 0-20 0"/><path d="M18 17a6 6 0 0 0-12 0"/><path d="M14 17a2 2 0 0 0-4 0"/></svg>', type: 'word', cost: 600, desc: 'Animovaný duhový text' },
    { id: 'w-fire', name: 'Ohnivá písmena', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>', type: 'word', cost: 500, desc: 'Hořící text' },

    { id: 'bg-disco', name: 'Diskotéka', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8"/><path d="M3.6 15h16.8"/></svg>', type: 'bg', cost: 700, desc: 'Rotující neonové barvy' },
    { id: 'bg-space', name: 'Vesmír', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><circle cx="12" cy="12" r="9"/><path d="M12 3a14.5 14.5 0 0 0 0 18"/></svg>', type: 'bg', cost: 700, desc: 'Hvězdná obloha' },
    { id: 'bg-aurora', name: 'Polární záře', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>', type: 'bg', cost: 700, desc: 'Plynoucí aurora' },
    { id: 'bg-cyber', name: 'Cyber mrakodrapy', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/></svg>', type: 'bg', cost: 900, desc: 'Neonová mřížka' },
    { id: 'bg-sunset', name: 'Západ slunce', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/></svg>', type: 'bg', cost: 500, desc: 'Teplé barvy' },

    { id: 'fx-trail', name: 'Duhová stopa', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>', type: 'effect', cost: 400, desc: 'Jiskry při správné odpovědi' },
    { id: 'fx-stars', name: 'Hvězdný prach', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>', type: 'effect', cost: 400, desc: 'Hvězdičky při správné odpovědi' },
    { id: 'fx-neon', name: 'Neonové částice', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>', type: 'effect', cost: 350, desc: 'Více částic v pozadí' },

    { id: 'b-x2', name: '2× body', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>', type: 'booster', cost: 400, desc: 'Celkové body na další hru ×2', booster: 'x2' },
    { id: 'b-time', name: '+10 sekund', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/></svg>', type: 'booster', cost: 200, desc: 'Čas navíc 10 s', booster: 'time' },
    { id: 'b-insta', name: '3× body na 1. slova', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>', type: 'booster', cost: 300, desc: 'První 3 slova za trojnásobek', booster: 'insta' },
    { id: 'b-free', name: '3 volné přeskoče', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>', type: 'booster', cost: 150, desc: 'Přeskočená slova se nepočítají', booster: 'free' },
  ];

  /* ============================================================
     ÚČTY (localStorage)
     ============================================================ */

  const LS_USERS = 'hb_users_v1';
  const LS_SESSION = 'hb_session_v1';

  let session = null;

  function loadUsers() {
    try { return JSON.parse(localStorage.getItem(LS_USERS)) || {}; } catch (e) { return {}; }
  }
  function saveUsers(u) { try { localStorage.setItem(LS_USERS, JSON.stringify(u)); } catch (e) {} }

  function sha256(str) {
    if (window.crypto && crypto.subtle) {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(str))
        .then(buf => Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join(''));
    }
    let h = 5381;
    for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) >>> 0;
    return Promise.resolve('f' + h.toString(16));
  }

  function defaultProfile() {
    return {
      coins: 0,
      totalCoinsEarned: 0,
      games: 0,
      wins: 0,
      totalScore: 0,
      bestScore: 0,
      totalGood: 0,
      totalSkip: 0,
      inventory: [],            // vlastněné kosmetické věci
      boosters: {},             // id boostru -> počet
      equipped: { frame: null, word: null, bg: null, effect: null },
    };
  }

  async function register(name, pass) {
    name = name.trim();
    const users = loadUsers();
    if (name.length < 3) return 'Jméno musí mít aspoň 3 znaky.';
    if (pass.length < 8) return 'Heslo musí mít aspoň 8 znaků.';
    if (!/[A-Z]/.test(pass)) return 'Heslo musí obsahovat aspoň 1 velké písmeno.';
    if (!/[0-9]/.test(pass)) return 'Heslo musí obsahovat aspoň 1 číslo.';
    if (users[name]) return 'Účet s tímto jménem už existuje.';
    const salt = Math.random().toString(36).slice(2) + Date.now();
    const hash = await sha256(salt + '::' + pass);
    users[name] = { salt: salt, hash: hash, profile: defaultProfile() };
    saveUsers(users);
    session = { name: name, data: users[name].profile };
    try { localStorage.setItem(LS_SESSION, name); } catch (e) {}
    return null;
  }

  async function login(name, pass) {
    name = name.trim();
    const users = loadUsers();
    const u = users[name];
    if (!u) return 'Účet s tímto jménem neexistuje.';
    const hash = await sha256(u.salt + '::' + pass);
    if (hash !== u.hash) return 'Špatné heslo.';
    session = { name: name, data: u.profile };
    try { localStorage.setItem(LS_SESSION, name); } catch (e) {}
    return null;
  }

  function logout() {
    try { localStorage.removeItem(LS_SESSION); } catch (e) {}
    session = null;
    show('login');
  }

  function saveSession() {
    if (!session || session.guest) return;
    const users = loadUsers();
    if (users[session.name]) users[session.name].profile = session.data;
    else users[session.name] = { salt: 'x', hash: 'x', profile: session.data };
    saveUsers(users);
  }

  /* ============================================================
     POMOCNÉ
     ============================================================ */

  const $ = id => document.getElementById(id);
  const $$ = sel => Array.prototype.slice.call(document.querySelectorAll(sel));

  function shuffle(a) {
    const arr = a.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function fmt(n) { return Number(n).toLocaleString('cs-CZ'); }

  function vibrate(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }

  function show(id) {
    $$('.screen').forEach(s => s.classList.toggle('active', s.dataset.screen === id));
    document.body.classList.toggle('hide-rules', id === 'countdown' || id === 'game');
    document.body.classList.toggle('playing', id === 'countdown' || id === 'game');
  }

  function detectMobile() {
    document.body.classList.toggle('mobile', INPUT.isMobile());
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ============================================================
     ZVUK
     ============================================================ */
  const Audio = (function () {
    let ctx = null;
    function ensure() {
      try {
        if (!ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return null;
          ctx = new AC();
        }
        if (ctx.state === 'suspended') ctx.resume();
      } catch (e) { return null; }
      return ctx;
    }
    function tone(freq, dur, type, vol, when, slideTo) {
      const c = ensure(); if (!c) return;
      const t0 = c.currentTime + (when || 0);
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, t0);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol || 0.15, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(c.destination);
      o.start(t0); o.stop(t0 + dur + 0.05);
    }
    return {
      unlock() { ensure(); },
      select() { tone(980, 0.08, 'square', 0.08); vibrate(20); },
      count() { tone(520, 0.12, 'sine', 0.14); },
      go() { tone(880, 0.14, 'square', 0.16); tone(1320, 0.3, 'square', 0.16, 0.13); vibrate(60); },
      correct() { tone(660, 0.12, 'sine', 0.18); tone(990, 0.18, 'sine', 0.18, 0.1); vibrate(45); },
      skip() { tone(220, 0.22, 'sawtooth', 0.14); tone(160, 0.28, 'sawtooth', 0.14, 0.05); vibrate([90, 50, 90]); },
      over() { tone(440, 0.2, 'triangle', 0.16); tone(330, 0.2, 'triangle', 0.16, 0.18); tone(220, 0.55, 'triangle', 0.18, 0.38); vibrate([120, 60, 120, 60, 200]); },
      buy() { tone(880, 0.1, 'square', 0.1); tone(1175, 0.15, 'square', 0.1, 0.08); tone(1568, 0.2, 'square', 0.1, 0.18); },
      error() { tone(200, 0.2, 'sawtooth', 0.12); },
    };
  })();

  /* ============================================================
     SENZORY + VSTUP
     ============================================================ */

  const INPUT = (function () {
    const UP_SPEED = 20;
    const DOWN_SPEED = 20;
    const DEV_MIN = 8;
    const REST_SPEED = 8;
    const REARM_DEADZONE = 12;
    const BASE_ADAPT = 20;
    const GYRO_COOLDOWN = 400, KEY_COOLDOWN = 120;
    const SUSTAIN = 2;
    const POS_ALPHA = 0.5, VEL_ALPHA = 0.3;
    const BASE_ALPHA = 0.03;
    let handler = null;
    let active = false;
    let armed = true;
    let lastFire = 0;
    let base = null;
    let posSmooth = null;
    let vel = 0;
    let lastT = 0, lastPos = 0;
    let sustain = 0;
    let debug = null;

    function screenRad() {
      let deg = 0;
      if (screen.orientation && typeof screen.orientation.angle === 'number') deg = screen.orientation.angle;
      else if (typeof window.orientation === 'number') deg = window.orientation;
      if (deg < 0) deg += 360;
      return deg * Math.PI / 180;
    }

    function toScreen(b, g) {
      const rad = screenRad();
      return b * Math.cos(rad) + g * Math.sin(rad);
    }

    function pitchOf(b, g) {
      const br = b * Math.PI / 180, gr = g * Math.PI / 180;
      const z = Math.cos(br) * Math.cos(gr);
      return Math.asin(Math.max(-1, Math.min(1, z))) * 180 / Math.PI;
    }

    function fire(dir, fromKey) {
      const now = performance.now();
      const cd = fromKey ? KEY_COOLDOWN : GYRO_COOLDOWN;
      if (lastFire && now - lastFire < cd) return;
      lastFire = now;
      if (!fromKey) armed = false;
      if (handler) handler(dir);
    }

    function stream(v, b, g) {
      const now = performance.now();
      if (debug) { debug.beta = b; debug.gamma = g; debug.angle = screenRad() * 180 / Math.PI; debug.v = v; debug.pitch = pitchOf(b, g); debug.armed = armed; }

      if (posSmooth === null) { posSmooth = v; lastT = now; return; }
      posSmooth += POS_ALPHA * (v - posSmooth);
      if (lastT > 0) {
        const dt = (now - lastT) / 1000;
        if (dt > 0) vel += VEL_ALPHA * ((posSmooth - lastPos) / dt - vel);
      }
      lastT = now; lastPos = posSmooth;

      if (base === null) base = posSmooth;
      else if (Math.abs(posSmooth - base) < BASE_ADAPT) base += BASE_ALPHA * (posSmooth - base);
      const dev = posSmooth - base;
      if (debug) { debug.pos = posSmooth; debug.vel = vel; debug.base = base; debug.dev = dev; }

      if (now - lastFire < GYRO_COOLDOWN) return;
      if (!armed) {
        if (Math.abs(vel) < REST_SPEED && Math.abs(dev) < REARM_DEADZONE) armed = true;
        return;
      }

      if (vel < -DOWN_SPEED && dev < -DEV_MIN) {
        sustain = Math.max(1, sustain + 1);
        if (sustain >= SUSTAIN) { sustain = 0; fire('down', false); }
      } else if (vel > UP_SPEED && dev > DEV_MIN) {
        sustain = Math.max(1, sustain + 1);
        if (sustain >= SUSTAIN) { sustain = 0; fire('up', false); }
      } else {
        sustain = 0;
      }
    }

    function onOri(e) {
      if (!active) return;
      let b = e.beta, g = e.gamma;
      if (b == null && g != null) { stream(-g, b, g); return; }
      if (b == null) return;
      stream(toScreen(b, g), b, g);
    }

    function onKey(e) {
      if (!active) return;
      let dir = null;
      if (['ArrowDown', 'KeyS', 'ArrowRight'].indexOf(e.code) > -1) dir = 'down';
      else if (['ArrowUp', 'KeyW', 'ArrowLeft'].indexOf(e.code) > -1) dir = 'up';
      if (!dir) return;
      e.preventDefault();
      fire(dir, true);
    }

    return {
      start(handlerFn) {
        this.stop();
        handler = handlerFn;
        active = true;
        armed = true; lastFire = 0;
        base = null; posSmooth = null; vel = 0; lastT = 0; lastPos = 0; sustain = 0;
        if (window.DeviceOrientationEvent) window.addEventListener('deviceorientation', onOri, true);
        window.addEventListener('keydown', onKey, true);
      },
      stop() {
        active = false; handler = null;
        if (window.DeviceOrientationEvent) window.removeEventListener('deviceorientation', onOri, true);
        window.removeEventListener('keydown', onKey, true);
      },
      resetCal() { armed = true; lastFire = 0; base = null; posSmooth = null; vel = 0; lastT = 0; lastPos = 0; sustain = 0; },
      setDebug(d) { debug = d; },
      startProbe(d) {
        if (!window.DeviceOrientationEvent) return;
        const fn = (e) => {
          d.alpha = e.alpha; d.beta = e.beta; d.gamma = e.gamma;
          d.angle = screenRad() * 180 / Math.PI;
          const b = e.beta == null ? 0 : e.beta;
          const g = e.gamma == null ? 0 : e.gamma;
          d.v = (e.beta == null) ? -g : toScreen(b, g);
          d.pitch = (e.beta == null) ? null : pitchOf(b, g);
        };
        window.addEventListener('deviceorientation', fn, true);
      },
      canRequestPermission() {
        return !!(window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === 'function');
      },
      requestPermission() {
        if (!window.DeviceOrientationEvent || typeof DeviceOrientationEvent.requestPermission !== 'function') return Promise.resolve(true);
        return DeviceOrientationEvent.requestPermission().then(r => r === 'granted').catch(() => false);
      },
      hasGyro() { return !!window.DeviceOrientationEvent; },
      isMobile() { return window.matchMedia('(pointer: coarse)').matches; },
    };
  })();

  /* ============================================================
     ČÁSTICE + KONFETI
     ============================================================ */

  const PARTICLES_COLORS = ['#00f0ff', '#ff2bd6', '#00ff9d', '#ffe600', '#8a2bff'];

  function spawnBgParticles() {
    const wrap = $('particles');
    const n = 26;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      const size = 2 + Math.random() * 4;
      s.style.left = Math.random() * 100 + '%';
      s.style.width = s.style.height = size + 'px';
      s.style.background = PARTICLES_COLORS[i % PARTICLES_COLORS.length];
      s.style.boxShadow = '0 0 8px ' + s.style.background;
      s.style.animationDuration = (6 + Math.random() * 8) + 's';
      s.style.animationDelay = (-Math.random() * 12) + 's';
      s.style.opacity = '0.7';
      wrap.appendChild(s);
    }
  }

  function spawnBurst(colors, count) {
    const c = $('confetti');
    c.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const s = document.createElement('span');
      s.style.left = Math.random() * 100 + 'vw';
      s.style.background = colors[i % colors.length];
      s.style.animationDuration = (1.6 + Math.random() * 1.6) + 's';
      s.style.animationDelay = (Math.random() * 0.4) + 's';
      s.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
      c.appendChild(s);
    }
    setTimeout(() => { c.innerHTML = ''; }, 3800);
  }

  function burstOnCorrect() {
    const fx = session.data.equipped.effect;
    if (!fx) return;
    if (fx === 'fx-trail') spawnBurst(['#00f0ff', '#ff2bd6', '#00ff9d', '#ffe600'], 18);
    else if (fx === 'fx-stars') spawnBurst(['#fff', '#ffe600', '#00f0ff'], 16);
    else spawnBurst(['#00f0ff', '#ff2bd6'], 12);
  }

  /* ============================================================
     NASTAVENÍ A STAV HRY
     ============================================================ */

  let settings = { diff: 'normal', time: 60, control: 'keys', boosters: [] };
  let currentCategory = null;
  let deck = [], index = 0, history = [], timeLeft = 0, endAt = 0, timerId = null;
  let answersCount = 0, freeSkipsLeft = 0, usedSkips = 0, boosterX2 = false, boosterInsta = false;

  function buildDeck(cat) {
    const out = [];
    cat.words.forEach(w => out.push({ w: w, base: 1 }));
    (cat.hard || []).forEach(w => out.push({ w: w, base: 2 }));
    return shuffle(out);
  }

  function goodCount() { return history.filter(h => h.result === 'good').length; }
  function skipCount() { return history.filter(h => h.result === 'bad').length; }

  /* ============================================================
     RENDER: MENU / KATEGORIE / NASTAVENÍ
     ============================================================ */

  function renderMenu() {
    $('playerName').textContent = session.name;
    $('playerAvatar').textContent = session.name.charAt(0);
    $('menuCoins').textContent = fmt(session.data.coins) + ' C';
    $('guestTag').classList.toggle('hidden', !session.guest);
    document.body.className = session.data.equipped.bg ? 'theme-' + session.data.equipped.bg.replace('bg-', '') : '';
    document.body.classList.add('menu-mode');
  }

  function renderCategories() {
    const grid = $('categoryGrid');
    grid.innerHTML = '';
    CATEGORIES.forEach((cat, i) => {
      const btn = document.createElement('button');
      btn.className = 'category-card';
      btn.style.setProperty('--i', i);
      btn.innerHTML =
        '<span class="cat-icon">' + cat.icon + '</span>' +
        '<span class="cat-name">' + esc(cat.name) + '</span>';
      btn.addEventListener('click', () => openSettings(cat));
      grid.appendChild(btn);
    });
  }

  function openSettings(cat) {
    Audio.unlock();
    Audio.select();
    currentCategory = cat;
    settings = {
      diff: 'normal',
      time: 60,
      control: INPUT.isMobile() ? 'gyro' : 'keys',
      boosters: [],
    };
    $('settingsCatName').textContent = cat.name;
    renderSettings();
    show('settings');
  }

  function optCard(content, i, accentClass) {
    const el = document.createElement('button');
    el.className = 'opt-card' + (accentClass ? ' ' + accentClass : '');
    el.style.setProperty('--i', i);
    el.innerHTML = content;
    return el;
  }

  function renderSettings() {
    // Obtížnost
    const dc = $('diffCards');
    dc.innerHTML = '';
    Object.keys(DIFF).forEach((key, i) => {
      const d = DIFF[key];
      const card = optCard(
        '<span class="opt-name">' + d.icon + ' ' + d.name + '</span>' +
        '<span class="opt-sub">' + d.desc + '</span>', i, d.color);
      card.classList.toggle('on', settings.diff === key);
      card.addEventListener('click', () => {
        settings.diff = key;
        renderSettings();
      });
      dc.appendChild(card);
    });
    const mult = DIFF[settings.diff].mult;
    $('diffHint').textContent =
      'Slovo za 1 bod → ' + (mult === 1 ? '1' : mult === 1.5 ? '1,5' : '2') +
      ' bodu · ×2 slova → ' + (mult * 2) + ' bodů · ×3 → ' + (mult * 3) + ' bodů';

    // Čas
    const tc = $('timeChips');
    tc.innerHTML = '';
    TIME_OPTIONS.forEach((t, i) => {
      const card = optCard('<span class="opt-name">' + t + ' s</span>', i);
      card.classList.toggle('on', settings.time === t);
      card.addEventListener('click', () => {
        settings.time = t;
        renderSettings();
      });
      tc.appendChild(card);
    });

    // Ovládání
    const cc = $('controlCards');
    cc.innerHTML = '';
    CONTROLS.forEach((c, i) => {
      const card = optCard(
        '<span class="opt-name">' + c.icon + ' ' + c.name + '</span>' +
        '<span class="opt-sub">' + c.desc + '</span>', i, c.id === 'gyro' ? 'cyan' : c.id === 'keys' ? 'purple' : 'gold');
      card.classList.toggle('on', settings.control === c.id);
      card.addEventListener('click', () => {
        settings.control = c.id;
        renderSettings();
      });
      cc.appendChild(card);
    });

    // Boostery
    const block = $('boosterBlock');
    const owned = Object.keys(session.data.boosters).filter(id => session.data.boosters[id] > 0);
    const bc = $('boosterChips');
    bc.innerHTML = '';
    if (owned.length === 0) {
      block.classList.add('hidden');
    } else {
      block.classList.remove('hidden');
      owned.forEach((bid, i) => {
        const item = SHOP.find(x => x.id === bid);
        if (!item) return;
        const on = settings.boosters.indexOf(bid) > -1;
        const card = optCard(
          '<span class="opt-name">' + item.icon + ' ' + item.name + '</span>' +
          '<span class="opt-count">×' + session.data.boosters[bid] + ' kusů</span>', i, 'gold');
        card.classList.toggle('on', on);
        card.addEventListener('click', () => {
          const idx = settings.boosters.indexOf(bid);
          if (idx > -1) settings.boosters.splice(idx, 1);
          else if (settings.boosters.length < 2) settings.boosters.push(bid);
          renderSettings();
        });
        bc.appendChild(card);
      });
    }
  }

  /* ============================================================
     HRA
     ============================================================ */

  function requestLandscape() {
    if (!INPUT.isMobile()) return;
    const el = document.documentElement;
    const fsReq = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
    const doLock = () => {
      try {
        if (screen.orientation && screen.orientation.lock) {
          screen.orientation.lock('landscape').catch(() => {});
        }
      } catch (e) {}
    };
    if (fsReq) {
      try {
        const p = fsReq.call(el);
        if (p && p.then) p.then(doLock).catch(doLock);
        else doLock();
      } catch (e) { doLock(); }
    } else {
      doLock();
    }
  }

  function releaseLandscape() {
    try {
      if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock();
    } catch (e) {}
    const ex = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
    if (ex) { try { ex.call(document); } catch (e) {} }
  }

  async function startGame() {
    if (!currentCategory) { showAppleToast('Nejdřív vyber kategorii.'); return; }
    try {
      Audio.unlock();
      requestLandscape();
      if (settings.control === 'gyro' && INPUT.canRequestPermission()) {
        const ok = await INPUT.requestPermission();
        if (!ok) {
          showAppleToast('Bez povolení gyroskopu náklon nefunguje. Použij tlačítka.');
          settings.control = 'buttons';
        }
      }
      unlockAnswers();
      deck = buildDeck(currentCategory);
      index = 0;
      history = [];
      answersCount = 0;
      usedSkips = 0;

      boosterX2 = settings.boosters.indexOf('b-x2') > -1;
      boosterInsta = settings.boosters.indexOf('b-insta') > -1;
      freeSkipsLeft = settings.boosters.indexOf('b-free') > -1 ? 3 : 0;
      const extraTime = settings.boosters.indexOf('b-time') > -1 ? 10 : 0;

      if (settings.boosters.length) {
        settings.boosters.forEach(bid => { if (session.data.boosters[bid] > 0) session.data.boosters[bid]--; });
        saveSession();
      }

      timeLeft = settings.time + extraTime;

      $('countdownCat').textContent = currentCategory.name;
      $('countdownTip').textContent = INPUT.isMobile() && settings.control === 'gyro'
        ? 'Přilož telefon na čelo – obrazovku k týmu!'
        : '↓ správně · ↑ přeskočit';

      show('countdown');
      INPUT.start(handleTilt);
      countdownLoop(3);
    } catch (e) {
      console.error(e);
      showAppleToast('Chyba při spouštění hry: ' + e.message);
    }
  }

  function countdownLoop(n) {
    $('countdownNum').textContent = n === 0 ? 'TEĎ!' : n;
    const el = $('countdownNum');
    el.classList.remove('pop');
    void el.offsetWidth;
    el.classList.add('pop');
    if (n > 0) Audio.count(); else Audio.go();
    if (n > 0) setTimeout(() => countdownLoop(n - 1), 800);
    else setTimeout(beginPlaying, 600);
  }

  function beginPlaying() {
    show('game');
    $('goodCount').textContent = '0';
    $('skipCount').textContent = '0';
    $('gameCat').textContent = currentCategory.name;
    $('timeChip').classList.remove('low');

    const showButtons = settings.control === 'buttons';
    $('gameControls').classList.toggle('show', showButtons);
    $('gameHint').textContent = settings.control === 'gyro' && INPUT.hasGyro()
      ? 'Nakloň dolů = správně · nahoru = přeskočit'
      : '↓ = správně · ↑ = přeskočit';

    applyCosmetics();
    INPUT.resetCal();
    wakeLock();

    endAt = Date.now() + timeLeft * 1000;
    timerId = setInterval(tick, 250);
    showWord();
  }

  let wl = null;
  function wakeLock() {
    if (!('wakeLock' in navigator)) return;
    navigator.wakeLock.request('screen').then(l => { wl = l; }).catch(() => {});
  }
  function releaseWakeLock() { if (wl) { wl.release().catch(() => {}); wl = null; } }

  function tick() {
    const left = Math.max(0, Math.round((endAt - Date.now()) / 1000));
    $('timeText').textContent = left;
    $('timeChip').classList.toggle('low', left <= 10);
    if (left <= 0) endGame();
  }

  let showWordTimer = null;
  let answerLocked = false;
  let answerLockTimer = null;
  function lockAnswers() {
    answerLocked = true;
    clearTimeout(answerLockTimer);
    answerLockTimer = setTimeout(() => { answerLocked = false; }, 1000);
  }
  function unlockAnswers() {
    answerLocked = false;
    clearTimeout(answerLockTimer);
    clearTimeout(showWordTimer);
    showWordTimer = null;
  }
  function scheduleShowWord() {
    clearTimeout(showWordTimer);
    showWordTimer = setTimeout(() => {
      if ($('game').classList.contains('active')) showWord();
    }, 1000);
  }

  function handleTilt(dir) {
    if (!$('game').classList.contains('active')) return;
    if (dir === 'down') record('good');
    else record('bad');
  }

  function record(result) {
    if (answerLocked) return;
    lockAnswers();
    if (result === 'bad' && freeSkipsLeft > 0 && usedSkips < freeSkipsLeft) {
      usedSkips++;
      index++;
      if (index >= deck.length) { deck = shuffle(deck); index = 0; }
      scheduleShowWord();
      return;
    }
    const entry = deck[index];
    let pts = entry.base;
    if (boosterInsta && answersCount < 3) pts = entry.base * 3;
    pts = Math.round(pts * DIFF[settings.diff].mult);
    answersCount++;
    history.push({ word: entry.w, result: result, base: entry.base, pts: pts });

    index++;
    if (index >= deck.length) { deck = shuffle(deck); index = 0; }

    if (result === 'good') Audio.correct(); else Audio.skip();
    flashResult(result);
    $('goodCount').textContent = goodCount();
    $('skipCount').textContent = skipCount();
    scheduleShowWord();
  }

  function fitWord() {
    const card = $('wordCard');
    const word = $('word');
    word.style.fontSize = '';
    let size = parseFloat(window.getComputedStyle(word).fontSize) || 60;
    while ((card.scrollHeight > card.clientHeight || word.scrollWidth > card.clientWidth) && size > 14) {
      size -= 2;
      word.style.fontSize = size + 'px';
    }
  }

  function showWord() {
    const entry = deck[index];
    $('word').textContent = entry.w;
    const badge = $('wordBadge');
    badge.textContent = '×' + entry.base;
    badge.className = 'word-badge' + (entry.base === 2 ? ' mid' : entry.base === 3 ? ' top' : '');
    fitWord();
  }

  function flashResult(result) {
    const f = $('flash');
    const b = $('flashBadge');
    b.innerHTML = result === 'good'
      ? '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;margin-right:6px"><polyline points="20 6 9 17 4 12"/></svg>SPRÁVNĚ!'
      : '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;margin-right:6px"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>PŘESKOČENO';
    f.classList.remove('good', 'bad', 'show');
    void f.offsetWidth;
    f.classList.add(result, 'show');
    clearTimeout(f._t);
    f._t = setTimeout(() => f.classList.remove('show'), 1000);

    const card = $('wordCard');
    card.classList.remove('good-flash', 'bad-flash');
    void card.offsetWidth;
    card.classList.add(result === 'good' ? 'good-flash' : 'bad-flash');

    if (result === 'good') burstOnCorrect();
  }

  function endGame() {
    clearInterval(timerId);
    timerId = null;
    INPUT.stop();
    unlockAnswers();
    releaseLandscape();
    releaseWakeLock();
    Audio.over();

    let score = history.reduce((s, h) => s + (h.result === 'good' ? h.pts : 0), 0);
    if (boosterX2) score *= 2;
    score = Math.round(score);

    const win = goodCount() >= 5;
    let coins = Math.max(3, Math.round(score / 2) + (win ? 5 : 0));

    // uložení statistik
    const p = session.data;
    p.games++;
    if (win) p.wins++;
    p.totalScore += score;
    if (score > p.bestScore) p.bestScore = score;
    p.totalGood += goodCount();
    p.totalSkip += skipCount();
    p.coins += coins;
    p.totalCoinsEarned += coins;
    saveSession();

    // render výsledků
    $('finalScore').textContent = '0';
    $('coinsGain').textContent = '+' + fmt(coins) + ' C';
    $('winBadge').classList.toggle('hidden', !win);
    $('statGood').textContent = goodCount();
    $('statBad').textContent = skipCount();
    const dName = DIFF[settings.diff].name;
    $('statInfo').textContent = dName.toLowerCase() + ' · ' + timeLeft + ' s' + (boosterX2 ? ' · ×2' : '');

    const list = $('resultsList');
    list.innerHTML = '';
    if (!history.length) {
      list.innerHTML = '<p class="results-empty">Žádná slova – zkus to znovu!</p>';
    } else {
      history.forEach((h, i) => {
        const li = document.createElement('li');
        li.className = 'li ' + h.result;
        li.style.setProperty('--i', i);
        const mark = document.createElement('span');
        mark.className = 'mark';
        mark.innerHTML = h.result === 'good'
          ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
          : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
        const w = document.createElement('span');
        w.className = 'r-word';
        w.textContent = h.word;
        const pts = document.createElement('span');
        pts.className = 'r-pts';
        pts.textContent = (h.result === 'good' ? '+' : '−') + h.pts + ' b';
        li.appendChild(mark); li.appendChild(w); li.appendChild(pts);
        list.appendChild(li);
      });
    }

    show('results');
    animateScore(score);
    if (win) {
      spawnBurst(['#ffd700', '#00f0ff', '#ff2bd6', '#00ff9d', '#ffe600'], 80);
    }
  }

  function animateScore(target) {
    const el = $('finalScore');
    const dur = 900, t0 = performance.now();
    el.classList.add('counting');
    function frame(t) {
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(frame);
      else {
        el.textContent = target;
        el.classList.remove('counting');
        el.classList.add('bump');
        setTimeout(() => el.classList.remove('bump'), 500);
      }
    }
    requestAnimationFrame(frame);
  }

  function applyCosmetics() {
    const card = $('wordCard');
    card.className = 'word-card';
    const fr = session.data.equipped.frame;
    if (fr) card.classList.add('frame-' + fr.replace('f-', ''));

    const word = $('word');
    word.className = 'word';
    const ws = session.data.equipped.word;
    if (ws) word.classList.add('wstyle-' + ws.replace('w-', ''));
  }

  /* ============================================================
     OBCHOD
     ============================================================ */

  let shopFilter = 'all';

  function renderShop() {
    $('shopCoins').textContent = fmt(session.data.coins) + ' C';
    const filterEl = $('shopFilter');
    filterEl.innerHTML = '';
    ['all', 'frame', 'word', 'bg', 'booster'].forEach((f, i) => {
      const labels = { all: 'Vše', frame: 'Rámečky', word: 'Písmena', bg: 'Pozadí', booster: 'Boostery' };
      const chip = document.createElement('button');
      chip.className = 'filter-chip' + (shopFilter === f ? ' on' : '');
      chip.textContent = labels[f];
      chip.addEventListener('click', () => { shopFilter = f; renderShop(); });
      filterEl.appendChild(chip);
    });

    const grid = $('shopGrid');
    grid.innerHTML = '';
    SHOP.forEach((item, i) => {
      if (shopFilter !== 'all' && item.type !== shopFilter) return;
      const card = document.createElement('div');
      card.className = 'shop-item' + (session.data.equipped[item.type] === item.id ? ' equipped' : '');
      card.style.setProperty('--i', i);

      const isBooster = item.type === 'booster';
      const ownedCount = isBooster ? (session.data.boosters[item.id] || 0) : (session.data.inventory.indexOf(item.id) > -1 ? 1 : 0);
      const isEquipped = session.data.equipped[item.type] === item.id;

      let btnHtml;
      let action = () => {};
      if (isBooster) {
        btnHtml = '<button class="si-btn buy">Koupit · ' + item.cost + ' C</button>';
        action = () => buyItem(item);
      } else if (ownedCount) {
        btnHtml = isEquipped
          ? '<button class="si-btn owned"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;margin-right:4px"><polyline points="20 6 9 17 4 12"/></svg>Vybaveno</button>'
          : '<button class="si-btn equip">Vybavit</button>';
        action = () => {
          if (isEquipped) return;
          session.data.equipped[item.type] = item.id;
          saveSession(); renderShop();
          Audio.select();
        };
      } else {
        btnHtml = '<button class="si-btn buy">Koupit · ' + item.cost + ' C</button>';
        action = () => buyItem(item);
      }

      card.innerHTML =
        (ownedCount ? '<span class="si-owned-tag"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>' : '') +
        '<span class="si-icon">' + item.icon + '</span>' +
        '<span class="si-name">' + esc(item.name) + '</span>' +
        '<span class="si-desc">' + esc(item.desc) + '</span>' +
        (isBooster && ownedCount ? '<span class="si-cost">vlastníš: ' + ownedCount + '</span>' : '') +
        btnHtml;

      const btn = card.querySelector('.si-btn');
      btn.addEventListener('click', action);
      grid.appendChild(card);
    });
  }

  function buyItem(item) {
    if (session.data.coins < item.cost) {
      Audio.error();
      $('shopCoins').textContent = 'Málo coinů!';
      setTimeout(() => renderShop(), 900);
      return;
    }
    session.data.coins -= item.cost;
    if (item.type === 'booster') session.data.boosters[item.id] = (session.data.boosters[item.id] || 0) + 1;
    else if (session.data.inventory.indexOf(item.id) === -1) session.data.inventory.push(item.id);
    saveSession();
    Audio.buy();
    renderShop();
  }

  /* ============================================================
     STATISTIKY
     ============================================================ */

  function renderStats() {
    const p = session.data;
    const winRate = p.games ? Math.round(p.wins / p.games * 100) : 0;
    const cards = [
      { icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="15" x2="15.01" y1="13" y2="13"/><line x1="18" x2="18.01" y1="11" y2="11"/><rect width="20" height="12" x="2" y="6" rx="2"/></svg>', v: p.games, label: 'Hry' },
      { icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>', v: p.wins, label: 'Výhry' },
      { icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>', v: p.bestScore, label: 'Nejlepší skóre' },
      { icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>', v: p.totalScore, label: 'Body celkem' },
      { icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><circle cx="12" cy="12" r="9"/><path d="M14.5 9a3.5 3.5 0 1 0 0 6"/></svg>', v: p.totalCoinsEarned, label: 'Získané coiny' },
      { icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>', v: p.totalGood, label: 'Uhodnuto slov' },
      { icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" x2="19" y1="5" y2="19"/></svg>', v: p.totalSkip, label: 'Přeskočeno' },
      { icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>', v: winRate + ' %', label: 'Úspěšnost výher' },
    ];
    const grid = $('statsGrid');
    grid.innerHTML = '';
    cards.forEach((c, i) => {
      const d = document.createElement('div');
      d.className = 'stat-card';
      d.style.setProperty('--i', i);
      d.innerHTML =
        '<span class="sc-icon">' + c.icon + '</span>' +
        '<span class="sc-value">' + fmt(c.v) + '</span>' +
        '<span class="sc-label">' + c.label + '</span>';
      grid.appendChild(d);
    });
  }

  /* ============================================================
     ZÁLOHA ÚČTU
     ============================================================ */

  function exportCode() {
    const p = session.data || {};
    const q = { n: session.name, v: 1 };
    if (p.coins) q.c = p.coins;
    if (p.totalCoinsEarned) q.t = p.totalCoinsEarned;
    if (p.games) q.g = p.games;
    if (p.wins) q.w = p.wins;
    if (p.totalScore) q.s = p.totalScore;
    if (p.bestScore) q.b = p.bestScore;
    if (p.totalGood) q.h = p.totalGood;
    if (p.totalSkip) q.k = p.totalSkip;
    if (p.inventory && p.inventory.length) q.i = p.inventory;
    if (p.boosters && Object.keys(p.boosters).length) q.o = p.boosters;
    const e = p.equipped || {};
    if (e.frame) q.F = e.frame;
    if (e.word) q.W = e.word;
    if (e.bg) q.B = e.bg;
    if (e.effect) q.E = e.effect;
    const json = JSON.stringify(q);
    try {
      return btoa(unescape(encodeURIComponent(json)))
        .replace(/=+$/g, '')
        .replace(/\+/g, '-')
        .replace(/\//g, '_');
    } catch (e) {
      return json;
    }
  }

  function importCode(code) {
    try {
      const clean = String(code).trim().replace(/-/g, '+').replace(/_/g, '/');
      const json = decodeURIComponent(escape(atob(clean)));
      const data = JSON.parse(json);
      if (data.v === 1) {
        if (!data.n) throw new Error('bad');
        const d = defaultProfile();
        d.coins = data.c || 0;
        d.totalCoinsEarned = data.t || 0;
        d.games = data.g || 0;
        d.wins = data.w || 0;
        d.totalScore = data.s || 0;
        d.bestScore = data.b || 0;
        d.totalGood = data.h || 0;
        d.totalSkip = data.k || 0;
        d.inventory = data.i || [];
        d.boosters = data.o || {};
        d.equipped.frame = data.F || null;
        d.equipped.word = data.W || null;
        d.equipped.bg = data.B || null;
        d.equipped.effect = data.E || null;
        data.profile = d;
        data.name = data.n;
      } else if (!data.name || !data.profile) {
        throw new Error('bad');
      }
      const users = loadUsers();
      users[data.name] = users[data.name] || { salt: 'x', hash: 'x', profile: defaultProfile() };
      users[data.name].profile = data.profile;
      saveUsers(users);
      session = { name: data.name, data: users[data.name].profile };
      try { localStorage.setItem(LS_SESSION, data.name); } catch (e) {}
      return null;
    } catch (e) {
      return 'Neplatný kód.';
    }
  }

  /* ============================================================
     PRAVIDLA
     ============================================================ */

  function openRules() { $('rulesModal').classList.add('show'); }
  function closeRules() { $('rulesModal').classList.remove('show'); }

  /* ============================================================
     START
     ============================================================ */

  function enterMenu() {
    renderMenu();
    show('menu');
  }

  function init() {
    spawnBgParticles();

    // Autentizace
    $('tabLogin').addEventListener('click', () => {
      $('tabLogin').classList.add('active');
      $('tabRegister').classList.remove('active');
      $('authPass2').classList.add('hidden');
      $('passHint').classList.add('hidden');
      $('authSubmit').textContent = 'Přihlásit se';
    });
    $('tabRegister').addEventListener('click', () => {
      $('tabRegister').classList.add('active');
      $('tabLogin').classList.remove('active');
      $('authPass2').classList.remove('hidden');
      $('passHint').classList.remove('hidden');
      $('authSubmit').textContent = 'Vytvořit účet';
    });

    $('guestBtn').addEventListener('click', () => {
      Audio.unlock();
      Audio.select();
      session = { name: 'Host', guest: true, data: defaultProfile() };
      enterMenu();
    });

    $('authSubmit').addEventListener('click', async () => {
      const name = $('authName').value;
      const pass = $('authPass').value;
      const pass2 = $('authPass2').value;
      const msg = $('authMsg');
      msg.classList.remove('err');
      const registerMode = $('tabRegister').classList.contains('active');

      if (!name || !pass) { msg.textContent = 'Vyplň jméno a heslo.'; msg.classList.add('err'); return; }
      if (registerMode && pass !== pass2) { msg.textContent = 'Hesla se neshodují.'; msg.classList.add('err'); return; }

      Audio.unlock();
      let err;
      if (registerMode) err = await register(name, pass);
      else err = await login(name, pass);

      if (err) {
        msg.textContent = err;
        msg.classList.add('err');
        Audio.error();
        return;
      }
      Audio.buy();
      enterMenu();
    });

    $('authName').addEventListener('keydown', e => { if (e.key === 'Enter') $('authSubmit').click(); });
    $('authPass').addEventListener('keydown', e => { if (e.key === 'Enter') $('authSubmit').click(); });
    $('authPass2').addEventListener('keydown', e => { if (e.key === 'Enter') $('authSubmit').click(); });

    // Pravidla
    $('rulesBtn').addEventListener('click', openRules);
    $('rulesClose').addEventListener('click', closeRules);
    $('rulesModal').addEventListener('click', e => { if (e.target === $('rulesModal')) closeRules(); });

    // Menu
    $('logoutBtn').addEventListener('click', () => { INPUT.stop(); logout(); });
    $('playBtn').addEventListener('click', () => { Audio.select(); renderCategories(); show('cats'); });
    $('shopBtn').addEventListener('click', () => { Audio.select(); renderShop(); show('shop'); });
    $('statsBtn').addEventListener('click', () => { Audio.select(); renderStats(); show('stats'); });

    // Kategorie / nastavení
    $('backFromCats').addEventListener('click', enterMenu);
    $('backFromSettings').addEventListener('click', enterMenu);
    $('startGameBtn').addEventListener('click', startGame);

    // Odpočet
    $('cancelBtn').addEventListener('click', () => {
      INPUT.stop();
      releaseLandscape();
      renderCategories();
      show('cats');
    });

    // Hra – tlačítka
    $('btnCorrect').addEventListener('click', () => handleTilt('down'));
    $('btnSkip').addEventListener('click', () => handleTilt('up'));

    // Výsledky
    $('replayBtn').addEventListener('click', () => {
      settings.boosters = [];
      startGame();
    });
    $('moreCatsBtn').addEventListener('click', () => { renderCategories(); show('cats'); });
    $('menuBtn').addEventListener('click', enterMenu);

    // Obchod
    $('shopBack').addEventListener('click', enterMenu);

    // Statistiky
    $('statsBack').addEventListener('click', enterMenu);
    $('exportBtn').addEventListener('click', async () => {
      const code = exportCode();
      try {
        await (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(code) : Promise.reject());
        $('exportBtn').innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;margin-right:4px"><polyline points="20 6 9 17 4 12"/></svg>Zkopírováno';
      } catch (e) {
        const bm=document.getElementById('backupCodeModal'),bt=document.getElementById('backupCodeText');if(bm&&bt){bt.value=code;bm.classList.add('show');}
      }
      setTimeout(() => { $('exportBtn').innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg> Zkopírovat kód'; }, 1600);
    });
    $('importBtn').addEventListener('click', () => {
      const code = $('importInput').value;
      if (!code) return;
      const err = importCode(code);
      if (err) { showAppleToast(err); return; }
      $('importInput').value = '';
      enterMenu();
    });

    window.addEventListener('resize', () => {
      if ($('game').classList.contains('active')) fitWord();
    });

    detectMobile();
    window.addEventListener('resize', detectMobile);

    let saved = null; try { saved = localStorage.getItem(LS_SESSION); } catch (e) {}
    if (saved && loadUsers()[saved]) {
      session = { name: saved, data: loadUsers()[saved].profile };
      enterMenu();
    } else {
      show('login');
    }

    if (typeof location !== 'undefined' && location.search && location.search.indexOf('gyrodebug') > -1) {
      const el = document.createElement('div');
      el.id = 'gyroDebug';
      el.style.cssText = 'position:fixed;top:4px;left:4px;z-index:99999;background:rgba(0,0,0,.75);color:#0f0;font:11px/1.4 monospace;padding:6px 8px;border-radius:6px;pointer-events:none;white-space:pre;';
      document.body.appendChild(el);
      const dbg = { alpha: null, beta: null, gamma: null, angle: 0, v: null, pos: null, vel: 0, base: null, dev: null, pitch: null, armed: true };
      const fmt = (x) => (typeof x === 'number' && isFinite(x)) ? x.toFixed(1) : '–';
      const render = () => {
        el.textContent =
          'beta   = ' + fmt(dbg.beta) + '\n' +
          'gamma  = ' + fmt(dbg.gamma) + '\n' +
          'angle  = ' + fmt(dbg.angle) + '\n' +
          'v      = ' + fmt(dbg.v) + '\n' +
          'pitch  = ' + fmt(dbg.pitch) + '\n' +
          'dev    = ' + fmt(dbg.dev) + '\n' +
          'vel    = ' + fmt(dbg.vel) + '   (°/s)\n' +
          'base   = ' + fmt(dbg.base) + '\n' +
          'armed  = ' + (dbg.armed ? 'Y' : 'n') + '   (v hře)';
      };
      INPUT.setDebug(dbg);
      INPUT.startProbe(dbg);
      setInterval(render, 120);
      const enable = () => {
        if (INPUT.canRequestPermission()) INPUT.requestPermission();
        document.removeEventListener('click', enable);
      };
      document.addEventListener('click', enable);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();


function showAppleToast(msg) {
  const t = document.getElementById('appleToast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}
(function initAppleTheme() {
  let theme = 'light';
  try {
    const savedT = localStorage.getItem('headbands_theme');
    if (savedT === 'dark' || savedT === 'light') theme = savedT;
  } catch (e) {}
  const btn = document.getElementById('themeBtn');
  function apply(t) {
    theme = t;
    document.documentElement.setAttribute('data-theme', t);
    if (btn) btn.innerHTML = t === 'dark' ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>' : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
    try { localStorage.setItem('headbands_theme', t); } catch (e) {}
  }
  apply(theme);
  if (btn) btn.addEventListener('click', () => apply(theme === 'dark' ? 'light' : 'dark'));
  const bc = document.getElementById('backupCodeClose');
  const bm = document.getElementById('backupCodeModal');
  if (bc && bm) bc.addEventListener('click', () => bm.classList.remove('show'));
})();
