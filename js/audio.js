/* 程序音效：无外部素材 */
(function () {
  'use strict';
  var ctx = null;
  var enabled = true;

  function ensure() {
    if (!enabled) return null;
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { ctx = new AC(); } catch (e) { return null; }
    }
    if (ctx.state === 'suspended') { ctx.resume(); }
    return ctx;
  }

  function tone(freq, dur, type, gain, delay, glideTo) {
    var c = ensure();
    if (!c) return;
    var t0 = c.currentTime + (delay || 0);
    var osc = c.createOscillator();
    var g = c.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.04, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  window.Sfx = {
    setEnabled: function (v) { enabled = !!v; if (!v && ctx) { try { ctx.suspend(); } catch (e) {} } },
    isEnabled: function () { return enabled; },
    key: function () { tone(680, 0.045, 'square', 0.025); },
    tick: function () { tone(300, 0.028, 'square', 0.012); },
    click: function () { tone(420, 0.05, 'triangle', 0.03); },
    door: function () { tone(180, 0.12, 'sine', 0.025, 0, 150); },
    ding: function () {
      tone(720, 0.12, 'sine', 0.04);
      tone(960, 0.18, 'sine', 0.035, 0.11);
    },
    error: function () {
      tone(150, 0.22, 'sawtooth', 0.035, 0, 95);
      tone(95, 0.2, 'square', 0.02, 0.02);
    },
    win: function () {
      tone(523, 0.14, 'triangle', 0.04, 0);
      tone(659, 0.14, 'triangle', 0.04, 0.11);
      tone(784, 0.16, 'triangle', 0.04, 0.22);
      tone(1046, 0.3, 'sine', 0.035, 0.34);
    }
  };
})();
