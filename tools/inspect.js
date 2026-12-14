'use strict';
const DATA = require('../js/data.js');
const E = require('../js/engine.js');
require('../js/layouts');
const filter = process.argv[2];
DATA.chapters.forEach(ch => ch.levels.forEach(lv => {
  if (filter && lv.id !== filter) return;
  console.log('\n' + lv.id + ' ' + lv.name + ' (' + lv.floors + 'F)');
  console.log('  ' + lv.intro);
  if (lv.goal) console.log('  [班次目标] ' + lv.goal.text);
  lv.shiftRules.forEach(r => console.log('  [班次] ' + r.text));
  lv.trips.forEach((t, i) => {
    console.log('  趟' + (i + 1) + ' ' + t.time + '  乘客' + t.passengers.length);
    if (t.feed) console.log('   变动 新增:' + JSON.stringify(t.feed.added) + ' 撤下:' + JSON.stringify(t.feed.removed));
    console.log('   ' + t.passengers.map(p => p.name + '(' + p.id + ')' + p.from + '→' + p.to).join('  '));
    t.rules.forEach(r => console.log('   - [' + r.kind + '|tier' + r.tier + (r.group ? '|' + r.group : '') + '] ' + r.text));
    const sol = E.solveTrip(t, lv.shiftRules).solutions;
    console.log('   解数 ' + sol.length + '  例 ' + JSON.stringify(sol[0]));
    console.log('   最短里程 ' + t.par);
  });
}));
