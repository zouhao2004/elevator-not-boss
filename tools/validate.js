'use strict';
const DATA = require('../js/data.js');
const E = require('../js/engine.js');
require('../js/layouts');
const errors = [];
const stats = [];

function fail(msg) { errors.push(msg); }

DATA.chapters.forEach(ch => ch.levels.forEach(lv => {
  const shift = lv.shiftRules || [];
  lv.trips.forEach((t, i) => {
    const tag = lv.id + ' 趟' + (i + 1);
    const ids = {};
    t.passengers.forEach(p => { ids[p.id] = p; });
    const destCount = {};
    t.passengers.forEach(p => { destCount[p.to] = (destCount[p.to] || 0) + 1; });
    t.rules.concat(shift).forEach(r => {
      const p = r.params || {};
      Object.keys(p).forEach(k => {
        if ((k === 'a' || k === 'b') && !ids[p[k]]) fail(tag + ' 规则引用了不存在的乘客 ' + p[k] + ' (' + r.kind + ')');
      });
      if (['exitFirst', 'exitLast', 'exitNth', 'exitNotFirst'].indexOf(r.kind) >= 0) {
        const a = ids[p.a];
        if (a && destCount[a.to] > 1) fail(tag + ' 名次规则引用了同目的地乘客 ' + a.name + ' (' + a.to + 'F)');
      }
    });
    const sol = E.solveTrip(t, shift);
    if (sol.solutions.length !== t.count || Math.min(...sol.solutions.map(r=>E.distance(t,r))) !== t.par) fail(tag+' 解数或最短里程不符');
    if (!sol.solutions.length) fail(tag + ' 无解');
    else {
      const ev = E.evaluateTrip(t, sol.solutions[0], shift);
      if (!ev.ok) fail(tag + ' 示例解判定失败');
    }
    stats.push(tag + ' 解' + sol.solutions.length + ' 规则' + (t.rules.length + shift.length));
    lv.shiftRules.forEach(r => {
      if (!ids[r.params.a]) fail(tag + ' 班次规则乘客不在本趟 ' + r.params.a);
    });
    if (lv.goal && !t.passengers.some(p => p.id === lv.goal.a)) fail(tag + ' 班次目标乘客不在本趟');
  });
  if (lv.goal) {
    const ok = lv.trips.some(t => {
      return E.solveTrip(t, shift).solutions.some(r => E.simulate(t, r).exitSeq[0] === lv.goal.a);
    });
    if (!ok) fail(lv.id + ' 班次目标不可达成');
  }
  if (lv.chapter === 4) {
    lv.trips.forEach((t, i) => {
      if (i > 0 && !t.feed) fail(lv.id + ' 趟' + (i + 1) + ' 缺少告示变动');
    });
  }
  if (!lv.trips || lv.trips.length !== 3) fail(lv.id + ' 趟数不是3');
}));

console.log(stats.join(' | '));
if (errors.length) {
  console.log('\nFAIL (' + errors.length + ')');
  errors.forEach(e => console.log(' - ' + e));
  process.exit(1);
} else {
  console.log('\nALL OK · levels=' + DATA.chapters.reduce((a, c) => a + c.levels.length, 0));
}
