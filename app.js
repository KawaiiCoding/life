'use strict';

/* ================= Icons (inline SVG, no emoji) ================= */
const ICONS = {
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  droplet: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
  utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  ball: '<circle cx="12" cy="12" r="10"/><path d="M5 5c4 4 4 10 0 14"/><path d="M19 5c-4 4-4 10 0 14"/>',
  home: '<path d="M3 10.5 12 3l9 7.5V20a2 2 0 0 1-2 2h-4v-6H9v6H5a2 2 0 0 1-2-2z"/>',
  sliders: '<path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/>',
  hourglass: '<path d="M5 22h14M5 2h14M17 22v-4.17a2 2 0 0 0-.59-1.42L12 12l-4.41 4.41A2 2 0 0 0 7 17.83V22M7 2v4.17a2 2 0 0 0 .59 1.42L12 12l4.41-4.41A2 2 0 0 0 17 6.17V2"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  landmark: '<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l8 5H4z"/>',
  trending: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  timer: '<path d="M10 2h4"/><path d="m12 14 3-3"/><circle cx="12" cy="14" r="8"/>',
  tablet: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M12 8.5V12l2.5 1.5"/>',
  play: '<path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z"/>',
  rotate: '<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M8 3.5A9 9 0 0 1 16 3.5l-1.5-1.5M16 20.5a9 9 0 0 1-8 0l1.5 1.5"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  cloudSun: '<path d="M12 2v2M4.93 4.93l1.41 1.41M20 12h2M19.07 4.93l-1.41 1.41"/><path d="M15.95 12.65a4 4 0 0 0-5.93-4.13"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>',
  cloudMoon: '<path d="M10.19 4.5A5 5 0 0 0 16.4 11"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>',
  rain: '<path d="M4 14.9A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.24"/><path d="M16 14v6M8 14v6M12 16v6"/>',
  snow: '<path d="M4 14.9A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.24"/><path d="M8 15h.01M8 19h.01M12 17h.01M12 21h.01M16 15h.01M16 19h.01"/>',
  storm: '<path d="M6 16.33A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.97"/><path d="m13 12-3 5h4l-3 5"/>',
  fog: '<path d="M4 14.9A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.24"/><path d="M16 17H7M17 21H9"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  chevL: '<path d="m15 18-6-6 6-6"/>',
  chevR: '<path d="m9 18 6-6-6-6"/>',
  shaker: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M6.5 6h11l-1.2 14.2A2 2 0 0 1 14.3 22H9.7a2 2 0 0 1-2-1.8z"/><path d="M7.2 12h9.6"/>',
  unlock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.75-1.4"/><path d="M12 15v2"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><path d="M12 15v2"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  arrowUp: '<path d="m5 12 7-7 7 7M12 19V5"/>',
  arrowDown: '<path d="M12 5v14M19 12l-7 7-7-7"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
};
const icon = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const hydrateIcons = (root = document) => root.querySelectorAll('[data-icon]').forEach((el) => {
  if (!el.firstElementChild) el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon));
});

/* ================= Constants ================= */
const KEY = 'life.v1';
const MIN = 60e3, HOUR = 36e5, DAY = 864e5;
const XP_PER_LEVEL = 100;

const WORKOUTS = {
  strength: { label: 'Strength Workout', icon: 'heart', color: '', xp: 25, gain: 'Stronger', stat: 'Strength', locked: 'You got stronger' },
  cardio:   { label: 'Cardio Workout',   icon: 'zap',   color: 'green', xp: 25, gain: 'Stronger heart', stat: 'Cardio', locked: 'Your heart got stronger, less out of breath' },
};
const ACTIONS = {
  wash:  { label: 'Wash face',    icon: 'droplet',  xp: 6,  cd: 3 * HOUR },
  meal:  { label: 'Healthy meal', icon: 'utensils', xp: 15, cd: 0 },
  ball:  { label: 'Play ball',    icon: 'ball',     xp: 8,  cd: 30 * MIN },
  clean: { label: 'Clean house',  icon: 'home',     xp: 12, daily: true }, // once a day, resets at midnight
};
// Adaptive meals: 3 main meals a day.
//  - First meal window opens 06:00–11:00.
//  - After you eat, the next window is 3–6h later (normal digestion / hunger cycle).
//  - Miss a window and a catch-up window opens right away (less focus, still counts).
//  - No main meals after 21:30 (eat 2–3h before sleep).
const MEAL = { firstFrom: 6, firstTo: 11, gapMin: 3, gapMax: 6, cutoff: 21.5, mains: 3, lateXp: 10 };
const SNACK_XP = 3;

// Recovery time before the same workout type counts again (hours), for an adult around 30–35.
// Strength (same muscle groups): ~48h at moderate effort, 72h after hard / to-failure sessions,
//   24h for light technique work (ACSM resistance-training guidance).
// Cardio: light (zone 2) is fine daily, moderate ~24h, hard / HIIT ~48h.
// Women tend to recover strength a bit faster after resistance training (less fatigue and
//   muscle damage), so strength rest is ~15% shorter for female. Cardio guidance is the same.
const RECOVERY = {
  strength: { light: 24, moderate: 48, hard: 72 },
  cardio:   { light: 12, moderate: 24, hard: 48 },
};
const FEMALE_STRENGTH_FACTOR = 0.85;
// Protein after training: must be taken within 2h to lock the workout's gains,
// and it shortens recovery by 15%.
const PROTEIN_WINDOW = 2 * HOUR;
const PROTEIN_REST_CUT = 0.15;
function restHours(id) {
  const s = S.settings;
  let h = RECOVERY[id][s.intensity] ?? RECOVERY[id].moderate;
  if (id === 'strength' && s.sex === 'female') h = Math.round(h * FEMALE_STRENGTH_FACTOR);
  return h;
}

/* ================= State ================= */
const dayKey = (t) => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const startOfDay = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };

function defaults() {
  const now = Date.now();
  return {
    name: 'Jason',
    income: 4000,
    currency: 'EUR',
    balance: 0,
    lastTs: now,
    mode: 'salary', // 'salary' = paycheck, 'none' = no paycheck (manual only)
    tx: [], // [{ t, amt, note }] manual add / spend, newest last
    payday: 1, // day of month you get paid
    place: null, // { query, name, country, lat, lon } for desk clock weather
    tempUnit: 'C',
    weather: null, // cached { t, key, temp, code, isDay, hi, lo }
    pomo: null, // { end, dur, credited } focus timer
    desk: { showSec: true, pomoMin: 20, holCountry: '', holRegion: '', icsUrl: '' },
    cal: { holi: {}, ics: null }, // cached holidays per country-year, linked calendar events
    work: { only: true, start: '09:00', hours: 8, days: [1, 2, 3, 4, 5] },
    fitness: {
      strength: { xp: 0, last: 0, lastDay: null, count: 0, pendingXp: 0, pendingUntil: 0, protein: false, lost: false },
      cardio:   { xp: 0, last: 0, lastDay: null, count: 0, pendingXp: 0, pendingUntil: 0, protein: false, lost: false },
    },
    focus: {
      xp: 0, dayKey: dayKey(now), todayCount: 0, todayXp: 0,
      actions: { wash: { last: 0, count: 0 }, meal: { last: 0, count: 0 }, ball: { last: 0, count: 0 }, clean: { last: 0, count: 0 } },
      meals: {}, // { 'yyyy-m-d': [{ t, name, main, late }] }
    },
    settings: { sex: 'male', intensity: 'moderate', cooldowns: true, haptics: true },
  };
}

function merge(base, extra) {
  if (!extra || typeof extra !== 'object' || Array.isArray(base)) return extra ?? base;
  const out = { ...base };
  for (const k of Object.keys(extra)) {
    out[k] = base[k] && typeof base[k] === 'object' && !Array.isArray(base[k]) ? merge(base[k], extra[k]) : extra[k];
  }
  return out;
}

function load() {
  try { return merge(defaults(), JSON.parse(localStorage.getItem(KEY))); }
  catch { return defaults(); }
}
let S = load();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

