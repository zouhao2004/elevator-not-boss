/* 《电梯不做主》界面与流程 */
(function () {
  'use strict';

  var DATA = window.GAME_DATA;
  var E = window.ElevatorEngine;
  var Pixel = window.PixelSprites;
  var Sfx = window.Sfx;
  var SAVE_KEY = 'elevator-not-boss-v1';

  /* ---------------- 关卡索引 ---------------- */
  var LEVELS = [];
  DATA.chapters.forEach(function (ch, ci) {
    ch.levels.forEach(function (lv, li) {
      LEVELS.push({
        chapter: ch, chapterIndex: ci, level: lv,
        indexInChapter: li, order: LEVELS.length
      });
    });
  });

  var ACCENTS = { blue: '#5C7480', mustard: '#C9A03C', green: '#6F7F63', red: '#8E2F2A' };
  var PAX_COLORS = {
    orange: '#B85C3E', blue: '#5C7480', mustard: '#C9A03C', coral: '#D07A4F',
    slate: '#586A74', teal: '#7E97A3', green: '#6F7F63'
  };

  /* ---------------- DOM ---------------- */
  var stage = document.getElementById('stage');
  var screenMenu = document.getElementById('screen-menu');
  var screenGame = document.getElementById('screen-game');
  var chapterGrid = document.getElementById('chapter-grid');
  var progressText = document.getElementById('progress-text');
  var levelChapterEl = document.getElementById('level-chapter');
  var levelNameEl = document.getElementById('level-name');
  var tripbar = document.getElementById('tripbar');
  var building = document.getElementById('building');
  var noticesEl = document.getElementById('notices');
  var noticeCount = document.getElementById('notice-count');
  var feedEl = document.getElementById('feed');
  var goalLine = document.getElementById('goal-line');
  var routeEl = document.getElementById('route');
  var keypad = document.getElementById('keypad');
  var precheck = document.getElementById('precheck');
  var departBtn = document.getElementById('btn-depart');
  var modal = document.getElementById('modal');
  var runBanner = document.getElementById('run-banner');
  var runText = document.getElementById('run-text');
  var btnSkip = document.getElementById('btn-skip');
  var btnSound = document.getElementById('btn-sound');
  var floorCanvas = document.getElementById('floor-canvas');

  /* ---------------- 状态 ---------------- */
  var state = {
    screen: 'menu',
    completed: {},
    sound: true,
    levelId: null,
    tripIndex: 0,
    routes: [[], [], []],
    tripDone: [false, false, false],
    phase: 'plan',
    running: false,
    skip: false,
    lastResult: null,
    ruleStatus: {},
    ruleCover: {},
    boarded: {},
    exited: {},
    carFloor: 1,
    runToken: 0
  };

  var modalOpen = false;
  var dom = { pax: {}, car: null, floors: null };

  /* ---------------- 工具 ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function levelCtx(id) {
    for (var i = 0; i < LEVELS.length; i++) if (LEVELS[i].level.id === id) return LEVELS[i];
    return null;
  }
  function currentCtx() { return levelCtx(state.levelId); }
  function currentLevel() { var c = currentCtx(); return c ? c.level : null; }
  function currentTrip() { return currentLevel().trips[state.tripIndex]; }
  function currentRoute() { return state.routes[state.tripIndex]; }
  function allRules(trip) {
    return (trip.rules || []).concat(currentLevel().shiftRules || []);
  }
  function paxById(trip, id) {
    for (var i = 0; i < trip.passengers.length; i++) if (trip.passengers[i].id === id) return trip.passengers[i];
    return null;
  }

  /* ---------------- 存档 ---------------- */
  function save() {
    try {
      var payload = {
        v: 1,
        completed: state.completed,
        sound: state.sound,
        levelId: state.levelId,
        tripIndex: state.tripIndex,
        routes: state.routes,
        tripDone: state.tripDone
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
    } catch (e) { /* 隐私模式等：忽略 */ }
  }

  function load() {
    try {
      var raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return;
      var s = JSON.parse(raw);
      if (!s || s.v !== 1) return;
      if (s.completed && typeof s.completed === 'object') state.completed = s.completed;
      if (s.sound === false) state.sound = false;
      if (s.levelId && levelCtx(s.levelId)) {
        state.levelId = s.levelId;
        state.tripIndex = Math.max(0, Math.min(2, s.tripIndex || 0));
        if (Array.isArray(s.routes) && s.routes.length === 3) {
          state.routes = s.routes.map(function (r) { return Array.isArray(r) ? r.slice() : []; });
        }
        if (Array.isArray(s.tripDone) && s.tripDone.length === 3) state.tripDone = s.tripDone.map(Boolean);
      }
    } catch (e) { /* 损坏存档：从零开始 */ }
  }

  function continueTarget() {
    if (state.levelId && !state.completed[state.levelId] && levelCtx(state.levelId)) {
      return { id: state.levelId, trip: state.tripIndex };
    }
    for (var i = 0; i < LEVELS.length; i++) {
      if (!state.completed[LEVELS[i].level.id]) return { id: LEVELS[i].level.id, trip: 0 };
    }
    return null;
  }

  function isUnlocked(order) {
    if (order === 0) return true;
    return !!state.completed[LEVELS[order - 1].level.id];
  }

  /* ---------------- 尺寸 ---------------- */
  function fitStage() {
    var s = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
    var x = (window.innerWidth - 1280 * s) / 2;
    var y = (window.innerHeight - 720 * s) / 2;
    stage.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + s + ')';
  }
  window.addEventListener('resize', function () {
    fitStage();
    if (state.screen === 'game' && state.levelId) {
      layoutCar();
      setCarFloor(state.carFloor, false);
    }
  });

  /* ---------------- 像素精灵 ---------------- */
  function spriteEl(trait, color, size) {
    return Pixel.make(trait, PAX_COLORS[color] || '#B85C3E', size);
  }

  /* ---------------- 主界面 ---------------- */
  function renderMenu() {
    state.screen = 'menu';
    screenMenu.classList.remove('hidden');
    screenGame.classList.add('hidden');
    closeModal();

    var done = LEVELS.filter(function (x) { return state.completed[x.level.id]; }).length;
    progressText.textContent = '进度 ' + done + ' / ' + LEVELS.length;

    var target = continueTarget();
    var contBtn = document.getElementById('btn-continue');
    if (!target) {
      contBtn.textContent = '全部完成';
      contBtn.disabled = true;
    } else {
      contBtn.disabled = false;
      contBtn.textContent = done === 0 ? '开始值班' : '继续值班';
    }

    chapterGrid.innerHTML = DATA.chapters.map(function (ch, ci) {
      var accent = ACCENTS[ch.accent] || '#7C93A8';
      var rows = ch.levels.map(function (lv, li) {
        var ctx = levelCtx(lv.id);
        var doneLv = !!state.completed[lv.id];
        var isTarget = target && target.id === lv.id;
        var unlocked = isUnlocked(ctx.order);
        var cls = 'level-btn';
        var status = '待值班';
        if (doneLv) { cls += ' is-done'; status = '✓ 已完成'; }
        else if (!unlocked) { cls += ' is-locked'; status = '未解锁'; }
        else if (isTarget) { cls += ' is-current'; status = '继续'; }
        return '<button class="' + cls + '" data-level="' + lv.id + '"' + (unlocked ? '' : ' disabled') + '>' +
          '<span class="level-num">' + ('0' + (ctx.order + 1)).slice(-2) + '</span>' +
          '<span class="level-name">' + esc(lv.name) + '</span>' +
          '<span class="level-state">' + status + '</span>' +
          '</button>';
      }).join('');
      return '<article class="chapter-card" style="--accent:' + accent + '">' +
        '<div class="chapter-top"><span class="chapter-name">' + esc(ch.name) + '</span>' +
        '<span class="chapter-sub">' + esc(ch.subtitle) + '</span></div>' +
        '<p class="chapter-blurb">' + esc(ch.blurb) + '</p>' +
        '<div class="level-list">' + rows + '</div>' +
        '</article>';
    }).join('');

    $$('.level-btn', chapterGrid).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (btn.disabled) return;
        Sfx.click();
        startLevel(btn.dataset.level, null, true);
      });
    });

    updateSoundBtn();
  }

  function doContinue() {
    var target = continueTarget();
    if (!target) return;
    Sfx.click();
    if (state.levelId === target.id && !state.completed[target.id]) {
      startLevel(target.id, { trip: state.tripIndex, routes: state.routes, tripDone: state.tripDone }, false);
    } else {
      startLevel(target.id, { trip: target.trip, routes: null, tripDone: null }, false);
    }
  }

  /* ---------------- 关卡初始化 ---------------- */
  function startLevel(id, resume, fresh) {
    var ctx = levelCtx(id);
    if (!ctx) return;
    state.levelId = id;
    state.phase = 'plan';
    state.running = false;
    state.lastResult = null;
    state.ruleStatus = {};
    state.ruleCover = {};
    state.boarded = {};
    state.exited = {};
    if (fresh || !resume) {
      state.tripIndex = 0;
      state.routes = [[], [], []];
      state.tripDone = [false, false, false];
    } else {
      state.tripIndex = Math.max(0, Math.min(2, resume.trip || 0));
      state.routes = resume.routes ? resume.routes.map(function (r) { return r.slice(); }) : [[], [], []];
      state.tripDone = resume.tripDone ? resume.tripDone.slice() : [false, false, false];
    }
    state.carFloor = currentTrip().startFloor || 1;
    screenMenu.classList.add('hidden');
    screenGame.classList.remove('hidden');
    state.screen = 'game';
    renderAll();
    save();
  }

  function renderAll() {
    var level = currentLevel();
    var trip = currentTrip();
    levelChapterEl.textContent = currentCtx().chapter.name + ' · 第 ' + (currentCtx().order + 1) + ' 关';
    levelNameEl.textContent = level.name;
    state.carFloor = state.carFloor || trip.startFloor || 1;
    renderTripbar();
    renderBuilding();
    renderNotices();
    renderFeed();
    renderGoal();
    renderRoute();
    renderKeypad();
    updatePrecheck();
    updateSoundBtn();
    updateBuilding();
    layoutCar(false);
    setCarFloor(trip.startFloor || 1, false);
  }

  /* ---------------- 趟次条 ---------------- */
  function renderTripbar() {
    var level = currentLevel();
    var trip = currentTrip();
    var html = level.trips.map(function (t, i) {
      var cls = 'trip-chip';
      var mark = '○';
      if (state.tripDone[i]) { cls += ' is-done'; mark = '✓'; }
      else if (i === state.tripIndex) { cls += ' is-current'; mark = '●'; }
      return '<div class="' + cls + '"><span class="tick">' + mark + '</span>第' + (i + 1) + '趟' +
        ' <span class="time">' + esc(t.time) + '</span></div>';
    }).join('');
    var goalHtml = '';
    if (level.goal) {
      var hit = goalMet();
      goalHtml = '<div class="trip-goal"><span class="goal-tag">班次目标</span>' +
        '<span>' + esc(level.goal.text) + (hit ? ' <b>· 已达成</b>' : '') + '</span></div>';
    }
    tripbar.innerHTML = html + goalHtml;
  }

  function goalMet() {
    var level = currentLevel();
    if (!level || !level.goal) return false;
    for (var i = 0; i < 3; i++) {
      if (!state.tripDone[i] || !state.routes[i] || !state.routes[i].length) continue;
      var sim = E.simulate(level.trips[i], state.routes[i]);
      if (sim.exitSeq[0] === level.goal.a) return true;
    }
    return false;
  }

  /* ---------------- 剖面 ---------------- */
  function renderBuilding() {
    var level = currentLevel();
    var F = level.floors;
    var rows = '';
    for (var f = F; f >= 1; f--) {
      rows += '<div class="floor-row" data-floor="' + f + '">' +
        '<span class="floor-tag">' + f + 'F</span>' +
        '<span class="floor-lamp" data-lamp="' + f + '"></span>' +
        '<span class="floor-ghost" aria-hidden="true">' + f + '</span>' +
        '<div class="hall" data-hall="' + f + '"></div>' +
        '</div>';
    }
    building.innerHTML = '<div class="floors">' + rows + '</div>' +
      '<div class="shaft"><div class="car" id="car">' +
      '<div class="car-pax"></div>' +
      '<div class="door left"></div><div class="door right"></div>' +
      '</div></div>';

    dom.car = document.getElementById('car');
    dom.floors = $('.floors', building);
    setDoorFrame(0);
    dom.pax = {};

    var trip = currentTrip();
    trip.passengers.forEach(function (p) {
      var hall = $('[data-hall="' + p.from + '"]', building);
      if (!hall) return;
      var el = document.createElement('div');
      el.className = 'pax';
      el.dataset.pax = p.id;
      el.title = p.name + '：' + p.from + 'F → ' + p.to + 'F';
      el.appendChild(spriteEl(p.trait, p.color, 32));
      var nm = document.createElement('span');
      nm.className = 'pax-name';
      nm.textContent = p.name;
      el.appendChild(nm);
      hall.appendChild(el);
      dom.pax[p.id] = el;
    });

    layoutCar(false);
    setCarFloor(state.carFloor, false);
  }

  function layoutCar() {
    if (!dom.car || !dom.floors) return;
    if (!state.levelId || !currentLevel()) return;
    var F = currentLevel().floors;
    var rowH = dom.floors.clientHeight / F;
    building.style.setProperty('--row-h', Math.round(rowH) + 'px');
    var carH = Math.max(24, Math.min(46, rowH * 0.72));
    dom.car.style.height = carH + 'px';
  }

  function setCarFloor(f, animate) {
    if (!dom.car || !dom.floors) return;
    var level = currentLevel();
    var F = level.floors;
    var rowH = dom.floors.clientHeight / F;
    var carH = dom.car.clientHeight || Math.max(24, rowH * 0.72);
    dom.car.style.top = Math.round((F - f) * rowH + (rowH - carH) / 2) + 'px';
    $$('.floor-row', building).forEach(function (row) {
      row.classList.toggle('is-current', Number(row.dataset.floor) === f);
    });
    $$('.floor-lamp', building).forEach(function (lamp) {
      lamp.classList.toggle('is-lit', Number(lamp.dataset.lamp) === f);
    });
    state.carFloor = f;
    if (floorCanvas && Pixel) Pixel.drawFloorDisplay(floorCanvas, f);
  }

  function moveCarTo(f) {
    var cur = state.carFloor;
    if (cur === f) return wait(50);
    var step = f > cur ? 1 : -1;
    var chain = Promise.resolve();
    var n = cur;
    while (n !== f) {
      n += step;
      (function (nf) {
        chain = chain.then(function () {
          setCarFloor(nf, false);
          if (Sfx.tick && !state.skip) Sfx.tick();
          return wait(70);
        });
      })(n);
    }
    return chain;
  }

  function setDoorFrame(n) {
    if (dom.car) dom.car.dataset.door = String(n);
  }

  function animateDoors(open) {
    var frames = open ? [1, 2, 3] : [2, 1, 0];
    var chain = Promise.resolve();
    frames.forEach(function (fr) {
      chain = chain.then(function () {
        setDoorFrame(fr);
        return wait(55);
      });
    });
    return chain;
  }

  function updateBuilding() {
    var trip = currentTrip();
    var route = currentRoute();
    trip.passengers.forEach(function (p) {
      var el = dom.pax[p.id];
      if (!el) return;
      var gone = state.boarded[p.id] || state.exited[p.id];
      el.classList.toggle('is-gone', !!gone);
      var idxFrom = route.indexOf(p.from);
      var idxTo = route.indexOf(p.to);
      var warn = !gone && idxFrom >= 0 && idxTo >= 0 && idxFrom > idxTo;
      el.classList.toggle('is-warn', warn);
      el.classList.toggle('is-unset', !gone && route.length > 0 && idxFrom < 0);
    });
    updateCarDots();
  }

  function updateCarDots() {
    if (!dom.car) return;
    var trip = currentTrip();
    var box = $('.car-pax', dom.car);
    var onboard = trip.passengers.filter(function (p) { return state.boarded[p.id] && !state.exited[p.id]; });
    var limit = 4;
    box.innerHTML = '';
    onboard.slice(0, limit).forEach(function (p) {
      var c = Pixel.make(p.trait, PAX_COLORS[p.color] || '#B85C3E', 16);
      c.classList.add('car-dot');
      c.title = p.name + '：' + p.from + 'F → ' + p.to + 'F';
      box.appendChild(c);
    });
    if (onboard.length > limit) {
      var more = document.createElement('span');
      more.className = 'car-more';
      more.textContent = '+' + (onboard.length - limit);
      box.appendChild(more);
    }
  }

  /* ---------------- 告示栏 ---------------- */
  function renderNotices() {
    var trip = currentTrip();
    var rules = allRules(trip);
    noticeCount.textContent = rules.length + ' 张';
    noticesEl.innerHTML = rules.map(function (r) {
      var pax = r.params && r.params.a ? paxById(trip, r.params.a) : null;
      var iconSlot = pax
        ? '<span class="notice-icon-slot" data-trait="' + esc(pax.trait) + '" data-color="' + esc(pax.color) + '"></span>'
        : '<span class="notice-icon-slot" data-trait="floor" data-color="blue"></span>';
      var claim = pax ? esc(pax.name) + ' · ' + pax.from + 'F → ' + pax.to + 'F' : '楼层告示';
      var status = state.ruleStatus[r.id];
      var cls = 'notice tier-' + (r.tier || 2);
      var stamp = '';
      var cover = '';
      if (status === 'ok') { cls += ' is-ok'; stamp = '<span class="stamp ok">满足</span>'; }
      else if (status === 'violated') { cls += ' is-violated'; stamp = '<span class="stamp bad">违反</span>'; }
      else if (status === 'void') {
        cls += ' is-void';
        stamp = '<span class="stamp void">作废</span>';
        var coverId = state.ruleCover[r.id];
        var coverRule = rules.filter(function (x) { return x.id === coverId; })[0];
        if (coverRule) cover = '<div class="notice-cover">被《' + esc(coverRule.text.replace(/[「」]/g, '')) + '》覆盖</div>';
      }
      return '<article class="' + cls + '" data-rule="' + r.id + '">' +
        '<div class="notice-top">' +
        '<span class="notice-src">' + esc(E.TIERS[r.tier] || '告示') + '</span>' +
        (r.shiftWide ? '<span class="notice-shift">班次</span>' : '') +
        '<span class="notice-tier">' + esc(E.TIER_MARK[r.tier] || '') + '</span>' +
        '</div>' +
        '<p class="notice-text">' + esc(r.text) + '</p>' +
        '<div class="notice-claim">' + iconSlot + '<span>' + claim + '</span></div>' +
        cover + stamp +
        '</article>';
    }).join('');
    $$('.notice-icon-slot', noticesEl).forEach(function (slot) {
      slot.appendChild(Pixel.make(slot.dataset.trait, PAX_COLORS[slot.dataset.color] || '#B85C3E', 16));
    });
    requestAnimationFrame(function () {
      var foot = document.getElementById('notice-foot');
      if (!foot) return;
      var more = noticesEl.scrollHeight > noticesEl.clientHeight + 2;
      foot.textContent = more ? ('共 ' + rules.length + ' 张 · 可向下滚动查看') : '告示是否满足，发车后结算。';
    });
  }

  function renderFeed() {
    var trip = currentTrip();
    if (!trip.feed) { feedEl.classList.add('hidden'); feedEl.innerHTML = ''; return; }
    var add = trip.feed.added || [];
    var del = trip.feed.removed || [];
    var html = '<b>告示变动</b> · 新增 ' + add.length + ' / 撤下 ' + del.length;
    if (add.length) html += '<br><span class="feed-add">+ ' + esc(shortText(add[0], 24)) + '</span>';
    if (del.length) html += '<br><span class="feed-del">− ' + esc(shortText(del[0], 24)) + '</span>';
    feedEl.innerHTML = html;
    feedEl.classList.remove('hidden');
  }

  function shortText(s, n) {
    var t = String(s || '').replace(/[「」]/g, '');
    return t.length > n ? t.slice(0, n) + '…' : t;
  }

  function renderGoal() {
    var level = currentLevel();
    if (!level.goal) { goalLine.classList.add('hidden'); goalLine.innerHTML = ''; return; }
    var hit = goalMet();
    goalLine.innerHTML = '<b>班次目标</b> · ' + esc(level.goal.text) + '（第 3 趟后结算）' + (hit ? ' · 已达成' : '');
    goalLine.classList.remove('hidden');
  }

  /* ---------------- 路线 ---------------- */
  function renderRoute() {
    var route = currentRoute();
    routeEl.innerHTML = route.map(function (f, i) {
      return '<span class="chip">' + f + 'F' +
        '<button class="chip-x" data-remove="' + i + '" title="移除">×</button></span>';
    }).join('');
    $$('.chip-x', routeEl).forEach(function (b) {
      b.addEventListener('click', function () {
        if (state.running) return;
        var i = Number(b.dataset.remove);
        currentRoute().splice(i, 1);
        Sfx.click();
        afterRouteChange();
      });
    });
    document.getElementById('btn-undo').disabled = state.running || !route.length;
    document.getElementById('btn-clear').disabled = state.running || !route.length;
    departBtn.disabled = state.running || !route.length;
    setNextStop(!state.lastResult && route.length ? route[0] : null);
  }

  function setNextStop(f) {
    var el = document.getElementById('next-stop');
    if (!el) return;
    el.querySelector('b').textContent = f ? f + 'F' : '--';
  }

  function renderKeypad() {
    var F = currentLevel().floors;
    var route = currentRoute();
    var floors = [];
    for (var f = F; f >= 1; f--) floors.push(f);
    keypad.innerHTML = floors.map(function (f) {
      var used = route.indexOf(f) >= 0;
      return '<button class="key" data-floor="' + f + '"' + (used || state.running ? ' disabled' : '') + '>' + f + '</button>';
    }).join('');
    $$('.key', keypad).forEach(function (b) {
      b.addEventListener('click', function () {
        addFloor(Number(b.dataset.floor));
        b.classList.add('is-pressed');
        setTimeout(function () { b.classList.remove('is-pressed'); }, 90);
      });
    });
  }

  function addFloor(f) {
    if (state.running || !f) return;
    var route = currentRoute();
    if (route.indexOf(f) >= 0) return;
    if (route.length >= currentLevel().floors) return;
    route.push(f);
    Sfx.key();
    afterRouteChange();
  }

  function undo() {
    if (state.running) return;
    var route = currentRoute();
    if (!route.length) return;
    route.pop();
    Sfx.click();
    afterRouteChange();
  }

  function clearRoute() {
    if (state.running) return;
    if (!currentRoute().length) return;
    state.routes[state.tripIndex] = [];
    Sfx.click();
    afterRouteChange();
  }

  function afterRouteChange() {
    state.ruleStatus = {};
    state.ruleCover = {};
    state.lastResult = null;
    renderRoute();
    renderKeypad();
    renderNotices();
    updatePrecheck();
    updateBuilding();
    save();
  }

  function updatePrecheck() {
    var trip = currentTrip();
    var route = currentRoute();
    if (!route.length) {
      precheck.className = 'precheck';
      precheck.innerHTML = '还没排停靠。<span class="pc-tip">点楼层键加入顺序，发车后结算告示。</span>';
      return;
    }
    var sim = E.simulate(trip, route);
    var scheduled = {};
    route.forEach(function (f) { scheduled[f] = 1; });
    var missing = trip.passengers.filter(function (p) { return !scheduled[p.from]; });
    var missingDrop = trip.passengers.filter(function (p) { return !scheduled[p.to]; });
    var wrong = [];
    trip.passengers.forEach(function (p) {
      if (scheduled[p.from] && scheduled[p.to] && route.indexOf(p.from) > route.indexOf(p.to)) wrong.push(p);
    });
    if (missing.length) {
      precheck.className = 'precheck';
      precheck.innerHTML = '还有 <b>' + missing.length + '</b> 人的候梯楼层没排进路线。' +
        '<span class="pc-tip">没排到的楼层等于没接到人。</span>';
    } else if (missingDrop.length) {
      precheck.className = 'precheck';
      precheck.innerHTML = '还有 <b>' + missingDrop.length + '</b> 人的目的楼层没排进路线。' +
        '<span class="pc-tip">接上了却没地方下，等于没送到。</span>';
    } else if (wrong.length) {
      precheck.className = 'precheck';
      precheck.innerHTML = '结构预检：<b>' + wrong.length + '</b> 人会错过（送人排在了接人之前）。' +
        '<span class="pc-tip">' + esc(wrong.map(function (p) { return p.name; }).join('、')) + '</span>';
    } else if (sim.unserved.length) {
      precheck.className = 'precheck';
      precheck.innerHTML = '结构预检：<b>' + sim.unserved.length + '</b> 人会送不到。' +
        '<span class="pc-tip">检查谁的下车楼层排在了接人之前。</span>';
    } else {
      precheck.className = 'precheck is-ok';
      precheck.innerHTML = '结构预检：<b>所有人都能送到</b>。告示是否满足，发车后才知道。';
    }
  }

  /* ---------------- 发车与结算 ---------------- */
  function wait(ms) {
    if (state.skip) return Promise.resolve();
    return new Promise(function (r) { setTimeout(r, ms); });
  }

  function depart() {
    if (state.running) return;
    var route = currentRoute();
    if (!route.length) return;
    if (state.phase === 'result') closeModal();
    state.ruleStatus = {};
    state.ruleCover = {};
    state.lastResult = null;
    renderNotices();
    runRoute();
  }

  function runRoute() {
    var level = currentLevel();
    var trip = currentTrip();
    var route = currentRoute().slice();
    var sim = E.simulate(trip, route);
    var result = E.evaluateTrip(trip, route, level.shiftRules);
    var token = ++state.runToken;

    state.running = true;
    state.skip = false;
    state.phase = 'run';
    state.boarded = {};
    state.exited = {};
    state.carFloor = trip.startFloor || 1;
    renderKeypad();
    renderRoute();
    updateBuilding();
    setCarFloor(state.carFloor, false);
    setDoorFrame(0);
    runBanner.classList.remove('hidden');
    runText.textContent = '电梯运行中…';
    btnSkip.disabled = false;

    var chain = Promise.resolve();

    sim.stops.forEach(function (stop) {
      chain = chain.then(function () {
        if (token !== state.runToken) return;
        setNextStop(stop.floor);
        return moveCarTo(stop.floor);
      }).then(function () {
        if (token !== state.runToken) return;
        Sfx.door();
        return animateDoors(true);
      }).then(function () {
        if (token !== state.runToken) return;
        stop.exited.forEach(function (id) {
          state.exited[id] = 1;
          delete state.boarded[id];
        });
        updateBuilding();
        return wait(140);
      }).then(function () {
        if (token !== state.runToken) return;
        stop.boarded.forEach(function (id) { state.boarded[id] = 1; });
        updateBuilding();
        Sfx.key();
        return wait(150);
      }).then(function () {
        if (token !== state.runToken) return;
        return animateDoors(false);
      });
    });

    chain.then(function () {
      if (token !== state.runToken) return;
      setDoorFrame(0);
      runBanner.classList.add('hidden');
      state.running = false;
      state.phase = 'result';
      state.lastResult = result;
      state.ruleStatus = {};
      state.ruleCover = {};
      result.results.forEach(function (r) {
        if (r.void) {
          state.ruleStatus[r.rule.id] = 'void';
          state.ruleCover[r.rule.id] = r.coveredBy;
        } else {
          state.ruleStatus[r.rule.id] = r.ok ? 'ok' : 'violated';
        }
      });
      renderNotices();
      renderRoute();
      renderKeypad();
      updatePrecheck();
      if (result.ok) Sfx.win(); else Sfx.error();
      setTimeout(function () {
        if (state.screen !== 'game') return;
        if (state.lastResult !== result) return;
        showResult(result);
      }, 260);
    }).catch(function (err) {
      console.error(err);
      state.running = false;
      runBanner.classList.add('hidden');
    });
  }

  btnSkip.addEventListener('click', function () {
    state.skip = true;
    runText.textContent = '已跳过动画';
    btnSkip.disabled = true;
  });

  /* ---------------- 结算弹层 ---------------- */
  function ruleRow(r, kind) {
    var mark = kind === 'ok' ? '✓' : kind === 'void' ? '—' : '✕';
    var extra = '';
    if (kind === 'void') {
      var cover = allRules(currentTrip()).filter(function (x) { return x.id === r.coveredBy; })[0];
      if (cover) extra = '<div class="result-note" style="margin:2px 0 0">被《' + esc(cover.text.replace(/[「」]/g, '')) + '》覆盖，本趟不作数。</div>';
    }
    return '<div class="result-row ' + kind + '"><span class="mark ' + kind + '">' + mark + '</span>' +
      '<span>' + esc(r.rule.text) + extra + '</span></div>';
  }

  function showResult(result) {
    var trip = currentTrip();
    var ok = result.ok;
    var html = '<div class="result-head">' +
      '<div class="result-badge ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✓' : '×') + '</div>' +
      '<div><div class="result-title">' + (ok ? '本趟通过' : '本趟被投诉') + '</div>' +
      '<div class="result-sub">' + esc(trip.time) + ' · 第 ' + (state.tripIndex + 1) + ' 趟 · 乘客 ' + trip.passengers.length + ' 人</div></div>' +
      '</div>';

    if (result.unserved.length) {
      html += '<div class="result-section"><h4>没送达</h4><div class="result-list">' +
        result.unserved.map(function (u) {
          var p = paxById(trip, u.id);
          var why = u.reason === 'pickup'
            ? ('没接到：' + p.from + 'F 没有停靠')
            : ('没送到：' + p.to + 'F 没有停靠，或排在了接人之前');
          return '<div class="result-row bad"><span class="mark bad">✕</span><span><b>' + esc(p.name) + '</b> · ' + esc(why) + '</span></div>';
        }).join('') + '</div></div>';
    }

    var violated = result.results.filter(function (r) { return !r.ok && !r.void; });
    var voided = result.results.filter(function (r) { return r.void; });
    var passed = result.results.filter(function (r) { return r.ok; });

    if (violated.length) {
      html += '<div class="result-section"><h4>违反的告示</h4><div class="result-list">' +
        violated.map(function (r) { return ruleRow(r, 'bad'); }).join('') + '</div></div>';
    }
    if (voided.length) {
      html += '<div class="result-section"><h4>作废的告示（冲突）</h4><div class="result-list">' +
        voided.map(function (r) { return ruleRow(r, 'void'); }).join('') + '</div></div>';
    }
    if (passed.length) {
      html += '<div class="result-section"><h4>满足的告示</h4><div class="result-list">' +
        passed.map(function (r) { return ruleRow(r, 'ok'); }).join('') + '</div></div>';
    }

    var actions = '';
    if (ok) {
      if (state.tripIndex < 2) {
        actions += '<button class="btn btn-primary" data-action="nextTrip">下一趟 →</button>';
      } else {
        actions += '<button class="btn btn-primary" data-action="finish">完成本关</button>';
      }
    } else {
      actions += '<button class="btn btn-primary" data-action="retry">再排一次</button>';
    }
    html += '<div class="dialog-actions">' + actions + '</div>';

    openModal(html);
  }

  function advanceTrip() {
    closeModal();
    if (state.tripIndex < 2) {
      state.tripDone[state.tripIndex] = true;
      state.tripIndex += 1;
      state.routes[state.tripIndex] = state.routes[state.tripIndex] || [];
      state.phase = 'plan';
      state.ruleStatus = {};
      state.ruleCover = {};
      state.lastResult = null;
      state.boarded = {};
      state.exited = {};
      state.carFloor = currentTrip().startFloor || 1;
      Sfx.ding();
      save();
      renderAll();
    }
  }

  function finishLevel() {
    var level = currentLevel();
    state.tripDone[2] = true;
    if (level.goal && !E.goalPass(level.goal, level, state.routes)) {
      showGoalFail();
      return;
    }
    state.completed[level.id] = true;
    save();
    Sfx.win();
    var ctx = currentCtx();
    var next = LEVELS[ctx.order + 1];
    var html = '<div class="result-head">' +
      '<div class="result-badge ok">✓</div>' +
      '<div><div class="result-title">第 ' + (ctx.order + 1) + ' 关 · ' + esc(level.name) + ' 完成</div>' +
      '<div class="result-sub">三趟全部合格 · ' + esc(currentCtx().chapter.name) + '</div></div></div>' +
      '<div class="result-note">值班记录已经归档。接下来是' + (next ? ('第 ' + (ctx.order + 2) + ' 关「' + esc(next.level.name) + '」') : '全部关卡') + '。</div>' +
      '<div class="dialog-actions">' +
      (next ? '<button class="btn" data-action="menu">返回大厅</button><button class="btn btn-primary" data-action="nextLevel">下一关 →</button>'
        : '<button class="btn btn-primary" data-action="menu">返回大厅</button>') +
      '</div>';
    openModal(html);
  }

  function showGoalFail() {
    var level = currentLevel();
    var html = '<div class="result-head">' +
      '<div class="result-badge bad">!</div>' +
      '<div><div class="result-title">班次目标没达成</div>' +
      '<div class="result-sub">三趟都跑完了，但总账还差一项</div></div></div>' +
      '<div class="result-note">' + esc(level.goal.text) + '。<br>需要重跑第三趟，把这件事补上。</div>' +
      '<div class="dialog-actions"><button class="btn" data-action="menu">返回大厅</button>' +
      '<button class="btn btn-primary" data-action="rerun3">重跑第三趟</button></div>';
    openModal(html);
  }

  function rerunThird() {
    closeModal();
    state.routes[2] = [];
    state.tripDone[2] = false;
    state.tripIndex = 2;
    state.phase = 'plan';
    state.ruleStatus = {};
    state.ruleCover = {};
    state.lastResult = null;
    state.boarded = {};
    state.exited = {};
    state.carFloor = currentTrip().startFloor || 1;
    save();
    renderAll();
  }

  /* ---------------- 弹层 ---------------- */
  function openModal(html) {
    modal.innerHTML = '<div class="dialog">' + html + '</div>';
    modal.classList.remove('hidden');
    modalOpen = true;
  }

  function openWide(html) {
    modal.innerHTML = '<div class="dialog wide">' + html + '</div>';
    modal.classList.remove('hidden');
    modalOpen = true;
  }

  function closeModal() {
    modal.classList.add('hidden');
    modal.innerHTML = '';
    modalOpen = false;
  }

  modal.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('[data-action]') : null;
    if (!btn) return;
    var a = btn.dataset.action;
    if (a === 'retry') { closeModal(); state.phase = 'plan'; renderRoute(); renderKeypad(); }
    else if (a === 'nextTrip') advanceTrip();
    else if (a === 'finish') finishLevel();
    else if (a === 'rerun3') rerunThird();
    else if (a === 'menu') renderMenu();
    else if (a === 'nextLevel') {
      var next = LEVELS[currentCtx().order + 1];
      closeModal();
      if (next) startLevel(next.level.id, null, true);
    } else if (a === 'close') closeModal();
    else if (a === 'reset') doReset();
    else if (a === 'hintClose') closeModal();
  });

  /* ---------------- 提示 / 手册 ---------------- */
  function showHint() {
    var trip = currentTrip();
    var html = '<h3>调度提示</h3><div class="dialog-sub">第 ' + (state.tripIndex + 1) + ' 趟 · ' + esc(trip.time) + '</div>' +
      '<div class="hint-card">' + esc(trip.hint) + '</div>' +
      '<div class="result-note">提示只解释一条最紧的告示，不直接给出顺序。</div>' +
      '<div class="dialog-actions"><button class="btn btn-primary" data-action="hintClose">知道了</button></div>';
    openModal(html);
  }

  function showManual() {
    var html = '<h3>玩法手册</h3><div class="dialog-sub">电梯不做主 · 楼层调度处内部资料</div>' +
      '<div class="help-block"><h4>你要做的事</h4>' +
      '<p>每一关是一个班次，包含三趟。每趟先读告示，再决定电梯按什么顺序停靠。停靠顺序里可以跳过没人上下的楼层，但每层最多停一次。</p>' +
      '<p>到站先下后上。接人的停靠必须早于送人的停靠，否则这位乘客会被错过。</p></div>' +
      '<div class="help-block"><h4>告示什么时候判定</h4>' +
      '<p>排顺序的时候不会逐条告诉你对错，发车后统一结算。结算会列出所有违反项和作废项。结算结果会留在告示卡上，改动顺序后清空。</p>' +
      '<p>带「班次」标记的告示，本班次的每一趟都要单独满足；三趟全部通过，这一关才算完成。</p></div>' +
      '<div class="help-block"><h4>告示的优先级</h4>' +
      '<p>告示分三个来源。两条告示互相矛盾时，高优先级生效，低优先级盖“作废”章，不计失败。</p>' +
      '<table class="tier-table">' +
      '<tr><td class="tier-1-cell">消防条例</td><td>最高。安全相关，不可违背。</td></tr>' +
      '<tr><td class="tier-2-cell">物业告示</td><td>楼宇管理方贴的，高于乘客个人请求。</td></tr>' +
      '<tr><td class="tier-3-cell">乘客便条</td><td>最低。和上面两条冲突时会被作废。</td></tr>' +
      '</table></div>' +
      '<div class="help-block"><h4>操作</h4>' +
      '<ul><li>点楼层键加入停靠顺序；点顺序块上的 × 移除。</li><li>键盘 1–9 加楼层，Backspace 撤销，Enter 发车。</li>' +
      '<li>失败不扣分，顺序保留，改完再发。</li></ul></div>' +
      '<div class="dialog-actions"><button class="btn btn-primary" data-action="close">知道了</button></div>';
    openWide(html);
  }

  /* ---------------- 重置 ---------------- */
  function showReset() {
    var html = '<h3>重置进度</h3><div class="dialog-sub">不可撤销</div>' +
      '<div class="result-note">会清空：已完成关卡、当前排班、以及所有本地存档。<br>不会影响游戏文件本身。</div>' +
      '<div class="dialog-actions"><button class="btn" data-action="close">取消</button>' +
      '<button class="btn btn-danger" data-action="reset">确认重置</button></div>';
    openModal(html);
  }

  function doReset() {
    try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
    state.completed = {};
    state.levelId = null;
    state.tripIndex = 0;
    state.routes = [[], [], []];
    state.tripDone = [false, false, false];
    state.phase = 'plan';
    state.ruleStatus = {};
    state.ruleCover = {};
    state.lastResult = null;
    Sfx.error();
    closeModal();
    renderMenu();
  }

  /* ---------------- 音效 ---------------- */
  function updateSoundBtn() {
    btnSound.textContent = '音效 ' + (state.sound ? '开' : '关');
    btnSound.setAttribute('aria-pressed', state.sound ? 'true' : 'false');
  }

  function toggleSound() {
    state.sound = !state.sound;
    Sfx.setEnabled(state.sound);
    updateSoundBtn();
    save();
    if (state.sound) Sfx.click();
  }

  /* ---------------- 事件 ---------------- */
  document.getElementById('btn-continue').addEventListener('click', doContinue);
  document.getElementById('btn-help').addEventListener('click', showManual);
  document.getElementById('btn-reset').addEventListener('click', showReset);

  document.getElementById('btn-back').addEventListener('click', function () {
    if (state.running) return;
    save();
    renderMenu();
  });
  document.getElementById('btn-hint').addEventListener('click', showHint);
  document.getElementById('btn-manual').addEventListener('click', showManual);
  btnSound.addEventListener('click', toggleSound);
  document.getElementById('btn-retry').addEventListener('click', function () {
    if (state.running) return;
    state.routes[state.tripIndex] = [];
    afterRouteChange();
    Sfx.click();
  });
  document.getElementById('btn-undo').addEventListener('click', undo);
  document.getElementById('btn-clear').addEventListener('click', clearRoute);
  departBtn.addEventListener('click', depart);

  document.addEventListener('keydown', function (e) {
    if (state.screen !== 'game' || modalOpen || state.running) return;
    if (e.key >= '1' && e.key <= '9') {
      var f = Number(e.key);
      if (f >= 1 && f <= currentLevel().floors) { addFloor(f); }
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      undo();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (!departBtn.disabled) depart();
    } else if (e.key === 'Escape') {
      closeModal();
    }
  });

  /* ---------------- 启动 ---------------- */
  load();
  fitStage();
  Sfx.setEnabled(state.sound);
  renderMenu();
  if (!state.sound) updateSoundBtn();

  // 调试入口：index.html?level=1-1&trip=2（正常游玩不需要）
  try {
    var params = new URLSearchParams(window.location.search);
    var devLevel = params.get('level');
    if (devLevel && levelCtx(devLevel)) {
      startLevel(devLevel, null, true);
      var t = Number(params.get('trip') || 0);
      if (t > 0 && t < 3) {
        state.tripIndex = t;
        renderAll();
      }
    }
  } catch (e) { /* 忽略 */ }

  window.__elevator = { state: state, levels: LEVELS };
})();
