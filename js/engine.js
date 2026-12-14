/* 《电梯不做主》核心判定引擎
 * 纯函数，不依赖 DOM。浏览器下挂到 window.ElevatorEngine，Node 下可 require。
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.ElevatorEngine = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var TIERS = { 1: '消防条例', 2: '物业告示', 3: '乘客便条' };
  var TIER_MARK = { 1: 'Ⅰ', 2: 'Ⅱ', 3: 'Ⅲ' };

  function activeFloors(trip) {
    var set = {};
    trip.passengers.forEach(function (p) { set[p.from] = 1; set[p.to] = 1; });
    return Object.keys(set).map(Number).sort(function (a, b) { return a - b; });
  }

  function permutations(arr) {
    var out = [];
    (function rec(cur, rest) {
      if (!rest.length) { out.push(cur.slice()); return; }
      for (var i = 0; i < rest.length; i++) {
        var next = rest.slice();
        var item = next.splice(i, 1)[0];
        cur.push(item);
        rec(cur, next);
        cur.pop();
      }
    })([], arr);
    return out;
  }

  function simulate(trip, route) {
    var seen = {};
    var clean = [];
    (route || []).forEach(function (f) {
      if (!seen[f]) { seen[f] = 1; clean.push(f); }
    });
    var onboard = [];
    var boarded = {};
    var exitIndex = {};
    var pickupIndex = {};
    var stops = [];
    clean.forEach(function (floor, idx) {
      var stop = { floor: floor, index: idx, boarded: [], exited: [] };
      for (var i = onboard.length - 1; i >= 0; i--) {
        var p = onboard[i];
        if (p.to === floor) {
          stop.exited.unshift(p.id);
          exitIndex[p.id] = idx;
          onboard.splice(i, 1);
        }
      }
      trip.passengers.forEach(function (p) {
        if (p.from === floor && !boarded[p.id]) {
          boarded[p.id] = 1;
          pickupIndex[p.id] = idx;
          stop.boarded.push(p.id);
          onboard.push(p);
        }
      });
      stop.load = onboard.length;
      stops.push(stop);
    });
    var exitSeq = [];
    stops.forEach(function (s) {
      s.exited.forEach(function (id) { exitSeq.push(id); });
    });
    var unserved = [];
    trip.passengers.forEach(function (p) {
      if (!boarded[p.id]) unserved.push({ id: p.id, name: p.name, reason: 'pickup' });
      else if (!(p.id in exitIndex)) unserved.push({ id: p.id, name: p.name, reason: 'drop' });
    });
    return {
      route: clean,
      stops: stops,
      exitSeq: exitSeq,
      pickupIndex: pickupIndex,
      exitIndex: exitIndex,
      unserved: unserved,
      servedCount: trip.passengers.length - unserved.length
    };
  }

  function indexOfFloor(sim, floor) {
    return sim.route.indexOf(floor);
  }

  function checkRule(rule, sim) {
    var p = rule.params || {};
    var ia, ib;
    switch (rule.kind) {
      case 'capacity': return sim.stops.every(s => s.load <= p.max);
      case 'express': return sim.exitIndex[p.a] === sim.pickupIndex[p.a] + 1;
      case 'exitBefore':
        ia = sim.exitIndex[p.a];
        ib = sim.exitIndex[p.b];
        return ia != null && ib != null && ia < ib;
      case 'exitFirst':
        return sim.exitSeq.length > 0 && sim.exitSeq[0] === p.a;
      case 'exitNotFirst':
        return sim.exitSeq.length > 0 && (p.a in sim.exitIndex) && sim.exitSeq[0] !== p.a;
      case 'exitLast':
        return sim.exitSeq.length > 0 && sim.exitSeq[sim.exitSeq.length - 1] === p.a;
      case 'exitNth':
        return sim.exitSeq[p.n - 1] === p.a;
      case 'noStopWhile':
        if (!(p.a in sim.pickupIndex) || !(p.a in sim.exitIndex)) return false;
        return !sim.stops.some(function (s) {
          return s.floor === p.floor &&
            s.index > sim.pickupIndex[p.a] &&
            s.index < sim.exitIndex[p.a];
        });
      case 'stopOrder':
        ia = indexOfFloor(sim, p.first);
        ib = indexOfFloor(sim, p.second);
        return ia >= 0 && ib >= 0 && ia < ib;
      case 'noStopAt':
        return indexOfFloor(sim, p.floor) < 0;
      case 'firstStopNot':
        return sim.route.length > 0 && sim.route[0] !== p.floor;
      default:
        return true;
    }
  }

  function groupOf(rules) {
    var groups = {};
    rules.forEach(function (r) {
      if (!r.group) return;
      if (!groups[r.group]) groups[r.group] = [];
      groups[r.group].push(r);
    });
    return groups;
  }

  /** 规则组是否整体通过：组内只看最高优先级（tier 数字最小者） */
  function rulesPass(rules, sim) {
    var groups = groupOf(rules);
    var groupBlocked = {};
    for (var g in groups) {
      var list = groups[g];
      var top = Math.min.apply(null, list.map(function (r) { return r.tier; }));
      var tops = list.filter(function (r) { return r.tier === top; });
      var ok = tops.every(function (r) { return checkRule(r, sim); });
      if (!ok) groupBlocked[g] = true;
    }
    return rules.every(function (r) {
      if (r.group) return true;
      return checkRule(r, sim);
    }) && Object.keys(groupBlocked).length === 0;
  }

  function evaluateTrip(trip, route, extraRules) {
    var sim = simulate(trip, route);
    var rules = (trip.rules || []).concat(extraRules || []);
    var results = rules.map(function (r) {
      return { rule: r, ok: checkRule(r, sim), void: false, coveredBy: null };
    });
    results.forEach(function (res) {
      if (res.ok || !res.rule.group) return;
      var higher = results.filter(function (o) {
        return o.rule.group === res.rule.group && o.rule.tier < res.rule.tier && o.ok;
      });
      if (higher.length) {
        res.void = true;
        res.coveredBy = higher[0].rule.id;
      }
    });
    var failed = results.filter(function (r) { return !r.ok && !r.void; });
    var voided = results.filter(function (r) { return r.void; });
    return {
      sim: sim,
      results: results,
      failed: failed,
      voided: voided,
      unserved: sim.unserved,
      ok: sim.unserved.length === 0 && failed.length === 0
    };
  }

  function solveTrip(trip, extraRules) {
    const floors = activeFloors(trip), valid = [], path = [];
    const needs = floors.map(f => trip.passengers.filter(p => p.to === f).map(p => p.from));
    function visit() {
      if (path.length === floors.length) {
        if (evaluateTrip(trip, path, extraRules).ok) valid.push(path.slice());
        return;
      }
      floors.forEach((f,i) => {
        if (path.includes(f) || needs[i].some(x => !path.includes(x))) return;
        path.push(f); visit(); path.pop();
      });
    }
    visit();
    return { total: floors.reduce((a,_,i) => a*(i+1),1), solutions: valid };
  }

  function countSolutions(trip, extraRules) {
    return solveTrip(trip, extraRules).solutions.length;
  }

  function goalPass(goal, level, routes) {
    if (!goal) return true;
    if (goal.kind === 'atLeastOneTripExitFirst') {
      return routes.some(function (r, i) {
        if (!r) return false;
        var sim = simulate(level.trips[i], r);
        return sim.exitSeq[0] === goal.a;
      });
    }
    if (goal.kind === 'atLeastOneTripLastStop') {
      return routes.some(function (r) { return r && r[r.length - 1] === goal.floor; });
    }
    if (goal.kind === 'atLeastOneTripFirstStop') {
      return routes.some(function (r) { return r && r[0] === goal.floor; });
    }
    if (goal.kind === 'noTripFirstStop') {
      return routes.every(function (r) { return r && r[0] !== goal.floor; });
    }
    return true;
  }

  return {
    TIERS: TIERS,
    TIER_MARK: TIER_MARK,
    activeFloors: activeFloors,
    permutations: permutations,
    distance: (trip, route) => route.reduce((d,f,i) => d + Math.abs(f - (i ? route[i-1] : trip.startFloor || 1)), 0),
    simulate: simulate,
    checkRule: checkRule,
    rulesPass: rulesPass,
    evaluateTrip: evaluateTrip,
    solveTrip: solveTrip,
    countSolutions: countSolutions,
    goalPass: goalPass
  };
});