/* ================= Money ================= */
let fmtCache = {};
function fmt(n, digits = 2) {
  const k = S.currency + digits;
  if (!fmtCache[k]) {
    try {
      fmtCache[k] = new Intl.NumberFormat(navigator.language || 'en', { style: 'currency', currency: S.currency, minimumFractionDigits: digits, maximumFractionDigits: digits });
    } catch {
      fmtCache[k] = new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR', minimumFractionDigits: digits, maximumFractionDigits: digits });
    }
  }
  return fmtCache[k];
}
const money = (n, d = 2) => fmt(n, d).format(n);
// ---- Pay cycle: from your payday this month (or last month) to the next payday ----
const daysIn = (y, m) => new Date(y, m + 1, 0).getDate();
const paydayOf = (y, m) => new Date(y, m, Math.min(S.payday || 1, daysIn(y, m))).getTime(); // 31st → last day in short months
function payCycle(now = Date.now()) {
  const d = new Date(now);
  let y = d.getFullYear(), m = d.getMonth();
  if (now < paydayOf(y, m)) { m--; if (m < 0) { m = 11; y--; } }
  const start = paydayOf(y, m);
  const end = m === 11 ? paydayOf(y + 1, 0) : paydayOf(y, m + 1);
  return { start, end };
}
// ---- Work schedule: you only earn while working (default 09:00, 8h, Mon–Fri) ----
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const workCfg = () => {
  const w = S.work || {};
  const [hh, mm] = String(w.start || '09:00').split(':').map(Number);
  const hours = Math.max(0, Math.min(24, Number(w.hours) || 0));
  const days = Array.isArray(w.days) ? w.days : [1, 2, 3, 4, 5];
  return { hh: hh || 0, mm: mm || 0, hours, days, on: w.only !== false && hours > 0 && days.length > 0 };
};
// working milliseconds in [a, b)
function workMs(a, b) {
  if (b <= a) return 0;
  const w = workCfg();
  if (!w.on) return b - a;
  let sum = 0;
  const d = new Date(a); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - 1); // shift may start the day before
  while (d.getTime() < b) {
    if (w.days.includes(d.getDay())) {
      const s = new Date(d.getFullYear(), d.getMonth(), d.getDate(), w.hh, w.mm).getTime();
      const e = s + w.hours * HOUR;
      sum += Math.max(0, Math.min(b, e) - Math.max(a, s));
    }
    d.setDate(d.getDate() + 1);
  }
  return sum;
}
const isWorking = (now = Date.now()) => workMs(now, now + 1) > 0;
function nextWorkStart(now = Date.now()) {
  const w = workCfg();
  for (let i = 0; i < 8; i++) {
    const d = new Date(now); d.setDate(d.getDate() + i);
    if (!w.days.includes(d.getDay())) continue;
    const s = new Date(d.getFullYear(), d.getMonth(), d.getDate(), w.hh, w.mm).getTime();
    if (s > now) return s;
  }
  return null;
}
// Pay per working second: income spread over the working time in this pay cycle
let rateCache = {};
function ratePerSec(now = Date.now()) {
  const c = payCycle(now);
  const k = `${c.start}|${S.income}|${JSON.stringify(S.work)}`;
  if (!(k in rateCache)) { const ms = workMs(c.start, c.end); rateCache = { [k]: ms ? (Number(S.income) || 0) / (ms / 1000) : 0 }; }
  return rateCache[k];
}

// Income earned between two timestamps, crossing paydays with each cycle's own rate
function earnedBetween(from, to) {
  let t = from, sum = 0;
  while (t < to) {
    const seg = Math.min(to, payCycle(t).end);
    sum += ratePerSec(t) * workMs(t, seg) / 1000;
    t = seg;
  }
  return sum;
}
const hasPay = () => S.mode !== 'none';
function accrue(now = Date.now()) {
  if (hasPay()) S.balance += earnedBetween(Math.min(S.lastTs, now), now);
  S.lastTs = now;
}
const earnedToday = (now = Date.now()) => earnedBetween(startOfDay(now), now);
const earnedThisCycle = (now = Date.now()) => earnedBetween(payCycle(now).start, now);

function balanceHTML(v) {
  // 2-decimal currency + 2 extra "micro" digits so it visibly ticks every second
  const parts = fmt(v, 2).formatToParts(v);
  const micro = String(Math.floor(Math.abs(v) * 1e4) % 100).padStart(2, '0');
  let html = '';
  for (const p of parts) {
    if (p.type === 'fraction') html += `<span class="dec">${p.value}</span><span class="micro">${micro}</span>`;
    else if (p.type === 'decimal') html += `<span class="dec">${p.value}</span>`;
    else html += p.value;
  }
  return html;
}

/* ================= DOM helpers ================= */
const $ = (s, r = document) => r.querySelector(s);
const vibrate = (p = 12) => { if (S.settings.haptics && navigator.vibrate) try { navigator.vibrate(p); } catch {} };

function ringHTML(iconName, cls = '') {
  return `<div class="ring-wrap ${cls}">
    <svg class="ring" viewBox="0 0 100 100"><circle class="track" cx="50" cy="50" r="42"/><circle class="pend" cx="50" cy="50" r="42" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/><circle class="bar" cx="50" cy="50" r="42" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/></svg>
    <div class="ring-icon">${icon(iconName)}</div></div>`;
}
const setRing = (wrap, p, pend = p) => {
  const off = (v) => String(100 - Math.max(0, Math.min(1, v)) * 100);
  $('.bar', wrap).style.strokeDashoffset = off(p);
  $('.pend', wrap).style.strokeDashoffset = off(pend);
};

let toastT;
function toast(msg, ic = 'check') {
  const t = $('#toast');
  t.innerHTML = icon(ic) + `<span>${msg}</span>`;
  t.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('show'), 2200);
}

function floatText(e, text, cls = '') {
  const f = document.createElement('div');
  f.className = 'float ' + cls;
  f.textContent = text;
  const x = e.clientX || innerWidth / 2, y = e.clientY || innerHeight / 2;
  f.style.left = x + 'px'; f.style.top = (y - 20) + 'px';
  document.body.appendChild(f);
  setTimeout(() => f.remove(), 1000);
}

function ripple(el, e) {
  const r = el.getBoundingClientRect();
  const s = Math.max(r.width, r.height) / 2;
  const d = document.createElement('span');
  d.className = 'ripple';
  d.style.width = d.style.height = s + 'px';
  d.style.left = ((e.clientX || r.left + r.width / 2) - r.left - s / 2) + 'px';
  d.style.top = ((e.clientY || r.top + r.height / 2) - r.top - s / 2) + 'px';
  el.appendChild(d);
  setTimeout(() => d.remove(), 600);
}

function dur(ms) {
  ms = Math.max(0, ms);
  const h = Math.floor(ms / HOUR), m = Math.floor((ms % HOUR) / MIN), s = Math.floor((ms % MIN) / 1000);
  if (h) return `${h}h ${String(m).padStart(2, '0')}m`;
  return `${m}:${String(s).padStart(2, '0')}`;
}
// Parse numbers typed with either "," or "." as decimal mark (iOS EU keyboards give ",")
function num(v) {
  let t = String(v ?? '').trim().replace(/[\s'’€$£]/g, '');
  const c = t.lastIndexOf(','), d = t.lastIndexOf('.');
  if (c > -1 && d > -1) t = c > d ? t.replace(/\./g, '').replace(',', '.') : t.replace(/,/g, '');
  else if (c > -1) t = t.replace(',', '.');
  return parseFloat(t);
}
// Show a number in the user's own decimal style (e.g. "1250,4" on EU iPhones)
const numStr = (v) => Number(v || 0).toLocaleString(navigator.language || 'en', { useGrouping: false, maximumFractionDigits: 2 });
const level = (xp) => Math.floor(xp / XP_PER_LEVEL) + 1;
const levelP = (xp) => (xp % XP_PER_LEVEL) / XP_PER_LEVEL;

/* ================= Build UI ================= */
function buildFitness() {
  const host = $('#fitness');
  host.innerHTML = Object.entries(WORKOUTS).map(([id, w]) => `
    <section class="card tap" id="w-${id}" role="button" tabindex="0" aria-label="Log ${w.label}">
      <div class="card-head">
        <div>
          <div class="title ${w.color}">${w.label}</div>
          <div class="sub"><span class="lvl">Level 1</span><small class="whint"></small></div>
        </div>
        ${ringHTML(w.icon, w.color)}
      </div>
      <div class="panel">
        <div class="panel-row"><span class="ptext">Workout window</span><span class="panel-icon picon">${icon('hourglass')}</span></div>
        <div class="bar pbar"><i></i></div>
      </div>
    </section>`).join('');

  for (const id of Object.keys(WORKOUTS)) {
    const el = $('#w-' + id);
    el.addEventListener('click', (e) => doWorkout(id, e));
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); doWorkout(id, e); } });
  }
}

