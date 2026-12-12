/* 关卡生成器（开发期工具，不随游戏发布）
 * 用法: node tools/build.js
 * 产出 js/data.js，并打印每趟的解数与规则数。
 */
'use strict';
const fs = require('fs');
const path = require('path');
const E = require('../js/engine.js');

/* ---------------- 随机数 ---------------- */
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function shuffle(rng, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function pick(rng, arr) { return arr[Math.floor(rng() * arr.length)]; }

/* ---------------- 角色 ---------------- */
const CAST = [
  { key: 'aju', id: 'aju', name: '阿橘', trait: 'cat', color: 'orange' },
  { key: 'wang', id: 'wang', name: '老王', trait: 'owner', color: 'blue' },
  { key: 'man', id: 'man', name: '小满', trait: 'cake', color: 'mustard' },
  { key: 'hong', id: 'hong', name: '红姐', trait: 'red', color: 'coral' },
  { key: 'chen', id: 'chen', name: '陈爷爷', trait: 'elder', color: 'slate' },
  { key: 'yu', id: 'yu', name: '小雨', trait: 'hat', color: 'teal' },
  { key: 'liu', id: 'liu', name: '大刘', trait: 'plain', color: 'green' },
  { key: 'po', id: 'po', name: '阿婆', trait: 'elder2', color: 'mustard' },
  { key: 'ge', id: 'ge', name: '小哥', trait: 'parcel', color: 'blue' },
  { key: 'fang', id: 'fang', name: '方姐', trait: 'plain2', color: 'coral' }
];
const CAST_BY_KEY = {};
CAST.forEach(c => { CAST_BY_KEY[c.key] = c; });

/* ---------------- 关卡规格 ---------------- */
const CHAPTERS = [
  { id: 'ch1', name: '第一章 · 早班', subtitle: '把顺序排对', accent: 'blue',
    blurb: '六层楼，三部电梯的告示，先从最简单的先后关系学起。' },
  { id: 'ch2', name: '第二章 · 午间', subtitle: '告示开始打架', accent: 'mustard',
    blurb: '不是所有告示都能同时满足。先判断哪一张可以不作数。' },
  { id: 'ch3', name: '第三章 · 晚高峰', subtitle: '三趟一起算账', accent: 'green',
    blurb: '这个班次要跑三趟。有些告示，三趟都算数。' },
  { id: 'ch4', name: '第四章 · 夜班', subtitle: '告示会变', accent: 'red',
    blurb: '第二趟开始前，告示栏会被换掉。别背上一趟的答案。' }
];

const SPEC = [
  /* ---------- 第一章 ---------- */
  { id: '1-1', ch: 1, name: '上岗第一班', floors: 6, counts: [4, 5, 5],
    times: ['08:00', '08:20', '08:40'], minRules: [1, 2, 2],
    intro: '你第一天值班。四名乘客，六层楼，先把谁先下、谁后下搞明白。' },

  { id: '1-2', ch: 1, name: '蛋糕在轿厢', floors: 6, counts: [5, 5, 5],
    times: ['09:00', '09:20', '09:40'], minRules: [2, 2, 3],
    pins: [{ man: [5, 1], ge: [4, 2] }, { man: [6, 1], po: [4, 3] }, { man: [5, 1], liu: [4, 3] }],
    force: [
      [{ kind: 'noStopWhile', a: 'man', floor: 4 }],
      [{ kind: 'noStopWhile', a: 'man', floor: 4 }],
      [{ kind: 'noStopWhile', a: 'man', floor: 4 }]
    ],
    intro: '小满抱着蛋糕。物业说，蛋糕在轿厢里的时候，四楼不能停。' },

  { id: '1-3', ch: 1, name: '上上下下', floors: 6, counts: [5, 5, 5],
    times: ['10:00', '10:20', '10:40'], minRules: [2, 3, 3],
    force: [[{ kind: 'stopOrder', first: 5, second: 2 }], [], []],
    intro: '有人上楼，有人下楼。电梯只有一部，顺序只有一种。' },

  /* ---------- 第二章 ---------- */
  { id: '2-1', ch: 2, name: '两张都写“第一”', floors: 7, counts: [5, 6, 6],
    times: ['11:00', '11:20', '11:40'], minRules: [3, 3, 3],
    present: [['hong', 'chen'], [], ['yu', 'liu']],
    force: [
      [{ kind: 'exitFirst', a: 'hong', tier: 2, group: 'G1' },
       { kind: 'exitFirst', a: 'chen', tier: 3, group: 'G1' }],
      [],
      [{ kind: 'exitFirst', a: 'yu', tier: 2, group: 'G1' },
       { kind: 'exitFirst', a: 'liu', tier: 3, group: 'G1' }]
    ],
    intro: '两张告示都写着“第一个离开”。它们不可能同时成立。' },

  { id: '2-2', ch: 2, name: '第几个走', floors: 7, counts: [6, 6, 6],
    times: ['12:00', '12:20', '12:40'], minRules: [3, 3, 3],
    present: [['yu'], ['yu', 'chen'], ['yu', 'hong', 'chen']],
    force: [
      [{ kind: 'exitNth', a: 'yu', n: 2 }],
      [{ kind: 'exitNth', a: 'yu', n: 3 }],
      [{ kind: 'exitFirst', a: 'hong', tier: 2, group: 'G1' },
       { kind: 'exitFirst', a: 'chen', tier: 3, group: 'G1' }]
    ],
    intro: '这次不光是先后，还有“第几个”。数错一次，全盘重来。' },

  { id: '2-3', ch: 2, name: '消防通道', floors: 7, counts: [6, 6, 6],
    times: ['13:00', '13:20', '13:40'], minRules: [3, 3, 3],
    present: [['man'], ['man'], ['man', 'hong', 'yu']],
    pins: [{ man: [6, 1], ge: [4, 2] }, { man: [7, 1], po: [4, 3] }, { man: [6, 1], ge: [4, 2] }],
    force: [
      [{ kind: 'noStopWhile', a: 'man', floor: 4, tier: 1 }],
      [{ kind: 'noStopWhile', a: 'man', floor: 4, tier: 1 }],
      [{ kind: 'noStopWhile', a: 'man', floor: 4, tier: 1 },
       { kind: 'exitFirst', a: 'hong', tier: 2, group: 'G1' },
       { kind: 'exitFirst', a: 'yu', tier: 3, group: 'G1' }]
    ],
    intro: '消防条例贴在最高处。它说话的时候，物业和乘客都得让路。' },

  /* ---------- 第三章 ---------- */
  { id: '3-1', ch: 3, name: '班次告示', floors: 8, counts: [6, 6, 7],
    times: ['17:00', '17:20', '17:40'], minRules: [3, 3, 4],
    present: [['hong'], ['hong'], ['hong']],
    shift: { kind: 'exitNotFirst', a: 'hong' },
    intro: '这个班次要跑三趟。有些告示，三趟都算数。' },

  { id: '3-2', ch: 3, name: '三趟总账', floors: 8, counts: [6, 7, 7],
    times: ['18:00', '18:20', '18:40'], minRules: [3, 3, 4],
    present: [['hong', 'chen'], ['hong', 'chen'], ['hong', 'chen']],
    shift: { kind: 'exitLast', a: 'chen' },
    intro: '班次结束要交总账：三趟都合格，才算过关。' },

  { id: '3-3', ch: 3, name: '满员', floors: 8, counts: [7, 7, 7],
    times: ['19:00', '19:20', '19:40'], minRules: [4, 4, 4],
    present: [['hong', 'chen'], ['hong', 'chen'], ['hong', 'chen']],
    shift: { kind: 'exitNotFirst', a: 'hong' },
    intro: '满员晚高峰。每个人都觉得自己应该先走。' },

  /* ---------- 第四章 ---------- */
  { id: '4-1', ch: 4, name: '临时告示', floors: 9, counts: [6, 7, 7],
    times: ['21:00', '21:20', '21:40'], minRules: [3, 4, 4],
    present: [['man'], ['man'], ['man']],
    pins: [{ man: [8, 1] }, { man: [9, 1], ge: [5, 3] }, { man: [7, 1] }],
    force: [[], [{ kind: 'noStopWhile', a: 'man', floor: 5 }], []],
    intro: '第二趟开始前，物业把告示栏整个换了一遍。' },

  { id: '4-2', ch: 4, name: '撤回', floors: 9, counts: [7, 7, 7],
    times: ['22:00', '22:20', '22:40'], minRules: [4, 4, 4],
    present: [['hong', 'chen'], ['hong', 'chen'], ['hong', 'chen']],
    force: [[{ kind: 'exitLast', a: 'hong' }], [], []],
    intro: '第二趟开始前，上一趟的告示被撕了，换上了新的。' },

  { id: '4-3', ch: 4, name: '交接班', floors: 9, counts: [7, 7, 7],
    times: ['23:00', '23:20', '23:40'], minRules: [4, 4, 4],
    present: [['hong', 'chen', 'man'], ['hong', 'chen', 'man'], ['hong', 'chen', 'man']],
    shift: { kind: 'exitNotFirst', a: 'chen' },
    intro: '交接班。九层楼，八个人，告示栏已经贴不下了。' }
];

/* ---------------- 乘客生成 ---------------- */
function makeRoster(seed, spec, tripIdx) {
  const n = spec.counts[tripIdx];
  const floors = spec.floors;
  const pins = (spec.pins && spec.pins[tripIdx]) || {};
  const present = (spec.present && spec.present[tripIdx]) || [];
  const why = {};
  const pinned = Object.keys(pins).length > 0;
  const minBase = Math.max(4, Math.round(fact(n - 1) * (pinned ? 0.08 : 0.4)));
  for (let attempt = 0; attempt < 600; attempt++) {
    const rng = mulberry32(seed + attempt * 7919);
    const used = {};
    const keys = Object.keys(pins);
    keys.forEach(k => { used[k] = 1; });
    present.forEach(k => { if (!used[k]) { used[k] = 1; keys.push(k); } });
    const rest = shuffle(rng, CAST.map(c => c.key).filter(k => !used[k]));
    while (keys.length < n) keys.push(rest.shift());

    // 1~2 个上客枢纽，目的地互不重复，天然形成大量可行顺序
    const hubCount = attempt % 5 === 4 ? 2 : 1;
    let hubPool = shuffle(rng, range(1, floors));
    if (spec.ch === 1 && rng() < 0.6) hubPool = [1].concat(hubPool.filter(f => f !== 1));
    const hubs = hubPool.slice(0, hubCount);
    const pinTos = Object.keys(pins).map(k => pins[k][1]);
    const destPool = shuffle(rng, range(1, floors).filter(f => hubs.indexOf(f) < 0 && pinTos.indexOf(f) < 0));
    const pax = [];
    let ok = true;
    keys.forEach(k => {
      const c = CAST_BY_KEY[k];
      let from, to;
      if (pins[k]) { from = pins[k][0]; to = pins[k][1]; }
      else {
        from = pick(rng, hubs);
        if (destPool.length) to = destPool.pop();
        else {
          const cands = range(1, floors).filter(f => f !== from);
          to = pick(rng, cands);
        }
      }
      if (!from || !to || from === to) { ok = false; return; }
      pax.push({ id: c.id, name: c.name, trait: c.trait, color: c.color, from, to });
    });
    if (!ok) { why.invalid = (why.invalid || 0) + 1; continue; }
    const destSeen = {};
    let dupDest = false;
    pax.forEach(p => {
      if (destSeen[p.to]) dupDest = true;
      destSeen[p.to] = 1;
    });
    if (dupDest) { why.dup = (why.dup || 0) + 1; continue; }
    const active = E.activeFloors({ passengers: pax });
    if (active.length > 8) { why.active = (why.active || 0) + 1; continue; }
    const base = E.solveTrip({ passengers: pax }).solutions.length;
    if (base < minBase) { why.base = (why.base || 0) + 1; continue; }
    if (process.env.DBG) console.log('base', spec.id, tripIdx + 1, 'active', active.length, 'solutions', base, 'attempt', attempt);
    return pax;
  }
  console.log('roster fail', spec.id, tripIdx + 1, why);
  throw new Error('roster failed for ' + spec.id + ' trip ' + (tripIdx + 1));
}

function fact(k) { let r = 1; for (let i = 2; i <= k; i++) r *= i; return r; }
function range(a, b) {
  const out = [];
  for (let i = a; i <= b; i++) out.push(i);
  return out;
}

/* ---------------- 规则文本 ---------------- */
function textFor(rule, byId) {
  const p = rule.params || {};
  const A = p.a ? byId[p.a] : null;
  const B = p.b ? byId[p.b] : null;
  switch (rule.kind) {
    case 'exitBefore': return '「' + A.name + '必须先于' + B.name + '离开轿厢」';
    case 'exitFirst': return '「' + A.name + '必须第一个离开轿厢」';
    case 'exitNotFirst': return '「' + A.name + '不能第一个离开轿厢」';
    case 'exitLast': return '「' + A.name + '必须最后一个离开轿厢」';
    case 'exitNth': return '「' + A.name + '必须是第' + p.n + '个离开轿厢的人」';
    case 'noStopWhile': {
      let subj = A.name + '在轿厢里';
      if (A.trait === 'cake') subj = A.name + '抱着蛋糕';
      else if (A.trait === 'parcel') subj = A.name + '抱着包裹';
      else if (A.trait === 'cat') subj = A.name + '带着猫';
      return '「' + subj + '时，电梯不得停靠' + p.floor + 'F」';
    }
    case 'stopOrder': return '「必须先停靠' + p.first + 'F，再停靠' + p.second + 'F」';
    case 'noStopAt': return '「' + p.floor + 'F 今日停用」';
    case 'firstStopNot': return '「本趟第一站不能是' + p.floor + 'F」';
    default: return '「未知告示」';
  }
}

function hintFor(rule, byId) {
  const p = rule.params || {};
  const A = p.a ? byId[p.a] : null;
  const B = p.b ? byId[p.b] : null;
  switch (rule.kind) {
    case 'exitLast': return A.name + '最后走，所以 ' + A.to + 'F 要排在最后一个停靠。';
    case 'exitFirst': return A.name + '第一个走，所以第一站就得排 ' + A.to + 'F。';
    case 'exitNotFirst': return A.name + '不能第一，别把 ' + A.to + 'F 排在第一站。';
    case 'exitNth': return A.name + '第 ' + p.n + ' 个走：' + A.to + 'F 前面要正好有 ' + (p.n - 1) + ' 个下客站。';
    case 'exitBefore': return A.name + '（' + A.to + 'F）的停靠要排在 ' + B.name + '（' + B.to + 'F）之前。';
    case 'noStopWhile': return A.name + '从 ' + A.from + 'F 上梯、到 ' + A.to + 'F 下梯，中间不能停 ' + p.floor + 'F。';
    case 'stopOrder': return '先排 ' + p.first + 'F，再排 ' + p.second + 'F，顺序不能反。';
    case 'noStopAt': return p.floor + 'F 本趟不能停。';
    case 'firstStopNot': return '第一站不要排 ' + p.floor + 'F。';
    default: return '先把所有人送到，再想告示。';
  }
}

/* ---------------- 候选规则 ---------------- */
function buildCandidates(trip, forced) {
  const pax = trip.passengers;
  const floors = E.activeFloors(trip);
  const destCount = {};
  const groupPax = {};
  (forced || []).forEach(r => {
    if (r.group && r.params && r.params.a) groupPax[r.params.a] = 1;
  });
  pax.forEach(p => { destCount[p.to] = (destCount[p.to] || 0) + 1; });
  const out = [];
  pax.forEach(a => {
    if (groupPax[a.id]) return;
    const others = pax.filter(b => b.id !== a.id && !groupPax[b.id]);
    others.slice(0, 4).forEach(b => {
      out.push({ kind: 'exitBefore', params: { a: a.id, b: b.id }, tier: 2 });
    });
    if (destCount[a.to] === 1) {
      out.push({ kind: 'exitFirst', params: { a: a.id }, tier: 3 });
      out.push({ kind: 'exitNotFirst', params: { a: a.id }, tier: 3 });
      out.push({ kind: 'exitLast', params: { a: a.id }, tier: 3 });
      for (let n = 2; n <= pax.length - 1; n++) {
        out.push({ kind: 'exitNth', params: { a: a.id, n: n }, tier: 3 });
      }
    }
    floors.forEach(f => {
      if (f !== a.from && f !== a.to) out.push({ kind: 'noStopWhile', params: { a: a.id, floor: f }, tier: 2 });
    });
  });
  floors.forEach(f1 => floors.forEach(f2 => {
    if (f1 !== f2) out.push({ kind: 'stopOrder', params: { first: f1, second: f2 }, tier: 2 });
  }));
  return out;
}

function signatures(rule) {
  const p = rule.params || {};
  const s = [];
  if (rule.kind === 'exitFirst') s.push('first:' + p.a);
  if (rule.kind === 'exitNotFirst') s.push('notfirst:' + p.a);
  if (rule.kind === 'exitLast') s.push('last:' + p.a);
  if (rule.kind === 'exitNth') {
    s.push('nth:' + p.a + ':' + p.n);
    if (p.n === 1) s.push('first:' + p.a);
  }
  if (rule.kind === 'exitBefore') s.push('before:' + p.a + '>' + p.b);
  if (rule.kind === 'noStopWhile') s.push('nostop:' + p.a + ':' + p.floor);
  if (rule.kind === 'stopOrder') s.push('order:' + p.first + '>' + p.second);
  return s;
}

function compatible(cand, chosen) {
  const cs = signatures(cand);
  for (const r of chosen) {
    const rs = signatures(r);
    for (const s of cs) {
      if (rs.indexOf(s) >= 0) return false;
      if (s.indexOf('first:') === 0 && rs.indexOf('notfirst:' + s.slice(6)) >= 0) return false;
      if (s.indexOf('notfirst:') === 0 && rs.indexOf('first:' + s.slice(9)) >= 0) return false;
      if (s.indexOf('before:') === 0) {
        const [a, b] = s.slice(7).split('>');
        if (rs.indexOf('before:' + b + '>' + a) >= 0) return false;
      }
      if (s.indexOf('order:') === 0) {
        const [a, b] = s.slice(6).split('>');
        if (rs.indexOf('order:' + b + '>' + a) >= 0) return false;
      }
    }
  }
  return true;
}

function countKind(rules, kind) { return rules.filter(r => r.kind === kind).length; }
function countPax(rules, id) {
  return rules.filter(r => {
    const p = r.params || {};
    return p.a === id || p.b === id;
  }).length;
}

/* ---------------- 规则挑选 ---------------- */
function selectRules(trip, forced, cfg) {
  const routes = E.permutations(E.activeFloors(trip));
  const sims = [];
  routes.forEach(r => {
    const sim = E.simulate(trip, r);
    if (!sim.unserved.length) sims.push(sim);
  });
  let current = sims.filter(s => E.rulesPass(forced, s));
  const chosen = forced.slice();
  const cands = buildCandidates(trip, forced);
  let guard = 0;
  while ((current.length > cfg.max || chosen.length < cfg.minRules) && chosen.length < cfg.cap && guard++ < 40) {
    let best = null;
    for (const cand of cands) {
      if (!compatible(cand, chosen)) continue;
      if (countKind(chosen, cand.kind) >= 2) continue;
      const paxId = (cand.params && (cand.params.a || cand.params.b)) || null;
      if (paxId && countPax(chosen, paxId) >= 3) continue;
      const next = current.filter(s => E.checkRule(cand, s));
      if (!next.length || next.length === current.length) continue;
      const underMin = next.length < cfg.min;
      const score = underMin ? 100000 + next.length : next.length + (countKind(chosen, cand.kind) ? 0 : 0.6);
      if (!best || score < best.score) best = { cand, next, score };
    }
    if (!best) break;
    chosen.push(best.cand);
    current = best.next;
  }
  return { rules: chosen, solutions: current };
}

/* ---------------- 单趟构建 ---------------- */
function buildForced(templates, byId, tripIdx) {
  return templates.map((t, i) => {
    const params = {};
    Object.keys(t).forEach(k => {
      if (k === 'kind' || k === 'tier' || k === 'group') return;
      params[k] = t[k];
    });
    const rule = {
      id: 'f' + (tripIdx + 1) + '-' + (i + 1),
      kind: t.kind,
      params: params,
      tier: t.tier || 2
    };
    if (t.group) rule.group = t.group;
    rule.text = textFor(rule, byId);
    return rule;
  });
}

function buildTrip(spec, tripIdx, forcedTemplates, shiftRules) {
  const baseSeed = hashStr(spec.id + '#' + tripIdx);
  let passengers = null, byId = null, forced = null, shiftForced = null;
  for (let salt = 0; salt < 120; salt++) {
    passengers = makeRoster(baseSeed + salt * 104729, spec, tripIdx);
    byId = {};
    passengers.forEach(p => { byId[p.id] = p; });
    forced = buildForced(forcedTemplates, byId, tripIdx);
    shiftForced = shiftRules.map(r => {
      const clone = {
        id: r.id, kind: r.kind, params: Object.assign({}, r.params),
        tier: r.tier, text: textFor(r, byId), shiftWide: true
      };
      return clone;
    });
    shiftForced.forEach(r => {
      if (!byId[r.params.a]) throw new Error('shift rule pax missing: ' + spec.id + ' t' + (tripIdx + 1));
    });
    const test = E.solveTrip({ passengers: passengers }, forced.concat(shiftForced)).solutions.length;
    if (test > 0) break;
  }
  const trip = { passengers: passengers };

  const cfg = {
    max: spec.max || (spec.ch === 1 ? 24 : spec.ch === 2 ? 12 : spec.ch === 3 ? 6 : 4),
    min: spec.min || (spec.ch === 1 ? 3 : spec.ch === 2 ? 2 : 1),
    minRules: spec.minRules[tripIdx] || 2,
    cap: spec.ch === 1 ? 4 : spec.ch === 2 ? 5 : 6
  };
  const picked = selectRules(trip, forced.concat(shiftForced), cfg);
  trip.rules = picked.rules.filter(r => !r.shiftWide);
  return { trip, byId, picked };
}

/* ---------------- 主流程 ---------------- */
const CHAPTER_LEVELS = {};
CHAPTERS.forEach(c => { CHAPTER_LEVELS[c.id] = []; });

const report = [];
let failures = 0;

SPEC.forEach(spec => {
  const level = {
    id: spec.id,
    name: spec.name,
    chapter: spec.ch,
    floors: spec.floors,
    intro: spec.intro,
    trips: [],
    shiftRules: []
  };
  // 班次规则
  if (spec.shift) {
    const rule = {
      id: 's1',
      kind: spec.shift.kind,
      params: { a: spec.shift.a },
      tier: 2,
      shiftWide: true
    };
    level.shiftRules.push(rule);
  }

  const pinPax = [];
  spec.trips = undefined;

  for (let t = 0; t < 3; t++) {
    const forced = (spec.force && spec.force[t]) || [];
    const { trip, byId, picked } = buildTrip(spec, t, forced, level.shiftRules);
    trip.time = spec.times[t];
    trip.startFloor = 1;
    // 文本与 id 重排
    trip.rules.forEach((r, i) => {
      r.id = 'r' + (t + 1) + '-' + (i + 1);
      r.text = textFor(r, byId);
    });
    level.shiftRules.forEach(r => {
      const clone = { id: r.id, kind: r.kind, params: Object.assign({}, r.params), tier: r.tier, shiftWide: true };
      clone.text = textFor(clone, byId);
      r.text = clone.text;
    });
    // 提示：找最紧的一条，并翻译成可执行的排法
    let tightest = null, tightestGain = -1;
    picked.rules.forEach(r => {
      const without = picked.rules.filter(x => x !== r);
      const routes = E.permutations(E.activeFloors(trip));
      let count = 0;
      routes.forEach(rt => {
        if (E.evaluateTrip({ passengers: trip.passengers, rules: without }, rt).ok) count++;
      });
      const gain = count - picked.solutions.length;
      if (gain > tightestGain) { tightestGain = gain; tightest = r; }
    });
    trip.hint = tightest ? hintFor(tightest, byId) : '先把所有人送到，再想告示。';
    level.trips.push(trip);

    const okCount = picked.solutions.length;
    const inRange = okCount <= (spec.max || (spec.ch === 1 ? 24 : spec.ch === 2 ? 12 : spec.ch === 3 ? 6 : 4)) &&
      okCount >= 0.5 * (spec.min || 1);
    if (!inRange) failures++;
    report.push({
      level: spec.id, trip: t + 1, pax: trip.passengers.length,
      active: E.activeFloors(trip).length,
      rules: trip.rules.length + level.shiftRules.length,
      forced: picked.rules.length - trip.rules.length,
      solutions: okCount, ok: inRange
    });
  }

  // 班次目标：至少一趟的最后一站是某层（要求不是每趟都自动满足）
  if (spec.goal) {
    var perTrip = level.trips.map(function (tr) {
      return E.solveTrip(tr, level.shiftRules).solutions;
    });
    var chosenFloor = null;
    for (var f = 1; f <= level.floors; f++) {
      var anyBoth = perTrip.some(function (sols) {
        return sols.some(function (r) { return r[r.length - 1] === f; }) &&
          sols.some(function (r) { return r[r.length - 1] !== f; });
      });
      var allHaveOther = perTrip.every(function (sols) {
        return sols.some(function (r) { return r[r.length - 1] !== f; });
      });
      if (anyBoth && allHaveOther) { chosenFloor = f; break; }
    }
    if (chosenFloor) {
      level.goal = {
        kind: 'atLeastOneTripLastStop',
        floor: chosenFloor,
        text: '本班次三趟中，至少有一趟的最后一站是 ' + chosenFloor + 'F'
      };
    }
  }

  // 第四章：告示变动
  if (spec.ch === 4) {
    for (let t = 1; t < 3; t++) {
      const prev = level.trips[t - 1].rules.map(r => r.text);
      const curr = level.trips[t].rules.map(r => r.text);
      const added = curr.filter(x => prev.indexOf(x) < 0).slice(0, 2);
      const removed = prev.filter(x => curr.indexOf(x) < 0).slice(0, 2);
      if (added.length || removed.length) {
        level.trips[t].feed = { added: added, removed: removed };
      }
    }
  }

  CHAPTER_LEVELS['ch' + spec.ch].push(level);
});

const DATA = {
  meta: {
    title: '电梯不做主',
    subtitle: '一张告示，一部电梯，一群不肯让步的人',
    version: 1,
    builtAt: new Date().toISOString()
  },
  chapters: CHAPTERS.map(c => ({
    id: c.id, name: c.name, subtitle: c.subtitle, accent: c.accent, blurb: c.blurb,
    levels: CHAPTER_LEVELS[c.id]
  }))
};

const out = '/* 自动生成：node tools/build.js —— 勿手改 */\n' +
  '(function (root) {\n' +
  '  var DATA = ' + JSON.stringify(DATA, null, 1) + ';\n' +
  '  if (typeof module === "object" && module.exports) module.exports = DATA;\n' +
  '  root.GAME_DATA = DATA;\n' +
  '})(typeof globalThis !== "undefined" ? globalThis : this);\n';

fs.writeFileSync(path.join(__dirname, '..', 'js', 'data.js'), out, 'utf8');

console.log('level  trip pax active rules solutions');
report.forEach(r => {
  console.log(
    r.level.padEnd(6) + String(r.trip).padEnd(5) + String(r.pax).padEnd(4) +
    String(r.active).padEnd(7) + String(r.rules).padEnd(6) +
    String(r.solutions).padEnd(6) + (r.ok ? '' : '  <-- OUT OF RANGE')
  );
});
console.log('\nwritten js/data.js, failures=' + failures);