function buildActions() {
  $('#focusRing').outerHTML = ringHTML('target', 'purple').replace('class="ring-wrap', 'id="focusRing" class="ring-wrap');
  $('#actions').innerHTML = Object.entries(ACTIONS).map(([id, a]) => `
    <button class="act" id="a-${id}" aria-label="${a.label}">
      <span class="ico">${icon(a.icon)}</span>
      <span class="count">0</span>
      <span><b>${a.label}</b><small class="asub"></small></span>
    </button>`).join('');
  for (const id of Object.keys(ACTIONS)) $('#a-' + id).addEventListener('click', (e) => doAction(id, e));
}

/* ================= Logic ================= */
function workoutState(id, now = Date.now()) {
  const w = S.fitness[id];
  // protein window ran out → the pending gains are lost
  if (w.pendingXp > 0 && now > w.pendingUntil) {
    w.pendingXp = 0; w.lost = true; save();
    toast(`No protein. ${WORKOUTS[id].label.split(' ')[0]} gains lost`, 'x');
  }
  const pending = w.pendingXp > 0;
  const restMs = restHours(id) * HOUR * (w.protein ? 1 - PROTEIN_REST_CUT : 1);
  const restLeft = w.last ? w.last + restMs - now : 0;
  return { w, pending, proteinLeft: pending ? w.pendingUntil - now : 0, restMs, resting: restLeft > 0, restLeft, doneToday: w.lastDay === dayKey(now) };
}

function doWorkout(id, e) {
  const now = Date.now();
  const st = workoutState(id, now);
  if (st.pending) return takeProtein(id, e);
  if (st.resting) { vibrate([10, 40, 10]); toast(`Resting. Ready in ${dur(st.restLeft)}`, 'clock'); return; }

  const w = st.w;
  w.lastDay = dayKey(now);
  w.last = now;
  w.count++;
  w.pendingXp = WORKOUTS[id].xp;
  w.pendingUntil = now + PROTEIN_WINDOW;
  w.protein = false; w.lost = false;
  save();
  vibrate(20);
  floatText(e, 'Take protein');
  toast(`${WORKOUTS[id].label} done. Take protein to lock gains`, 'shaker');
  renderSlow();
}

function takeProtein(id, e) {
  const w = S.fitness[id], el = $('#w-' + id);
  const before = level(w.xp);
  const gained = w.pendingXp;
  w.xp += gained;
  w.pendingXp = 0; w.pendingUntil = 0; w.protein = true;
  save();
  vibrate([15, 30, 15]);
  floatText(e, WORKOUTS[id].gain);
  el.classList.remove('locked'); void el.offsetWidth; el.classList.add('locked');
  if (level(w.xp) > before) {
    el.classList.remove('levelup'); void el.offsetWidth; el.classList.add('levelup');
    toast(`${WORKOUTS[id].label.split(' ')[0]} level up — Level ${level(w.xp)}`, 'trending');
  } else toast(`${WORKOUTS[id].locked}. Recovery ${Math.round(PROTEIN_REST_CUT * 100)}% faster`, 'lock');
  renderSlow();
}

const hourOf = (t) => { const d = new Date(t); return d.getHours() + d.getMinutes() / 60; };
const hhmm = (h) => { h = Math.max(0, Math.min(23.99, h)); return `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.round((h % 1) * 60) % 60).padStart(2, '0')}`; };
const mealName = (h) => (h < 11 ? 'Breakfast' : h < 16 ? 'Lunch' : 'Dinner');
const mealsToday = (now = Date.now()) => (S.focus.meals[dayKey(now)] || []).filter((m) => m && typeof m === 'object');
const mainsToday = (now = Date.now()) => mealsToday(now).filter((m) => m.main);

// Where are we in today's eating schedule?
function mealPlan(now = Date.now()) {
  const h = hourOf(now);
  const mains = mainsToday(now);
  if (mains.length >= MEAL.mains) return { state: 'done' };
  if (h >= MEAL.cutoff) return { state: 'closed', missed: MEAL.mains - mains.length };
  const last = mains[mains.length - 1];
  const from = last ? hourOf(last.t) + MEAL.gapMin : MEAL.firstFrom;
  const to = Math.min(last ? hourOf(last.t) + MEAL.gapMax : MEAL.firstTo, MEAL.cutoff);
  if (h < from) return { state: 'wait', from, name: mealName(from) };
  if (h <= to) return { state: 'open', to, name: mealName(h) };
  // window passed without eating → catch up now
  return { state: 'late', missedName: mealName(from), name: mealName(h) };
}

function actionState(id, now = Date.now()) {
  const a = S.focus.actions[id];
  if (id === 'meal') {
    const p = mealPlan(now);
    if (p.state === 'open') return { on: true, xp: ACTIONS.meal.xp, meal: { name: p.name, main: true }, note: `${p.name} now · until ${hhmm(p.to)}` };
    if (p.state === 'late') return { on: true, late: true, xp: MEAL.lateXp, meal: { name: p.name, main: true, late: true }, note: `Missed ${p.missedName.toLowerCase()} · eat now` };
    if (p.state === 'wait') return { on: false, xp: SNACK_XP, note: `${p.name} from ${hhmm(p.from)}` };
    if (p.state === 'done') return { on: false, xp: SNACK_XP, note: `${MEAL.mains} meals done · well fed` };
    return { on: false, xp: SNACK_XP, note: `Kitchen closed · breakfast ${hhmm(MEAL.firstFrom)}` };
  }
  if (ACTIONS[id].daily) {
    if (S.settings.cooldowns && a.last && dayKey(a.last) === dayKey(now)) {
      return { on: false, cool: true, left: startOfDay(now) + DAY - now, xp: 0, note: 'Done today' };
    }
    return { on: true, xp: ACTIONS[id].xp, note: `+${ACTIONS[id].xp} focus` };
  }
  const left = S.settings.cooldowns && a.last ? a.last + ACTIONS[id].cd - now : 0;
  if (left > 0) return { on: false, cool: true, left, xp: 0, note: dur(left) };
  return { on: true, xp: ACTIONS[id].xp, note: `+${ACTIONS[id].xp} focus` };
}

function rollFocusDay(now = Date.now()) {
  const dk = dayKey(now);
  if (S.focus.dayKey !== dk) {
    S.focus.dayKey = dk; S.focus.todayCount = 0; S.focus.todayXp = 0;
    // keep only the last 7 days of meal history
    const keep = new Set(Array.from({ length: 7 }, (_, i) => dayKey(now - i * DAY)));
    for (const k of Object.keys(S.focus.meals)) if (!keep.has(k)) delete S.focus.meals[k];
  }
}

function doAction(id, e) {
  const now = Date.now();
  rollFocusDay(now);
  const el = $('#a-' + id);
  ripple(el, e);
  const st = actionState(id, now);
  if (st.cool) { vibrate([10, 40, 10]); toast(ACTIONS[id].daily ? `${ACTIONS[id].label} already done today` : `${ACTIONS[id].label} ready in ${dur(st.left)}`, 'clock'); return; }

  const before = level(S.focus.xp);
  const a = S.focus.actions[id];
  a.last = now; a.count++;
  if (id === 'meal') {
    const list = (S.focus.meals[dayKey(now)] = mealsToday(now));
    list.push({ t: now, name: st.meal?.name || 'Snack', main: !!st.meal, late: !!st.late });
  }
  S.focus.xp += st.xp;
  S.focus.todayCount++; S.focus.todayXp += st.xp;
  save();
  vibrate(15);
  floatText(e, `+${st.xp} focus`, 'purple');

  if (level(S.focus.xp) > before) {
    const c = $('#focusCard'); c.classList.remove('levelup'); void c.offsetWidth; c.classList.add('levelup');
    toast(`Focus level up — Level ${level(S.focus.xp)}`, 'trending');
  } else if (id === 'meal') {
    const next = mealPlan(now);
    const after = next.state === 'wait' ? ` · ${next.name.toLowerCase()} from ${hhmm(next.from)}` : '';
    if (!st.meal) toast('Snack logged. Main meals give more focus', 'clock');
    else toast(`${st.meal.name} ${st.late ? 'caught up' : 'on time'}${after}`, st.late ? 'clock' : 'check');
  }
  else toast(`${ACTIONS[id].label} done`);
  renderSlow();
}

// Health score 0–100, driven by what you actually do:
//  - each workout: full points through its recovery time + 1 day, then fades to 0 over 2 days (30 + 30)
//  - healthy meals eaten on time today                                      (25)
//  - focus actions today (wash, ball, clean, meals)                          (15)
function health(now = Date.now()) {
  const fade = (w, id) => !w.last ? 0 : Math.max(0, Math.min(1, 1 - (now - w.last - restHours(id) * HOUR - DAY) / (2 * DAY)));
  const today = S.focus.dayKey === dayKey(now);
  // meals expected by now: 1 after 11:00, 2 after 16:00, 3 after cutoff. On-time = 1, caught-up late = 0.6
  const h = hourOf(now);
  const due = (h >= 11) + (h >= 16) + (h >= MEAL.cutoff);
  const credit = mainsToday(now).reduce((s, m) => s + (m.late ? 0.6 : 1), 0);
  const plan = mealPlan(now);
  const parts = {
    strength: fade(S.fitness.strength, 'strength') * 30,
    cardio: fade(S.fitness.cardio, 'cardio') * 30,
    meals: (due ? Math.min(1, credit / due) : 1) * 25,
    focus: Math.min(1, (today ? S.focus.todayCount : 0) / 4) * 15,
  };
  const score = Math.round(parts.strength + parts.cardio + parts.meals + parts.focus);
  const tips = [];
  if (parts.strength < 15) tips.push('do a strength workout');
  if (parts.cardio < 15) tips.push('do some cardio');
  if (plan.state === 'late') tips.unshift(`you missed ${plan.missedName.toLowerCase()}, eat now`);
  else if (plan.state === 'open' && parts.meals < 25) tips.unshift(`eat a healthy ${plan.name.toLowerCase()} now`);
  else if (parts.meals < 25) tips.push('eat your meals on time');
  if (parts.focus < 15) tips.push('wash your face, play or clean');
  return { score, tips };
}

function status(now = Date.now()) {
  const { score } = health(now);
  if (score >= 80) return ['Healthy', ''];
  if (score >= 60) return ['Good', 'good'];
  if (score >= 40) return ['Okay', 'tired'];
  if (score >= 20) return ['Tired', 'tired'];
  return ['Out of shape', 'bad'];
}

/* ================= Render ================= */
function renderMoney() {
  accrue();
  const r = ratePerSec();
  $('#balance').innerHTML = balanceHTML(S.balance);
  if (!hasPay()) return;
  const working = isWorking();
  const live = $('.live');
  live.classList.toggle('off', !working);
  live.lastChild.textContent = working ? 'Working' : 'Off work';
  if (working) $('#rate span:last-child').textContent = `+${money(r, 4)} / sec`;
  else {
    const n = nextWorkStart();
    const when = n ? new Date(n).toLocaleString(navigator.language || 'en', { weekday: 'short', hour: '2-digit', minute: '2-digit' }) : '—';
    $('#rate span:last-child').textContent = `Paused · back ${when}`;
  }
  $('#rate').classList.toggle('off', !working);
  $('#today').textContent = money(earnedToday());
}

function renderSlow() {
  const now = Date.now();
  rollFocusDay(now);
  const r = ratePerSec();

  // header
  const name = (S.name || 'You').trim() || 'You';
  $('#name').textContent = name;
  $('#initials').textContent = name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  const [label, cls] = status(now);
  const st = $('#status'); st.textContent = label; st.className = 'status ' + cls;
  document.title = `${name} · Life`;

  // bank
  document.body.classList.toggle('nopay', !hasPay());
  const chip = $('.chip', $('#bankCard'));
  if (chip.dataset.mode !== S.mode) {
    chip.dataset.mode = S.mode;
    chip.innerHTML = icon(hasPay() ? 'landmark' : 'wallet') + (hasPay() ? 'Savings' : 'Wallet');
  }
  renderTx(now);
  $('#perHour').textContent = money(r * 3600);
  $('#perDay').textContent = money(r * (workCfg().on ? workCfg().hours : 24) * 3600);
  const cyc = payCycle(now), got = earnedThisCycle(now);
  $('#monthLabel').textContent = `${money(got, 0)} / ${money(Number(S.income) || 0, 0)}`;
  $('#monthBar').style.width = (S.income > 0 ? Math.min(100, (got / S.income) * 100) : 0) + '%';
  const daysLeft = Math.ceil((cyc.end - now) / DAY);
  const payDate = new Date(cyc.end).toLocaleDateString(navigator.language || 'en', { day: 'numeric', month: 'short' });
  $('#payInfo').innerHTML = `${icon('clock')} Payday ${payDate} · ${daysLeft === 1 ? 'tomorrow' : `in ${daysLeft} days`}`;

  // fitness
  for (const id of Object.keys(WORKOUTS)) {
    const el = $('#w-' + id);
    const s = workoutState(id, now);
    $('.lvl', el).textContent = `Level ${level(s.w.xp)}`;
    const total = level(s.w.xp + s.w.pendingXp) > level(s.w.xp) ? 1 : levelP(s.w.xp + s.w.pendingXp);
    setRing($('.ring-wrap', el), levelP(s.w.xp), s.pending ? total : levelP(s.w.xp));
    el.classList.toggle('ready', !s.resting || s.pending);
    el.classList.toggle('pending', s.pending);
    const bar = $('.pbar', el), ptext = $('.ptext', el), picon = $('.picon', el), hint = $('.whint', el);
    // ring centre: open padlock while gains are waiting for protein
    const ri = $('.ring-icon', el), want = s.pending ? 'unlock' : WORKOUTS[id].icon;
    if (ri.dataset.i !== want) { ri.dataset.i = want; ri.innerHTML = icon(want); }
    if (s.pending) {
      hint.innerHTML = `${icon('unlock')} ${WORKOUTS[id].stat} gain not locked`;
      ptext.innerHTML = `<b>Lock your gains</b><br><span class="muted">${dur(s.proteinLeft)} left</span>`;
      picon.innerHTML = `<span class="cta">${icon('shaker')}Take protein</span>`;
      bar.hidden = false;
      $('i', bar).style.width = (s.proteinLeft / PROTEIN_WINDOW) * 100 + '%';
    } else if (s.resting) {
      hint.innerHTML = s.w.protein ? `${icon('lock')} ${WORKOUTS[id].gain}` : (s.w.lost ? 'No protein · gains lost' : '');
      ptext.innerHTML = `Workout complete.<br>Rest and recover. <span class="muted">${dur(s.restLeft)} of ${Math.round(s.restMs / HOUR)}h</span>`;
      picon.innerHTML = icon('clock');
      bar.hidden = true;
    } else {
      hint.textContent = '';
      const left = startOfDay(now) + DAY - now;
      ptext.innerHTML = s.doneToday ? `Ready again <span class="muted">· ${dur(left)} left today</span>` : `Workout window <span class="muted">· ${dur(left)}</span>`;
      picon.innerHTML = icon('hourglass');
      bar.hidden = false;
      $('i', bar).style.width = (left / DAY) * 100 + '%';
    }
  }

  // focus
  $('#focusLevel').innerHTML = `Level ${level(S.focus.xp)}<small>${Math.round(levelP(S.focus.xp) * 100)}% to next level</small>`;
  setRing($('#focusRing'), levelP(S.focus.xp));
  $('#focusPanel').textContent = S.focus.todayCount
    ? `Today: ${S.focus.todayCount} action${S.focus.todayCount > 1 ? 's' : ''} · +${S.focus.todayXp} focus`
    : 'Do small things. Stay sharp.';

  for (const id of Object.keys(ACTIONS)) {
    const el = $('#a-' + id);
    const s = actionState(id, now);
    el.classList.toggle('on', !!s.on);
    el.classList.toggle('cool', !!s.cool);
    el.classList.toggle('late', !!s.late);
    $('.asub', el).innerHTML = (s.cool ? icon('clock') : '') + s.note;
    $('.count', el).textContent = S.focus.actions[id].count;
  }
}

/* ================= Bank: tap to show / hide details ================= */
const bankCard = $('#bankCard');
function setBankOpen(open) {
  bankCard.classList.toggle('open', open);
  bankCard.setAttribute('aria-expanded', String(open));
  try { localStorage.setItem('life.bankOpen', open ? '1' : ''); } catch {}
}
try { setBankOpen(!!localStorage.getItem('life.bankOpen')); } catch {}
bankCard.addEventListener('click', (e) => {
  if (e.target.closest('button, a, input, .bank-more')) return; // details stay usable when open
  setBankOpen(!bankCard.classList.contains('open'));
  vibrate(8);
});

/* ================= Add / spend ================= */
function renderTx(now = Date.now()) {
  const sod = startOfDay(now), som = new Date(now); som.setHours(0, 0, 0, 0); som.setDate(1);
  let inT = 0, outT = 0, net = 0;
  for (const x of S.tx) {
    if (x.t >= sod) { if (x.amt > 0) inT += x.amt; else outT -= x.amt; }
    if (x.t >= som.getTime()) net += x.amt;
  }
  $('#inToday').textContent = money(inT);
  $('#outToday').textContent = money(outT);
  $('#netMonth').textContent = (net > 0 ? '+' : '') + money(net);
  const recent = S.tx.slice(-4).reverse();
  const when = (t) => (t >= sod ? new Date(t).toLocaleTimeString(navigator.language || 'en', { hour: '2-digit', minute: '2-digit' })
    : new Date(t).toLocaleDateString(navigator.language || 'en', { day: 'numeric', month: 'short' }));
  const html = recent.map((x) => `<li class="${x.amt > 0 ? 'in' : 'out'}">
      <span class="tx-ico">${icon(x.amt > 0 ? 'arrowDown' : 'arrowUp')}</span>
      <span class="tx-note">${esc(x.note || (x.amt > 0 ? 'Added' : 'Spent'))}<small>${when(x.t)}</small></span>
      <b>${x.amt > 0 ? '+' : '−'}${money(Math.abs(x.amt))}</b></li>`).join('');
  const list = $('#txList');
  if (list.dataset.h !== html) { list.innerHTML = html; list.dataset.h = html; }
}
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const mdlg = $('#moneyDlg'), mform = $('#moneyForm');
function setKind(kind) {
  mform.kind.value = kind;
  $('#moneyTitle').textContent = kind === 'in' ? 'Add money' : 'Spend money';
  $('#moneySubmit').textContent = kind === 'in' ? 'Add' : 'Spend';
  mdlg.classList.toggle('spend', kind === 'out');
}
function openMoney(kind) {
  mform.reset();
  setKind(kind);
  $('#quickAmounts').innerHTML = [5, 10, 20, 50, 100].map((v) => `<button type="button" data-v="${v}">${money(v, 0)}</button>`).join('');
  mdlg.showModal();
  setTimeout(() => mform.amount.focus(), 50);
}
$('#addMoney').addEventListener('click', () => openMoney('in'));
$('#spendMoney').addEventListener('click', () => openMoney('out'));
$('#closeMoney').addEventListener('click', () => mdlg.close());
mdlg.addEventListener('click', (e) => { if (e.target === mdlg) mdlg.close(); });
mform.addEventListener('change', (e) => { if (e.target.name === 'kind') setKind(e.target.value); });
$('#quickAmounts').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  mform.amount.value = numStr((num(mform.amount.value) || 0) + Number(b.dataset.v));
  vibrate(8);
});
mform.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = Math.round((num(mform.amount.value) || 0) * 100) / 100;
  if (v <= 0) { mform.amount.focus(); return; }
  accrue();
  const amt = mform.kind.value === 'in' ? v : -v;
  S.balance += amt;
  S.tx.push({ t: Date.now(), amt, note: mform.note.value.trim() });
  if (S.tx.length > 200) S.tx = S.tx.slice(-200);
  save(); mdlg.close(); vibrate(15);
  renderSlow(); renderMoney();
  toast(`${amt > 0 ? 'Added' : 'Spent'} ${money(v)}`, amt > 0 ? 'plus' : 'minus');
});

/* ================= Settings ================= */
function fillCountries() {
  const sel = form.holCountry; if (sel.options.length > 1) return;
  let dn = null; try { dn = new Intl.DisplayNames([LANG], { type: 'region' }); } catch {}
  HOL_COUNTRIES.map((c) => [c, dn?.of(c) || c]).sort((a, b) => a[1].localeCompare(b[1]))
    .forEach(([c, name]) => sel.add(new Option(name, c)));
}
async function fillRegions(country, selected = '') {
  const sel = form.holRegion;
  sel.length = 1; sel.disabled = !country;
  if (!country) return;
  const list = await loadHolidays(country, new Date().getFullYear()) || [];
  if (form.holCountry.value !== country) return;
  const codes = [...new Set(list.flatMap((h) => h.c || []))].sort((a, b) => (REGION_NAMES[a] || a).localeCompare(REGION_NAMES[b] || b));
  sel.length = 1;
  codes.forEach((c) => sel.add(new Option(REGION_NAMES[c] || c.replace(/^[A-Z]+-/, ''), c)));
  sel.disabled = !codes.length;
  sel.value = codes.includes(selected) ? selected : '';
}
function showCalHint() {
  const e = S.cal.ics;
  $('#calHint').innerHTML = icon('clock') + ' ' + (S.desk.icsUrl
    ? (e ? `Linked · ${e.events.length} events` : 'Saved · if nothing shows, the site blocks web apps')
    : 'Public .ics link. The site must allow web apps to read it (Google / iCloud links usually don’t)');
}

const dlg = $('#settings');
const form = $('#settingsForm');
form.holCountry.addEventListener('change', () => fillRegions(form.holCountry.value, ''));

function openSettings() {
  accrue();
  form.name.value = S.name;
  form.income.value = numStr(S.income);
  form.payday.value = S.payday;
  form.mode.value = hasPay() ? 'salary' : 'none';
  form.city.value = S.place?.query || '';
  form.tempUnit.value = S.tempUnit || 'C';
  form.showSec.checked = S.desk.showSec !== false;
  form.pomoMin.value = S.desk.pomoMin || 20;
  fillCountries();
  form.holCountry.value = S.desk.holCountry || '';
  fillRegions(S.desk.holCountry, S.desk.holRegion);
  form.icsUrl.value = S.desk.icsUrl || '';
  showCalHint();
  showPlaceHint();
  $('#salaryFields').hidden = !hasPay();
  form.workOnly.checked = workCfg().on;
  form.workStart.value = S.work.start;
  form.workHours.value = numStr(S.work.hours);
  form.querySelectorAll('[name=workDay]').forEach((c) => { c.checked = S.work.days.includes(Number(c.value)); });
  form.currency.value = S.currency;
  form.balance.value = numStr(S.balance);
  form.sex.value = S.settings.sex;
  form.intensity.value = S.settings.intensity;
  updateRestHint();
  form.cooldowns.checked = !!S.settings.cooldowns;
  form.haptics.checked = !!S.settings.haptics;
  disarmReset();
  dlg.showModal();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  accrue();
  S.name = form.name.value.trim() || 'You';
  const inc = num(form.income.value);
  if (!Number.isNaN(inc)) S.income = Math.max(0, inc);
  S.payday = Math.min(31, Math.max(1, parseInt(form.payday.value, 10) || 1));
  S.currency = form.currency.value || 'EUR';
  S.mode = form.mode.value === 'none' ? 'none' : 'salary';
  const unit = form.tempUnit.value === 'F' ? 'F' : 'C';
  if (unit !== S.tempUnit) { S.tempUnit = unit; S.weather = null; }
  S.desk.showSec = form.showSec.checked;
  S.desk.pomoMin = Math.max(1, Math.min(180, parseInt(num(form.pomoMin.value), 10) || 20));
  S.desk.holCountry = form.holCountry.value;
  S.desk.holRegion = form.holCountry.value ? form.holRegion.value : '';
  if (S.desk.holCountry) loadHolidays(S.desk.holCountry, new Date().getFullYear());
  const ics = form.icsUrl.value.trim();
  if (ics !== (S.desk.icsUrl || '')) {
    S.desk.icsUrl = ics; S.cal.ics = null;
    if (ics) loadICS(true).then((r) => toast(r ? `Calendar linked · ${r.events.length} events` : 'Could not load that calendar link', r ? 'check' : 'x'));
  }
  const city = form.city.value.trim();
  if (!city) { S.place = null; S.weather = null; }
  else if (city !== S.place?.query) setCity(city);
  S.lastTs = Date.now();
  S.work = {
    only: form.workOnly.checked,
    start: form.workStart.value || '09:00',
    hours: Math.max(0.5, Math.min(24, num(form.workHours.value) || S.work.hours || 8)),
    days: [...form.querySelectorAll('[name=workDay]:checked')].map((c) => Number(c.value)),
  };
  rateCache = {};
  const b = num(form.balance.value);
  if (!Number.isNaN(b) && Math.abs(b - S.balance) >= 0.005) S.balance = b;
  S.settings.sex = form.sex.value;
  S.settings.intensity = form.intensity.value;
  S.settings.cooldowns = form.cooldowns.checked;
  S.settings.haptics = form.haptics.checked;
  fmtCache = {};
  save();
  dlg.close();
  renderSlow(); renderMoney();
  toast('Settings saved');
});

function updateRestHint() {
  // preview using the values currently selected in the form
  const prev = { sex: S.settings.sex, intensity: S.settings.intensity };
  S.settings.sex = form.sex.value; S.settings.intensity = form.intensity.value;
  $('#restHint').innerHTML = `${icon('clock')} Recovery: Strength <b>${restHours('strength')}h</b> · Cardio <b>${restHours('cardio')}h</b>`;
  Object.assign(S.settings, prev);
}
form.sex.addEventListener('change', updateRestHint);
form.querySelectorAll('[name=mode]').forEach((r) => r.addEventListener('change', () => { $('#salaryFields').hidden = form.mode.value === 'none'; }));
form.intensity.addEventListener('change', updateRestHint);

$('#openSettings').addEventListener('click', openSettings);
$('#status').addEventListener('click', () => {
  const { tips } = health();
  toast(tips.length ? tips[0][0].toUpperCase() + tips[0].slice(1) : 'Keep it up', tips.length ? 'heart' : 'check');
});
$('#closeSettings').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }); // tap backdrop

// Export / import
$('#exportBtn').addEventListener('click', async () => {
  accrue(); save();
  const json = JSON.stringify(S, null, 2);
  const file = new File([json], `life-backup-${dayKey(Date.now())}.json`, { type: 'application/json' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: 'Life backup' }); return; } catch {}
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file); a.download = file.name;
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast('Backup exported', 'download');
});
$('#importBtn').addEventListener('click', () => $('#importFile').click());
$('#importFile').addEventListener('change', async (e) => {
  const f = e.target.files[0]; if (!f) return;
  try {
    S = merge(defaults(), JSON.parse(await f.text()));
    fmtCache = {}; save(); dlg.close(); renderSlow(); renderMoney();
    toast('Backup imported', 'upload');
  } catch { toast('That file is not a valid backup', 'x'); }
  e.target.value = '';
});

// Reset (tap twice to confirm)
let resetT;
const resetBtn = $('#resetBtn');
function disarmReset() { resetBtn.classList.remove('armed'); resetBtn.lastElementChild.textContent = 'Reset all'; clearTimeout(resetT); }
resetBtn.addEventListener('click', () => {
  if (!resetBtn.classList.contains('armed')) {
    resetBtn.classList.add('armed'); resetBtn.lastElementChild.textContent = 'Tap to confirm';
    vibrate(30);
    resetT = setTimeout(disarmReset, 3000);
    return;
  }
  disarmReset();
  const keep = { name: S.name, income: S.income, currency: S.currency, mode: S.mode, payday: S.payday, work: S.work, settings: S.settings };
  S = merge(defaults(), keep);
  fmtCache = {}; save(); dlg.close(); renderSlow(); renderMoney();
  toast('Progress reset', 'reset');
});

/* ================= Desk clock ================= */
const LANG = navigator.language || 'en';
const desk = $('#desk');
let deskTimer = null, wakeLock = null, deskUiT = null, deskWasFs = false, deskDay = '', deskMin = -1;

// --- weather (Open-Meteo, free, no key) ---
function wmo(code, day) {
  if (code === 0) return [day ? 'sun' : 'moon', 'Clear'];
  if (code <= 2) return [day ? 'cloudSun' : 'cloudMoon', 'Partly cloudy'];
  if (code === 3) return ['cloud', 'Cloudy'];
  if (code === 45 || code === 48) return ['fog', 'Fog'];
  if (code >= 51 && code <= 57) return ['rain', 'Drizzle'];
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return ['rain', code >= 80 ? 'Showers' : 'Rain'];
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return ['snow', 'Snow'];
  if (code >= 95) return ['storm', 'Thunderstorm'];
  return ['cloud', '—'];
}
function showPlaceHint(text) {
  const h = $('#placeHint');
  h.innerHTML = icon('pin') + ' ' + esc(text || (S.place ? `${S.place.name}${S.place.country ? ', ' + S.place.country : ''}` : 'Pick a city to show its weather'));
}
async function setCity(query) {
  showPlaceHint('Searching…');
  try {
    const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?count=1&format=json&language=${encodeURIComponent(LANG.slice(0, 2))}&name=${encodeURIComponent(query)}`);
    const g = (await r.json()).results?.[0];
    if (!g) { toast(`City "${query}" not found`, 'x'); showPlaceHint('City not found'); return; }
    S.place = { query, name: g.name, country: g.country || '', lat: g.latitude, lon: g.longitude };
    S.weather = null; save();
    showPlaceHint();
    toast(`Weather: ${g.name}${g.country ? ', ' + g.country : ''}`, 'pin');
    fetchWeather(true);
  } catch { toast('No connection. City not saved', 'x'); showPlaceHint(); }
}
async function fetchWeather(force = false) {
  const p = S.place; if (!p) return renderDeskWeather();
  const key = `${p.lat},${p.lon},${S.tempUnit}`;
  if (!force && S.weather?.key === key && Date.now() - S.weather.t < 15 * MIN) return renderDeskWeather();
  try {
    const u = `https://api.open-meteo.com/v1/forecast?latitude=${p.lat}&longitude=${p.lon}&current=temperature_2m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min&forecast_days=1&timezone=auto&temperature_unit=${S.tempUnit === 'F' ? 'fahrenheit' : 'celsius'}`;
    const j = await (await fetch(u)).json();
    S.weather = { t: Date.now(), key, temp: j.current.temperature_2m, code: j.current.weather_code, isDay: !!j.current.is_day, hi: j.daily.temperature_2m_max[0], lo: j.daily.temperature_2m_min[0] };
    save();
  } catch {}
  renderDeskWeather();
}
function renderDeskWeather() {
  const el = $('#dWeather');
  if (!S.place) {
    el.innerHTML = `<div class="dw-empty">${icon('pin')}<span>Add a city in<br>Settings → Desk clock</span></div>`;
    return;
  }
  const w = S.weather;
  if (!w) { el.innerHTML = `<div class="dw-empty">${icon('cloud')}<span>${esc(S.place.name)}<br><small>Loading weather…</small></span></div>`; return; }
  const [ic, label] = wmo(w.code, w.isDay);
  const r = (v) => Math.round(v) + '°';
  el.innerHTML = `
    <div class="dw-top"><span class="dw-ico">${icon(ic)}</span><span class="dw-temp">${r(w.temp)}</span></div>
    <div class="dw-label">${label}</div>
    <div class="dw-place">${icon('pin')}<span>${esc(S.place.name)}</span><span class="dw-hl">H ${r(w.hi)} · L ${r(w.lo)}</span></div>`;
}

// --- calendar ---
const pad2 = (n) => String(n).padStart(2, '0');
const ymd = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;

// --- public holidays (Nager.Date, free, no key). Off by default. ---
const HOL_COUNTRIES = ['AT', 'AU', 'BE', 'CA', 'CH', 'CZ', 'DE', 'DK', 'ES', 'FI', 'FR', 'GB', 'IE', 'IT', 'LU', 'NL', 'NO', 'NZ', 'PL', 'PT', 'SE', 'US'];
const REGION_NAMES = {
  'DE-BW': 'Baden-Württemberg', 'DE-BY': 'Bayern', 'DE-BE': 'Berlin', 'DE-BB': 'Brandenburg', 'DE-HB': 'Bremen', 'DE-HH': 'Hamburg',
  'DE-HE': 'Hessen', 'DE-MV': 'Mecklenburg-Vorpommern', 'DE-NI': 'Niedersachsen', 'DE-NW': 'Nordrhein-Westfalen', 'DE-RP': 'Rheinland-Pfalz',
  'DE-SL': 'Saarland', 'DE-SN': 'Sachsen', 'DE-ST': 'Sachsen-Anhalt', 'DE-SH': 'Schleswig-Holstein', 'DE-TH': 'Thüringen',
  'AT-1': 'Burgenland', 'AT-2': 'Kärnten', 'AT-3': 'Niederösterreich', 'AT-4': 'Oberösterreich', 'AT-5': 'Salzburg',
  'AT-6': 'Steiermark', 'AT-7': 'Tirol', 'AT-8': 'Vorarlberg', 'AT-9': 'Wien',
};
const holFetching = {};
async function loadHolidays(country, year) {
  const key = `${country}-${year}`;
  if (!country || S.cal.holi[key] || holFetching[key]) return S.cal.holi[key];
  holFetching[key] = true;
  try {
    const r = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/${country}`);
    if (!r.ok) throw 0;
    S.cal.holi[key] = (await r.json()).map((h) => ({ d: h.date, n: h.localName || h.name, c: h.counties || null }));
    // keep the cache small: only this country, last/this/next year
    for (const k of Object.keys(S.cal.holi)) { const [c, y] = k.split('-'); if (c !== country || Math.abs(+y - year) > 1) delete S.cal.holi[k]; }
    save();
    if (!desk.hidden) renderDeskCal();
  } catch {} finally { delete holFetching[key]; }
  return S.cal.holi[key];
}

// --- linked calendar (.ics). The site must allow browser access (CORS). ---
function parseICS(txt) {
  const lines = txt.replace(/\r?\n[ \t]/g, '').split(/\r?\n/);
  const out = []; let ev = null;
  for (const l of lines) {
    if (l === 'BEGIN:VEVENT') ev = {};
    else if (l === 'END:VEVENT') { if (ev?.d) out.push(ev); ev = null; }
    else if (ev) {
      const i = l.indexOf(':'); if (i < 0) continue;
      const k = l.slice(0, i).split(';')[0], v = l.slice(i + 1);
      if (k === 'DTSTART') {
        const m = v.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z)?)?/);
        if (m) ev.d = m[7] ? ymd(new Date(Date.UTC(+m[1], m[2] - 1, +m[3], +m[4], +m[5], +m[6]))) : `${m[1]}-${m[2]}-${m[3]}`;
      } else if (k === 'SUMMARY') ev.n = v.replace(/\\n/gi, ' ').replace(/\\([,;\\])/g, '$1');
      else if (k === 'RRULE' && /FREQ=YEARLY/.test(v)) ev.y = true;
    }
  }
  const lo = ymd(new Date(Date.now() - 400 * DAY)), hi = ymd(new Date(Date.now() + 400 * DAY));
  return out.filter((e) => e.y || (e.d >= lo && e.d <= hi)).slice(0, 1500);
}
async function loadICS(force = false) {
  let url = (S.desk.icsUrl || '').trim();
  if (!url) { S.cal.ics = null; return null; }
  url = url.replace(/^webcal:/i, 'https:');
  if (!force && S.cal.ics?.url === url && Date.now() - S.cal.ics.t < 6 * HOUR) return S.cal.ics;
  try {
    const r = await fetch(url, { cache: 'no-store' });
    if (!r.ok) throw new Error('http');
    const events = parseICS(await r.text());
    S.cal.ics = { url, t: Date.now(), events };
    save();
    if (!desk.hidden) renderDeskCal();
    return S.cal.ics;
  } catch { return null; }
}

// events for one month → { day: [{ n, k: 'hol' | 'ev' }] }
function monthEvents(y, m) {
  const out = {}, add = (day, n, k) => (out[day] ||= []).push({ n, k });
  const { holCountry: c, holRegion: r } = S.desk;
  if (c) {
    const list = S.cal.holi[`${c}-${y}`];
    if (!list) loadHolidays(c, y);
    else for (const h of list) {
      if (+h.d.slice(5, 7) !== m + 1) continue;
      if (h.c && (!r || !h.c.includes(r))) continue; // regional holiday, not for this region
      add(+h.d.slice(8, 10), h.n, 'hol');
    }
  }
  for (const e of S.cal.ics?.events || []) {
    const ey = +e.d.slice(0, 4), em = +e.d.slice(5, 7) - 1;
    if (em === m && (ey === y || (e.y && ey <= y))) add(+e.d.slice(8, 10), e.n || 'Event', 'ev');
  }
  return out;
}

// --- calendar (swipe left / right to change month) ---
let calOff = 0, calBackT = null;
function renderDeskCal(now = Date.now(), dir = 0) {
  const t = new Date(now);
  const v = new Date(t.getFullYear(), t.getMonth() + calOff, 1);
  const y = v.getFullYear(), m = v.getMonth();
  const isNow = calOff === 0, today = t.getDate();
  const sundayFirst = /^en-(US|CA)|^ja|^ko|^zh|^he|^pt-BR/.test(LANG);
  const first = (v.getDay() - (sundayFirst ? 0 : 1) + 7) % 7;
  const n = daysIn(y, m);
  const wd = Array.from({ length: 7 }, (_, i) => new Date(2024, 0, (sundayFirst ? 7 : 1) + i).toLocaleDateString(LANG, { weekday: 'narrow' }));
  const ev = monthEvents(y, m);
  let cells = '';
  for (let i = 0; i < first; i++) cells += '<span></span>';
  for (let i = 1; i <= n; i++) {
    const cls = [isNow && i === today ? 'today' : '', (calOff < 0 || (isNow && i < today)) ? 'past' : ''];
    if (ev[i]) cls.push(ev[i].some((e) => e.k === 'hol') ? 'hol' : 'ev');
    cells += `<span class="${cls.join(' ').trim()}">${i}</span>`;
  }
  // one line under the grid: today's / next event this month
  const days = Object.keys(ev).map(Number).sort((a, b) => a - b);
  const nd = isNow ? days.find((d) => d >= today) : days[0];
  const note = nd ? `<div class="dc-note ${ev[nd][0].k}"><b>${isNow && nd === today ? 'Today' : nd + '.'}</b> ${esc(ev[nd].map((e) => e.n).join(' · '))}</div>` : '';
  $('#dCal').innerHTML = `
    <div class="dc-head">
      <button type="button" class="dc-nav" data-cal="-1" aria-label="Previous month">${icon('chevL')}</button>
      <button type="button" class="dc-title" data-cal="0">${v.toLocaleDateString(LANG, { month: 'long' })} <small>${y}</small>${isNow ? '' : '<em>Today</em>'}</button>
      <button type="button" class="dc-nav" data-cal="1" aria-label="Next month">${icon('chevR')}</button>
    </div>
    <div class="dc-grid dc-wd">${wd.map((x) => `<span>${x}</span>`).join('')}</div>
    <div class="dc-grid dc-days ${dir > 0 ? 'in-r' : dir < 0 ? 'in-l' : ''}">${cells}</div>${note}`;
}
function shiftCal(d) {
  calOff = d === 0 ? 0 : calOff + d;
  renderDeskCal(Date.now(), d);
  clearTimeout(calBackT);
  if (calOff) calBackT = setTimeout(() => { calOff = 0; if (!desk.hidden) renderDeskCal(); }, 60e3); // back to this month after 1 min
}
{
  const cal = $('#dCal'); let sx = null, sy = null;
  cal.addEventListener('pointerdown', (e) => { sx = e.clientX; sy = e.clientY; });
  cal.addEventListener('pointerup', (e) => {
    if (sx == null) return;
    const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { cal._swiped = true; shiftCal(dx < 0 ? 1 : -1); vibrate(6); }
  });
  cal.addEventListener('click', (e) => {
    e.stopPropagation();
    if (cal._swiped) { cal._swiped = false; return; }
    const b = e.target.closest('[data-cal]'); if (b) shiftCal(+b.dataset.cal);
  });
}

// --- per-frame render ---
const timeFmt = new Intl.DateTimeFormat(LANG, { hour: '2-digit', minute: '2-digit' });
const setText = (el, t) => { if (el.textContent !== t) el.textContent = t; };
const setHTML = (el, h) => { if (el._h !== h) { el._h = h; el.innerHTML = h; } };
function renderDesk() {
  accrue();
  const now = Date.now(), d = new Date(now);
  const parts = timeFmt.formatToParts(d);
  const hm = parts.filter((p) => p.type !== 'dayPeriod').map((p) => p.value).join('').trim();
  const ap = parts.find((p) => p.type === 'dayPeriod')?.value || '';
  setText($('#dTime'), hm);
  setText($('#dAmPm'), ap);
  desk.classList.toggle('nosec', !S.desk.showSec);
  setText($('#dSec'), String(d.getSeconds()).padStart(2, '0'));
  pomoCheck(now);
  renderPomo(now);

  const dk = dayKey(now);
  if (dk !== deskDay) {
    deskDay = dk;
    $('#dDate').textContent = d.toLocaleDateString(LANG, { weekday: 'long', day: 'numeric', month: 'long' });
    renderDeskCal(now);
  }
  if (d.getMinutes() !== deskMin) {
    deskMin = d.getMinutes();
    fetchWeather(); // uses 15-min cache
    // gently shift the layout each minute so nothing burns into OLED screens
    $('#deskGrid').style.transform = `translate(${Math.round(Math.random() * 10 - 5)}px, ${Math.round(Math.random() * 8 - 4)}px)`;
  }

  // money
  // big: made today (pay earned today + money added today) · small: total balance
  const sod = startOfDay(now);
  const addedToday = S.tx.reduce((sum, x) => sum + (x.t >= sod && x.amt > 0 ? x.amt : 0), 0);
  const madeToday = (hasPay() ? earnedToday(now) : 0) + addedToday;
  setHTML($('#dBalance'), balanceHTML(madeToday));
  const working = hasPay() && isWorking(now);
  const m = $('.d-money');
  m.classList.toggle('earning', working);
  m.classList.toggle('nopay', !hasPay());
  setText($('#dRate'), `Total ${money(S.balance)}` + (working ? ` · +${money(ratePerSec(now) * 3600)} / hour` : ''));
}

// --- 20-minute focus timer (silent) ---
const POMO_FOCUS = 10;
const pomoMs = () => Math.max(1, Math.min(180, Number(S.desk.pomoMin) || 20)) * MIN;
let pomoArm = 0; // first tap while running arms "stop", second tap within 3s stops
function pomoState(now = Date.now()) {
  const p = S.pomo;
  if (!p?.end) return { state: 'idle' };
  if (now >= p.end) return { state: 'done' };
  return { state: 'run', left: p.end - now };
}
function pomoCheck(now = Date.now()) {
  const p = S.pomo;
  if (!p?.end || now < p.end || p.credited) return;
  p.credited = true;
  rollFocusDay(now);
  S.focus.xp += POMO_FOCUS; S.focus.todayCount++; S.focus.todayXp += POMO_FOCUS;
  save();
  vibrate([40, 80, 40]);
  toast(`Focus session done · +${POMO_FOCUS} focus`, 'check');
}
const mmss = (ms) => { const t = Math.ceil(ms / 1000); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
function renderPomo(now = Date.now()) {
  const st = pomoState(now), b = $('#pomo');
  if (b.dataset.state !== st.state) b.dataset.state = st.state;
  let txt, p;
  if (st.state === 'idle') { txt = `Focus ${mmss(pomoMs())}`; p = 0; }
  else if (st.state === 'run') { txt = now - pomoArm < 3000 ? 'Tap to stop' : mmss(st.left); p = 1 - st.left / (S.pomo.dur || pomoMs()); }
  else { txt = 'Done'; p = 1; }
  setText($('#pomoTxt'), txt);
  const off = String(Math.round((100 - p * 100) * 10) / 10);
  const bar = $('#pomoBar'); if (bar.getAttribute('stroke-dashoffset') !== off) bar.setAttribute('stroke-dashoffset', off);
  setHTML($('#pomoIco'), icon(st.state === 'done' ? 'check' : 'timer'));
}
$('#pomo').addEventListener('click', (e) => {
  e.stopPropagation(); showDeskUI();
  const now = Date.now(), st = pomoState(now);
  if (st.state === 'idle') { const dur = pomoMs(); S.pomo = { end: now + dur, dur, credited: false }; vibrate(10); }
  else if (st.state === 'done') { S.pomo = null; }
  else if (now - pomoArm < 3000) { S.pomo = null; pomoArm = 0; toast('Focus timer stopped', 'x'); }
  else pomoArm = now;
  save(); renderPomo(now);
});

// Battery: one update per second, lined up with the clock's second, and none while the screen is off
function deskLoop() {
  clearTimeout(deskTimer);
  if (desk.hidden) return;
  if (!document.hidden) renderDesk();
  deskTimer = setTimeout(deskLoop, 1000 - (Date.now() % 1000) + 8);
}

// --- open / close ---
async function requestWake() {
  try { if ('wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen'); } catch {}
}
function showDeskUI() {
  desk.classList.add('ui');
  clearTimeout(deskUiT);
  deskUiT = setTimeout(() => desk.classList.remove('ui'), 3000);
}
function openDesk() {
  if (!desk.hidden) return;
  desk.hidden = false;
  document.body.classList.add('desk-open');
  deskDay = ''; deskMin = -1; calOff = 0;
  loadICS();
  renderDeskWeather();
  deskLoop();
  requestWake();
  showDeskUI();
  try { history.pushState({ desk: 1 }, ''); } catch {}
  // real full screen + landscape where the browser allows it (Android / desktop; iPhone uses the overlay)
  const el = document.documentElement;
  const rfs = el.requestFullscreen || el.webkitRequestFullscreen;
  if (rfs) {
    try {
      Promise.resolve(rfs.call(el, { navigationUI: 'hide' }))
        .then(() => screen.orientation?.lock?.('landscape'))
        .catch(() => {});
    } catch {}
  }
  vibrate(10);
}
function closeDesk(fromHistory = false) {
  if (desk.hidden) return;
  desk.hidden = true;
  document.body.classList.remove('desk-open');
  clearTimeout(deskTimer); deskTimer = null;
  renderSlow(); renderMoney();
  try { wakeLock?.release(); } catch {} wakeLock = null;
  try { screen.orientation?.unlock?.(); } catch {}
  const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
  if (fsEl) { deskWasFs = false; try { (document.exitFullscreen || document.webkitExitFullscreen).call(document)?.catch?.(() => {}); } catch {} }
  if (!fromHistory && history.state?.desk) history.back();
}
$('#deskBtn').addEventListener('click', (e) => { e.stopPropagation(); openDesk(); });
$('#deskClose').addEventListener('click', (e) => { e.stopPropagation(); closeDesk(); });
desk.addEventListener('click', showDeskUI);
window.addEventListener('popstate', () => closeDesk(true));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDesk(); });
const onFsChange = () => {
  const fs = document.fullscreenElement || document.webkitFullscreenElement;
  if (fs) deskWasFs = true;
  else if (deskWasFs) { deskWasFs = false; closeDesk(); } // user left full screen with the system gesture
};
document.addEventListener('fullscreenchange', onFsChange);
document.addEventListener('webkitfullscreenchange', onFsChange);
document.addEventListener('visibilitychange', () => { if (!document.hidden && !desk.hidden) { requestWake(); deskLoop(); } });

/* ================= Boot ================= */
hydrateIcons();
buildFitness();
buildActions();
accrue(); // credit time spent away
renderSlow(); renderMoney();
// One update per second, lined up with the clock; skipped when the app is hidden or the desk clock is open
(function tick() {
  if (!document.hidden && desk.hidden) { renderMoney(); renderSlow(); pomoCheck(); }
  setTimeout(tick, 1000 - (Date.now() % 1000) + 8);
})();
setInterval(save, 5000);
document.addEventListener('visibilitychange', () => { accrue(); save(); if (!document.hidden) { renderSlow(); renderMoney(); } });
window.addEventListener('pagehide', () => { accrue(); save(); });

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
