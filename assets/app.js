'use strict';
var STORE = 'ofs-v1';
var S = {
  lang: 'en', page: 'home', organ: 'ear', finding: 'normal', side: 'right',
  age: 'adult', traction: 'none', speculum: 4, light: 62, zoom: 1.15,
  panX: 600, panY: 340, approach: 16, dioptre: 3, dilated: false, hand: 'right',
  labels: false, compare: false, pneumatic: 0, filter: 'all', depth: 55, battery: false,
  blinkUntil: 0, caseId: null, casePick: -1, caseLocked: false, caseReady: false,
  quizIds: [], quizAt: 0, quizLocked: false, quizPick: -1,
  drill: null, focusId: null, lm: null, pneuNote: '',
  cupTarget: 0.4, cupValue: 0.4, cupMsg: '', cupN: 0, cupHit: 0,
  gradeAt: 0, gradeLocked: false, gradePick: -1
};
var sceneCvs = document.createElement('canvas');
var sceneKey = '';
var drag = null;
var meterKey = '';
var rafPending = false;

function t(key) {
  var pack = I18N[S.lang] || I18N.en;
  if (pack[key] != null && pack[key] !== '') return pack[key];
  return I18N.en[key] != null ? I18N.en[key] : key;
}
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function loadStore() {
  try { return JSON.parse(localStorage.getItem(STORE)) || {}; }
  catch (e) { return {}; }
}
function writeStore(mut) {
  var cur = loadStore();
  mut(cur);
  try { localStorage.setItem(STORE, JSON.stringify(cur)); } catch (e) {}
  return cur;
}
function remember(id) {
  writeStore(function (st) { st.seen = st.seen || {}; st.seen[id] = true; });
}
function techTitle(key) {
  var row = CONTENT.techTitles[key] || { en: key, ar: key };
  return S.lang === 'ar' ? row.ar : row.en;
}
function lmMeta(id) {
  var all = CONTENT.anatomy.ear.concat(CONTENT.anatomy.eye);
  for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
  return null;
}
function mobility(id) {
  if (id === 'wax' || id === 'oe' || id === 'fb') return 'unseen';
  if (id === 'tympanosclerosis') return 'reduced';
  if (id === 'grommet') return 'vented';
  if (id === 'perf') return 'perf';
  if (id === 'aom' || id === 'ome' || id === 'cholesteatoma') return 'immobile';
  return 'mobile';
}
function viewSpan() {
  if (S.organ === 'ear') {
    var mul = S.depth < 35 ? 1.28 : (S.depth > 78 ? 0.76 : 1);
    return 760 / S.zoom * (S.speculum / 4) * mul;
  }
  return 680 / S.zoom;
}
function visibleCenter() {
  clampPan();
  var x = S.panX;
  var y = S.panY;
  if (S.organ === 'ear') {
    if (S.depth < 32) y -= 210;
    else if (S.depth > 80) y -= 150;
  }
  var n = S.organ === 'ear' ? Draw.EAR : Draw.EYE;
  var m = viewSpan() / 2;
  if (m * 2 >= n - 2) return { x: n / 2, y: n / 2 };
  return { x: Math.max(m, Math.min(n - m, x)), y: Math.max(m, Math.min(n - m, y)) };
}
function caseById(id) {
  for (var i = 0; i < CONTENT.cases.length; i++) if (CONTENT.cases[i].id === id) return CONTENT.cases[i];
  return null;
}
function viewOk(c) {
  if (!c) return false;
  if (c.ready === 'always') return !S.battery && !(performance.now() < S.blinkUntil);
  if (S.battery || performance.now() < S.blinkUntil) return false;
  var vis = visibleCenter();
  var span = viewSpan();
  if (c.ready === 'ear') {
    if (S.organ !== 'ear' || Draw.openAmount(S) < 1) return false;
    if (S.depth < 38 || S.depth > 76 || S.light < 22 || S.light > 88) return false;
    var u = Draw.targetPoint(S, 'umbo');
    return !!(u && Math.hypot(vis.x - u.x, vis.y - u.y) < span * 0.42);
  }
  if (S.approach < 70 || Math.abs(S.dioptre) > 1.5) return false;
  var p = Draw.targetPoint(S, c.aim || 'disc');
  return !!(p && Math.hypot(vis.x - p.x, vis.y - p.y) < span * 0.42);
}
function clampPan() {
  var n = S.organ === 'ear' ? Draw.EAR : Draw.EYE;
  var m = viewSpan() / 2;
  if (m * 2 >= n - 2) { S.panX = n / 2; S.panY = n / 2; return; }
  S.panX = Math.max(m, Math.min(n - m, S.panX));
  S.panY = Math.max(m, Math.min(n - m, S.panY));
}
function resetView() {
  S.pneuNote = '';
  S.pneumatic = 0;
  if (S.organ === 'ear') {
    S.panX = 600; S.panY = 340; S.zoom = 1.15; S.traction = 'none'; S.light = 62; S.depth = 55; S.battery = false; S.speculum = S.age === 'child' ? 3 : 4;
  } else {
    var g = Draw.eyeGeom(S.side);
    S.panX = (g.disc.x + g.macula.x) / 2;
    S.panY = g.disc.y - 190;
    S.approach = 16; S.dioptre = 3; S.zoom = 1.2; S.light = 58; S.dilated = false;
  }
}
function scene() {
  var key = [S.organ, S.finding, S.side, S.age, S.traction, (S.pneumatic || 0).toFixed(2)].join('|');
  if (key !== sceneKey) {
    sceneKey = key;
    var n = S.organ === 'ear' ? Draw.EAR : Draw.EYE;
    sceneCvs.width = n; sceneCvs.height = n;
    var ctx = sceneCvs.getContext('2d');
    if (S.organ === 'ear') Draw.paintEar(ctx, S); else Draw.paintEye(ctx, S);
  }
  return sceneCvs;
}
function baseFake(finding) {
  var f = findingById(finding);
  return {
    organ: f ? f.organ : 'ear', finding: finding, side: 'right', age: 'adult', traction: 'up',
    pneumatic: 0, approach: 100, dioptre: 0, light: 70, dilated: true, hand: 'right'
  };
}
function paintInto(canvas, finding) {
  var fake = baseFake(finding);
  var n = fake.organ === 'ear' ? Draw.EAR : Draw.EYE;
  var off = document.createElement('canvas');
  off.width = n; off.height = n;
  var ox = off.getContext('2d');
  if (fake.organ === 'ear') Draw.paintEar(ox, fake); else Draw.paintEye(ox, fake);
  canvas.width = 640; canvas.height = 640;
  var ctx = canvas.getContext('2d');
  var span = fake.organ === 'ear' ? 640 : 780;
  var cx, cy;
  if (fake.organ === 'ear') { var ec = Draw.earCenter(); cx = ec.x; cy = ec.y; }
  else {
    var g = Draw.eyeGeom('right');
    var mac = finding === 'dr-mac' || finding === 'amd' || finding === 'crao';
    cx = mac ? g.macula.x : g.disc.x; cy = mac ? g.macula.y : g.disc.y;
  }
  ctx.save();
  ctx.beginPath();
  ctx.arc(320, 320, 312, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(off, cx - span / 2, cy - span / 2, span, span, 0, 0, 640, 640);
  ctx.restore();
}

function coachParts() {
  var main = 'coachDrag';
  var extra = [];
  var vis = visibleCenter();
  var span = viewSpan();
  if (performance.now() < S.blinkUntil) main = 'blinked';
  else if (S.pneuNote) main = S.pneuNote;
  else if (S.battery) main = 'batteryLow';
  else if (S.organ === 'ear') {
    if (S.depth < 32) main = 'tooShallow';
    else if (S.depth > 80) main = 'tooDeep';
    else if (S.finding === 'wax') main = 'coachWax';
    else if (S.finding === 'oe') main = 'coachOE';
    else {
      var open = Draw.openAmount(S);
      if (open < 0.2) main = S.age === 'child' ? 'coachPinnaChild' : 'coachPinnaAdult';
      else if (open < 0.95) main = 'coachPinnaWrong';
      else {
        var c = Draw.earCenter();
        main = Math.hypot(vis.x - c.x, vis.y - c.y) < span * 0.38 ? 'coachTM' : 'coachCanal';
      }
    }
    if (S.age === 'child' && S.speculum >= 5) extra.push(t('coachSpecBig'));
  } else {
    if (S.approach < 28) main = 'coachReflex';
    else if (S.approach < 68) main = 'coachFar';
    else if (Math.abs(S.dioptre) > 1.5) main = 'coachFocus';
    else {
      var g = Draw.eyeGeom(S.side);
      if (Math.hypot(vis.x - g.disc.x, vis.y - g.disc.y) < span * 0.28) main = 'coachDisc';
      else if (Math.hypot(vis.x - g.macula.x, vis.y - g.macula.y) < span * 0.28) main = 'coachMacula';
      else main = 'coachVessels';
    }
    if (S.hand !== S.side) extra.push(t('coachHand'));
    if (!S.dilated && S.light > 82 && S.approach > 60) extra.push(t('pupilPin'));
  }
  if (!S.battery && S.light < 18) extra.push(t('coachLightLow'));
  if (S.light > 90) extra.push(t('coachLightHigh'));
  if (S.light > 72) {
    var center = S.organ === 'ear' ? Draw.earCenter() : Draw.eyeGeom(S.side).disc;
    if (Math.hypot(vis.x - center.x, vis.y - center.y) < span * 0.22) extra.push(t('glareNote'));
  }
  var cs = caseById(S.caseId);
  if (cs && viewOk(cs)) S.caseReady = true;
  return { main: main, extra: extra };
}
function updateCoach() {
  var el = document.getElementById('coach');
  if (!el) return;
  var c = coachParts();
  el.innerHTML = esc(t(c.main)) + (c.extra.length ? '<span class="extra">' + esc(c.extra.join(' ')) + '</span>' : '');
}
function updateLabels(vis) {
  var box = document.getElementById('lmList');
  if (!box) return;
  if (!S.labels) { box.innerHTML = ''; return; }
  if (!vis) vis = visibleCenter();
  var span = viewSpan();
  var pts = Draw.landmarks(S).filter(function (p) {
    return !p.hidden && Math.hypot(p.x - vis.x, p.y - vis.y) < span * 0.48;
  });
  if (!pts.length) { box.innerHTML = '<p class="muted clinical">' + esc(t('hiddenLm')) + '</p>'; return; }
  box.innerHTML = '<div class="k">' + esc(t('inView')) + '</div><div class="row">' + pts.map(function (p) {
    var meta = lmMeta(p.id);
    return '<button type="button" class="chip" data-act="lm" data-id="' + p.id + '">' + esc(meta ? meta.name : p.id) + '</button>';
  }).join('') + '</div>';
}
function drawReflex(ctx, cx, cy, r) {
  var g = Draw.eyeGeom(S.side);
  var aimed = Math.hypot(S.panX - g.disc.x, S.panY - g.disc.y) < 980;
  ctx.fillStyle = '#05060a';
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  if (!aimed) return;
  var rr = r * (0.16 + S.approach / 100 * 0.2);
  var grd = ctx.createRadialGradient(cx, cy, 2, cx, cy, rr);
  grd.addColorStop(0, '#ffd0c4');
  grd.addColorStop(0.55, '#d03928');
  grd.addColorStop(1, 'rgba(40,0,0,0)');
  ctx.fillStyle = grd;
  ctx.beginPath();
  ctx.arc(cx, cy, rr, 0, Math.PI * 2);
  ctx.fill();
}
function pupilFrac() {
  var p = 0.16 + (S.approach / 100) * (S.dilated ? 0.74 : 0.34);
  if (!S.dilated) p *= 1 - (S.light / 100) * 0.4;
  return Math.max(0.1, Math.min(0.92, p));
}
function updateMeter() {
  var el = document.getElementById('meter');
  if (!el) return;
  var rows = [];
  function push(name, v) {
    var n = Math.max(0, Math.min(100, Math.round(v)));
    rows.push({ n: t(name), v: n, c: n > 70 ? '' : (n > 40 ? 'y' : 'r') });
  }
  if (S.organ === 'ear') {
    push('meterOpen', Draw.openAmount(S) * 100);
    var depthScore = 100 - Math.min(100, Math.abs(S.depth - 55) * 2.2);
    push('meterDepth', depthScore);
    var vis = visibleCenter();
    var c = Draw.earCenter();
    var centred = Math.max(0, 100 - Math.hypot(vis.x - c.x, vis.y - c.y) / 4);
    push('meterCentre', S.finding === 'wax' || S.finding === 'oe' ? 40 : centred);
  } else {
    push('meterApproach', S.approach);
    push('meterFocus', Math.max(0, 100 - Math.abs(S.dioptre) * 18));
    push('meterHand', S.hand === S.side ? 100 : 15);
  }
  var lightScore = S.battery ? 20 : Math.max(0, 100 - Math.abs(S.light - 60) * 1.6);
  push('meterLight', lightScore);
  var key = rows.map(function (r) { return r.v; }).join(',');
  if (key === meterKey) return;
  meterKey = key;
  el.innerHTML = rows.map(function (r) {
    return '<div class="mrow"><span>' + esc(r.n) + '</span><i><b class="' + r.c + '" style="width:' + r.v + '%"></b></i><em>' + r.v + '</em></div>';
  }).join('');
}
function drawView() {
  var cvs = document.getElementById('scope');
  if (!cvs) return;
  var vis = visibleCenter();
  var ctx = cvs.getContext('2d');
  var w = cvs.width, h = cvs.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#000814';
  ctx.fillRect(0, 0, w, h);
  var cx = w / 2, cy = h / 2, rad = Math.min(w, h) * 0.46;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, rad, 0, Math.PI * 2);
  ctx.clip();
  var blinking = performance.now() < S.blinkUntil;
  if (blinking) {
    ctx.fillStyle = '#2a1814';
    ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
    ctx.fillStyle = '#140c0a';
    ctx.fillRect(cx - rad, cy - 6, rad * 2, 12);
  } else if (S.organ === 'eye' && S.approach < 26) drawReflex(ctx, cx, cy, rad);
  else {
    var src = scene();
    var span = viewSpan();
    var blur = 0;
    if (S.organ === 'eye') {
      blur = Math.min(14, Math.abs(S.dioptre) * 0.9);
      if (S.approach < 72) blur += (72 - S.approach) * 0.05;
    }
    var bright = 0.28 + (S.light / 100) * 1.25;
    if (S.battery) bright *= 0.38;
    if (blur > 0.4) ctx.filter = 'blur(' + blur.toFixed(2) + 'px) brightness(' + bright.toFixed(2) + ')';
    else ctx.filter = 'brightness(' + bright.toFixed(2) + ')';
    ctx.drawImage(src, vis.x - span / 2, vis.y - span / 2, span, span, cx - rad, cy - rad, rad * 2, rad * 2);
    ctx.filter = 'none';
    if (S.organ === 'eye') {
      var pr = rad * pupilFrac();
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.arc(cx, cy, pr, 0, Math.PI * 2, true);
      ctx.fillStyle = '#140e0c';
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = 'rgba(120,80,40,0.9)';
      ctx.lineWidth = Math.max(4, w * 0.01);
      ctx.beginPath();
      ctx.arc(cx, cy, pr, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  var vg = ctx.createRadialGradient(cx, cy, rad * 0.5, cx, cy, rad);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, S.light < 25 ? 'rgba(0,0,0,0.75)' : 'rgba(0,0,0,0.42)');
  ctx.fillStyle = vg;
  ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
  if (!blinking && S.light > 35) {
    var anchor = S.organ === 'ear' ? Draw.earCenter() : Draw.eyeGeom(S.side).disc;
    var spanG = viewSpan();
    var gx = cx - (vis.x - anchor.x) / spanG * rad * 1.1;
    var gy = cy - (vis.y - anchor.y) / spanG * rad * 1.1;
    var gr = rad * (0.07 + S.light / 900);
    var gg = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
    var ga = Math.min(0.72, 0.15 + S.light / 180);
    gg.addColorStop(0, 'rgba(255,255,255,' + ga + ')');
    gg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.fill();
  }
  if (S.light > 90) { ctx.fillStyle = 'rgba(255,255,255,0.26)'; ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2); }
  ctx.restore();
  ctx.beginPath();
  ctx.arc(cx, cy, rad, 0, Math.PI * 2);
  ctx.lineWidth = Math.max(10, w * 0.02);
  ctx.strokeStyle = '#b7c3cc';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, rad * 0.96, 0, Math.PI * 2);
  ctx.lineWidth = Math.max(4, w * 0.008);
  ctx.strokeStyle = '#12181e';
  ctx.stroke();
  drawMinimap(vis);
  updateCoach();
  updateLabels(vis);
  updateMeter();
  checkDrill();
  var flag = document.getElementById('caseFlag');
  if (flag) {
    var cs = caseById(S.caseId);
    flag.textContent = cs && (S.caseReady || viewOk(cs)) ? t('caseReady') : t('caseNotReady');
  }
}
function drawMinimap(vis) {
  var mini = document.getElementById('minimap');
  if (!mini) return;
  if (!vis) vis = visibleCenter();
  var src = scene();
  if (mini.width !== 160) { mini.width = 160; mini.height = 160; }
  var ctx = mini.getContext('2d');
  ctx.drawImage(src, 0, 0, 160, 160);
  var n = S.organ === 'ear' ? Draw.EAR : Draw.EYE;
  var span = viewSpan();
  var x = (vis.x - span / 2) / n * 160;
  var y = (vis.y - span / 2) / n * 160;
  var s = span / n * 160;
  ctx.strokeStyle = '#8CDCC8';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, s, s);
}
function sizeScope() {
  var cvs = document.getElementById('scope');
  if (!cvs) return;
  var w = cvs.clientWidth || 320;
  var dpr = Math.min(window.innerWidth < 700 ? 1.25 : 1.75, window.devicePixelRatio || 1);
  cvs.width = Math.round(w * dpr);
  cvs.height = Math.round(w * dpr);
}
function bindScope() {
  var cvs = document.getElementById('scope');
  if (!cvs) return;
  cvs.onpointerdown = function (e) {
    try { cvs.setPointerCapture(e.pointerId); } catch (err) {}
    drag = { x: e.clientX, y: e.clientY, px: S.panX, py: S.panY, lx: e.clientX, ly: e.clientY, t: e.timeStamp };
  };
  cvs.onpointermove = function (e) {
    if (!drag) return;
    var dt = Math.max(1, e.timeStamp - drag.t);
    var speed = Math.hypot(e.clientX - drag.lx, e.clientY - drag.ly) / dt;
    if (speed > 1.6) S.blinkUntil = performance.now() + 280;
    drag.lx = e.clientX; drag.ly = e.clientY; drag.t = e.timeStamp;
    var rect = cvs.getBoundingClientRect();
    var scale = viewSpan() / Math.max(1, rect.width);
    S.panX = drag.px - (e.clientX - drag.x) * scale;
    S.panY = drag.py - (e.clientY - drag.y) * scale;
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(function () {
      rafPending = false;
      drawView();
    });
  };
  cvs.onpointerup = cvs.onpointercancel = function () { drag = null; };
  cvs.addEventListener('wheel', function (e) {
    e.preventDefault();
    S.zoom = Math.max(0.8, Math.min(2.6, S.zoom + (e.deltaY > 0 ? -0.08 : 0.08)));
    syncOutputs();
    drawView();
  }, { passive: false });
}
function syncOutputs() {
  var map = { light: S.light, zoom: S.zoom.toFixed(2), approach: Math.round(S.approach), dioptre: S.dioptre, depth: S.depth };
  Object.keys(map).forEach(function (id) {
    var input = document.getElementById(id);
    var out = document.getElementById(id + 'Out');
    if (input && document.activeElement !== input) input.value = S[id];
    if (out) out.textContent = id === 'dioptre' ? (S.dioptre > 0 ? '+' : '') + S.dioptre : map[id];
  });
}
function checkDrill() {
  var banner = document.getElementById('drillStatus');
  if (!S.drill || !banner) return;
  if (!S.drill.t0 || S.drill.done) {
    if (S.drill.done) banner.textContent = t('drillOk') + ' · ' + (S.drill.ms / 1000).toFixed(1) + 's';
    return;
  }
  var span = viewSpan();
  var ok = false;
  if (S.drill.which === 'ear') {
    var umbo = Draw.targetPoint(S, 'umbo');
    var vis = visibleCenter();
    ok = Draw.openAmount(S) >= 1 && S.depth >= 38 && S.depth <= 76 && umbo && Math.hypot(vis.x - umbo.x, vis.y - umbo.y) < span * 0.22;
  } else {
    var disc = Draw.targetPoint(S, 'disc');
    var visE = visibleCenter();
    ok = S.approach >= 72 && Math.abs(S.dioptre) <= 1 && disc && Math.hypot(visE.x - disc.x, visE.y - disc.y) < span * 0.24;
  }
  var now = performance.now();
  if (ok) {
    if (!S.drill.heldSince) S.drill.heldSince = now;
    if (now - S.drill.heldSince > 700) {
      S.drill.done = true;
      S.drill.ms = now - S.drill.t0;
      var key = S.drill.which;
      var ms = S.drill.ms;
      writeStore(function (st) {
        st.drills = st.drills || {};
        if (!st.drills[key] || ms < st.drills[key]) st.drills[key] = ms;
      });
      banner.textContent = t('drillOk') + ' · ' + (ms / 1000).toFixed(1) + 's';
      return;
    }
    banner.textContent = t('drillHold');
  } else {
    S.drill.heldSince = 0;
    banner.textContent = t(S.drill.which === 'ear' ? 'drillTaskEar' : 'drillTaskEye');
  }
  var clock = document.getElementById('drillClock');
  if (clock) clock.textContent = ((now - S.drill.t0) / 1000).toFixed(1) + 's';
}

function icon(name) {
  var o = '<svg viewBox="0 0 64 64" aria-hidden="true">';
  var s = 'fill="none" stroke="#8CDCC8" stroke-width="2.4" stroke-linecap="round"';
  if (name === 'pinna') o += '<path ' + s + ' d="M40 8c8 8 10 20 6 30-3 8-8 12-8 18"/><path ' + s + ' d="M22 18l8-8M18 28l10-4"/>';
  else if (name === 'spec') o += '<rect ' + s + ' x="26" y="8" width="12" height="28" rx="4"/><path ' + s + ' d="M22 36h20l6 16H16z"/>';
  else if (name === 'hold') o += '<path ' + s + ' d="M18 40c8-14 22-14 28 0"/><path ' + s + ' d="M40 14v22"/>';
  else if (name === 'bulb') o += '<circle ' + s + ' cx="24" cy="40" r="10"/><path ' + s + ' d="M34 40h16M44 28c6 4 6 16 0 20"/>';
  else if (name === 'aim') o += '<circle ' + s + ' cx="32" cy="32" r="16"/><path ' + s + ' d="M32 8v10M32 46v10M8 32h10M46 32h10"/>';
  else if (name === 'warn') o += '<path ' + s + ' d="M32 10l20 36H12z"/><path ' + s + ' d="M32 26v10M32 42v2" stroke="#F4C977"/>';
  else if (name === 'dim') o += '<circle ' + s + ' cx="32" cy="32" r="8"/><path ' + s + ' d="M32 8v6M32 50v6M8 32h6M50 32h6"/>';
  else if (name === 'hand') o += '<circle ' + s + ' cx="26" cy="22" r="8"/><path ' + s + ' d="M40 18h12M40 28h14M18 36c6 10 20 12 28 4"/>';
  else if (name === 'reflex') o += '<circle ' + s + ' cx="32" cy="32" r="18"/><circle fill="#FF8E7E" cx="32" cy="32" r="5"/>';
  else if (name === 'close') o += '<path ' + s + ' d="M10 32h28"/><path ' + s + ' d="M30 22l10 10-10 10"/>';
  else if (name === 'focus') o += '<circle ' + s + ' cx="32" cy="32" r="14"/><path ' + s + ' d="M32 6v8M46 12l-5 7"/>';
  else if (name === 'vessel') o += '<path ' + s + ' d="M12 48c10-8 16-20 18-36M30 20c8 4 14 4 22 0" stroke="#FF8E7E"/>';
  else if (name === 'disc') o += '<circle ' + s + ' cx="40" cy="28" r="10"/><circle ' + s + ' cx="22" cy="40" r="6"/><path ' + s + ' d="M30 30c-4 4-6 8-6 12"/>';
  else o += '<circle ' + s + ' cx="32" cy="32" r="16"/>';
  return o + '</svg>';
}

function photoBlock(photos) {
  if (!photos || !photos.length) return '<p class="muted clinical">' + esc(t('noPhoto')) + '</p>';
  return photos.map(function (p) {
    return '<figure class="shot"><img loading="lazy" decoding="async" src="' + esc(p.src) + '" alt="' + esc(p.caption) + '"><figcaption class="clinical">' + esc(t('photo')) + '. ' + esc(p.caption) + '</figcaption></figure>';
  }).join('');
}
function findingCard(f, full) {
  var bits = '<h3>' + esc(f.title) + '<span>' + esc(f.ar || '') + '</span></h3>';
  bits += '<div class="row">' + (f.normal ? '<span class="oktag">' + esc(t('normal')) + '</span>' : '<span class="flag">' + esc(t('abnormal')) + '</span>');
  if (f.redFlag) bits += '<span class="flag">' + esc(t('redFlag')) + '</span>';
  bits += '</div>';
  if (!full) {
    bits += '<p class="clinical">' + esc(f.features[0]) + '</p>';
    bits += '<button type="button" class="ab ghost" data-act="open-finding" data-id="' + f.id + '">' + esc(t('read')) + '</button>';
    return '<article class="card find-card">' + bits + '</article>';
  }
  bits += '<div class="k">' + esc(t('keyFeatures')) + '</div><ul class="clean clinical">' + f.features.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
  bits += '<div class="k">' + esc(t('differentials')) + '</div><ul class="clean clinical">' + f.differentials.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
  bits += '<div class="k">' + esc(t('pearl')) + '</div><p class="clinical">' + esc(f.pearl) + '</p>';
  bits += photoBlock(f.photos);
  bits += '<div class="row"><button type="button" class="ab" data-act="scope-finding" data-id="' + f.id + '">' + esc(t('openInScope')) + '</button>';
  bits += '<button type="button" class="ab ghost" data-act="back-findings">' + esc(t('back')) + '</button></div>';
  return '<article class="card find-card clinical-wrap">' + bits + '</article>';
}

function pageHome() {
  var st = loadStore();
  var q = st.quiz || { correct: 0, attempts: 0 };
  var seen = st.seen ? Object.keys(st.seen).length : 0;
  var score = q.attempts ? (q.correct + ' / ' + q.attempts) : t('noScore');
  return '<section class="hero"><span class="badge">' + esc(t('disclaimer')) + '</span>' +
    '<h1>' + esc(t('splashH')) + '</h1><p class="lead">' + esc(t('homeLead')) + '</p>' +
    '<p class="muted">' + esc(t('homeFor')) + '</p>' +
    '<div class="pair"><button type="button" class="big" data-act="go-organ" data-id="ear"><b>' + esc(t('openEar')) + '</b><span>' + esc(t('ear')) + '</span></button>' +
    '<button type="button" class="big" data-act="go-organ" data-id="eye"><b>' + esc(t('openEye')) + '</b><span>' + esc(t('eye')) + '</span></button></div></section>' +
    '<section class="card"><h2>' + esc(t('yourProgress')) + '</h2><p>' + esc(t('quizScore')) + ': <b>' + esc(score) + '</b></p>' +
    '<p>' + esc(t('seen')) + ': <b>' + seen + ' / ' + CONTENT.findings.length + '</b></p>' +
    '<p class="muted">' + esc(t('splashNote')) + '</p>' +
    '<div class="row"><button type="button" class="ab ghost" data-act="nav" data-page="findings">' + esc(t('library')) + '</button>' +
    '<button type="button" class="ab ghost" data-act="nav" data-page="drills">' + esc(t('tabDrills')) + '</button>' +
    '<button type="button" class="ab ghost" data-act="nav" data-page="quiz">' + esc(t('tabQuiz')) + '</button>' +
    '<button type="button" class="ab ghost" data-act="nav" data-page="cases">' + esc(t('tabCases')) + '</button></div></section>' +
    '<section class="card"><h2>' + esc(t('about')) + '</h2><p class="clinical">Otoscopy and direct fundoscopy for family medicine residents. The moving view is an original illustration. Real photographs are labelled and credited. There is no login, no payment, and no certificate.</p></section>';
}

function chip(act, id, label, on, sub) {
  return '<button type="button" class="chip' + (on ? ' on' : '') + '" data-act="' + act + '" data-id="' + id + '">' + esc(label) + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</button>';
}
function pageScope() {
  remember(S.finding);
  var f = findingById(S.finding);
  var findings = CONTENT.findings.filter(function (x) { return x.organ === S.organ; });
  var drill = '';
  if (S.drill) {
    drill = '<div class="drill-banner"><div class="clock" id="drillClock">0.0s</div><p id="drillStatus">' + esc(t(S.drill.which === 'ear' ? 'drillTaskEar' : 'drillTaskEye')) + '</p>' +
      '<button type="button" class="ab ghost" data-act="drill-stop">' + esc(t('drillStop')) + '</button></div>';
  } else if (S.caseId && caseById(S.caseId)) {
    var cs0 = caseById(S.caseId);
    drill = '<div class="drill-banner"><b>' + esc(cs0.title) + '</b><p class="clinical">' + esc(cs0.who) + '</p><p id="caseFlag">' + esc(t('caseNotReady')) + '</p>' +
      '<button type="button" class="ab" data-act="nav" data-page="cases">' + esc(t('backToCase')) + '</button></div>';
  }
  var controls = '<div class="controls">' +
    '<div class="chips">' + findings.map(function (x) { return chip('finding', x.id, x.title, x.id === S.finding, x.ar); }).join('') + '</div>' +
    '<div class="row"><div class="seg">' +
    '<button type="button" data-act="organ" data-id="ear" class="' + (S.organ === 'ear' ? 'on' : '') + '">' + esc(t('ear')) + '</button>' +
    '<button type="button" data-act="organ" data-id="eye" class="' + (S.organ === 'eye' ? 'on' : '') + '">' + esc(t('eye')) + '</button></div>' +
    '<div class="seg"><button type="button" data-act="side" data-id="right" class="' + (S.side === 'right' ? 'on' : '') + '">' + esc(t('right')) + '</button>' +
    '<button type="button" data-act="side" data-id="left" class="' + (S.side === 'left' ? 'on' : '') + '">' + esc(t('left')) + '</button></div></div>';
  if (S.organ === 'ear') {
    controls += '<span class="lbl">' + esc(t('age')) + '</span><div class="seg">' +
      '<button type="button" data-act="age" data-id="adult" class="' + (S.age === 'adult' ? 'on' : '') + '">' + esc(t('adult')) + '</button>' +
      '<button type="button" data-act="age" data-id="child" class="' + (S.age === 'child' ? 'on' : '') + '">' + esc(t('child')) + '</button></div>';
    controls += '<span class="lbl">' + esc(t('pinna')) + '</span><div class="seg"><button type="button" data-act="traction" data-id="none" class="' + (S.traction === 'none' ? 'on' : '') + '">' + esc(t('pullNone')) + '</button>' +
      '<button type="button" data-act="traction" data-id="up" class="' + (S.traction === 'up' ? 'on' : '') + '">' + esc(t('pullUp')) + '</button>' +
      '<button type="button" data-act="traction" data-id="down" class="' + (S.traction === 'down' ? 'on' : '') + '">' + esc(t('pullDown')) + '</button></div>';
    controls += '<span class="lbl">' + esc(t('speculum')) + ' ' + S.speculum + ' mm</span><div class="seg">' +
      [2.5, 3, 4, 5].map(function (mm) {
        return '<button type="button" data-act="spec" data-id="' + mm + '" class="' + (S.speculum === mm ? 'on' : '') + '">' + mm + '</button>';
      }).join('') + '</div>';
    controls += '<label class="lbl" for="depth">' + esc(t('depth')) + ' <output id="depthOut">' + S.depth + '</output></label><input id="depth" type="range" min="0" max="100" value="' + S.depth + '">';
    controls += '<div class="row"><button type="button" class="ab" data-act="puff">' + esc(t('pneumatic')) + '</button></div>';
  } else {
    controls += '<label class="lbl" for="approach">' + esc(t('approach')) + ' <output id="approachOut">' + Math.round(S.approach) + '</output></label>' +
      '<input id="approach" type="range" min="0" max="100" step="1" value="' + S.approach + '">';
    controls += '<label class="lbl" for="dioptre">' + esc(t('dioptre')) + ' <output id="dioptreOut">' + (S.dioptre > 0 ? '+' : '') + S.dioptre + '</output></label>' +
      '<input id="dioptre" type="range" min="-12" max="12" step="1" value="' + S.dioptre + '">';
    controls += '<div class="row"><button type="button" class="chip' + (S.dilated ? ' on' : '') + '" data-act="dilate">' + esc(t('dilate')) + '</button>';
    controls += '<div class="seg"><button type="button" data-act="hand" data-id="right" class="' + (S.hand === 'right' ? 'on' : '') + '">' + esc(t('hand')) + ' ' + esc(t('right')) + '</button>' +
      '<button type="button" data-act="hand" data-id="left" class="' + (S.hand === 'left' ? 'on' : '') + '">' + esc(t('left')) + '</button></div></div>';
  }
  controls += '<label class="lbl" for="light">' + esc(t('light')) + ' <output id="lightOut">' + S.light + '</output></label><input id="light" type="range" min="0" max="100" value="' + S.light + '">';
  controls += '<label class="lbl" for="zoom">' + esc(t('zoom')) + ' <output id="zoomOut">' + S.zoom.toFixed(2) + '</output></label><input id="zoom" type="range" min="0.8" max="2.6" step="0.05" value="' + S.zoom + '">';
  controls += '<div class="row"><button type="button" class="chip' + (S.labels ? ' on' : '') + '" data-act="labels">' + esc(t('labels')) + '</button>' +
    '<button type="button" class="chip' + (S.compare ? ' on' : '') + '" data-act="compare">' + esc(t('compare')) + '</button>' +
    '<button type="button" class="ab ghost" data-act="show">' + esc(t('showMe')) + '</button>' +
    '<button type="button" class="chip' + (S.battery ? ' on' : '') + '" data-act="battery">' + esc(t('battery')) + '</button></div></div>';

  var side = '<aside class="side card"><span class="badge">' + esc(t('illustration')) + '</span> <span class="muted">' + esc(t('notPhoto')) + '</span>';
  if (f) {
    side += '<h2>' + esc(f.title) + '</h2><p class="muted">' + esc(f.ar || '') + '</p>';
    side += '<p class="clinical">' + esc(f.pearl) + '</p>';
    side += '<p class="muted">' + esc(t('clinicalEn')) + '</p>';
    side += photoBlock(f.photos);
  }
  side += '<div id="lmList"></div><div id="lmDetail" class="clinical"></div>';
  side += '<div class="minimap-wrap"><canvas id="minimap" width="160" height="160" aria-hidden="true"></canvas><span class="muted">' + esc(t('minimap')) + '</span></div></aside>';

  var cmp = '';
  if (S.compare) {
    var normalId = S.organ === 'ear' ? 'normal' : 'enormal';
    cmp = '<div class="compare"><figure><canvas id="compareA"></canvas><figcaption>' + esc(t('compareNormal')) + ' · ' + esc(t('illustration')) + '</figcaption></figure>' +
      '<figure><canvas id="compareB"></canvas><figcaption>' + esc(t('compareThis')) + ' · ' + esc(f ? f.title : '') + '</figcaption></figure></div>' +
      '<p class="muted">' + esc(t('bothOpen')) + '</p>';
  }
  return '<div class="scope-layout"><div class="scope-stage">' + drill +
    '<div class="scope-wrap"><canvas id="scope" aria-label="Scope view"></canvas></div>' +
    '<div class="stage-meta"><span class="badge">' + esc(t('illustration')) + '</span></div>' +
    '<div class="coach" id="coach"></div><div class="meter" id="meter"></div></div>' + controls + side + '</div>' + cmp;
}

function pageTechnique() {
  var organ = S.organ;
  var steps = CONTENT.technique[organ];
  var st = loadStore();
  var done = (st.tech || {});
  var html = '<div class="row"><div class="seg"><button type="button" data-act="organ" data-id="ear" class="' + (organ === 'ear' ? 'on' : '') + '">' + esc(t('ear')) + '</button>' +
    '<button type="button" data-act="organ" data-id="eye" class="' + (organ === 'eye' ? 'on' : '') + '">' + esc(t('eye')) + '</button></div></div>';
  html += '<div class="steps">';
  steps.forEach(function (step, i) {
    var on = !!done[step.title];
    html += '<article class="card step"><div>' + icon(step.icon) + '</div><div><div class="n">' + esc(t('step')) + ' ' + (i + 1) + '</div><h2>' + esc(techTitle(step.title)) + '</h2>' +
      '<p class="clinical">' + esc(step.body) + '</p><button type="button" class="ab ' + (on ? '' : 'ghost') + '" data-act="tech" data-id="' + step.title + '">' +
      esc(on ? t('marked') : t('done')) + '</button></div></article>';
  });
  return html + '</div><p class="muted">' + esc(t('clinicalEn')) + '</p>';
}

function pageAnatomy() {
  var organ = S.organ;
  var list = CONTENT.anatomy[organ];
  var html = '<div class="row"><div class="seg"><button type="button" data-act="organ" data-id="ear" class="' + (organ === 'ear' ? 'on' : '') + '">' + esc(t('ear')) + '</button>' +
    '<button type="button" data-act="organ" data-id="eye" class="' + (organ === 'eye' ? 'on' : '') + '">' + esc(t('eye')) + '</button></div></div>';
  html += '<p class="muted">' + esc(t('illustration')) + ' · ' + esc(t('notPhoto')) + '</p>';
  html += '<div class="anat"><canvas id="anat"></canvas><div class="pins" id="pins"></div></div>';
  html += '<div id="lmDetail" class="card clinical"></div><div class="find-grid">';
  list.forEach(function (item) {
    html += '<button type="button" class="card" data-act="lm" data-id="' + item.id + '" style="text-align:start"><b>' + esc(item.name) + '</b><br><span class="muted clinical">' + esc(item.text) + '</span></button>';
  });
  return html + '</div>';
}

function pageFindings() {
  if (S.focusId) {
    var f = findingById(S.focusId);
    remember(S.focusId);
    return f ? findingCard(f, true) : pageFindingsList();
  }
  return pageFindingsList();
}
function pageFindingsList() {
  var html = '<div class="row"><div class="seg">' +
    ['all', 'ear', 'eye', 'flags'].map(function (id) {
      var label = id === 'all' ? t('all') : id === 'flags' ? t('flags') : t(id);
      return '<button type="button" data-act="filter" data-id="' + id + '" class="' + (S.filter === id ? 'on' : '') + '">' + esc(label) + '</button>';
    }).join('') + '</div></div><div class="find-grid">';
  CONTENT.findings.filter(function (f) {
    if (S.filter === 'ear' || S.filter === 'eye') return f.organ === S.filter;
    if (S.filter === 'flags') return !!f.redFlag;
    return true;
  }).forEach(function (f) { html += findingCard(f, false); });
  return html + '</div>';
}

function quizById(id) {
  for (var i = 0; i < CONTENT.quiz.length; i++) if (CONTENT.quiz[i].id === id) return CONTENT.quiz[i];
  return null;
}
function pageQuiz() {
  var st = loadStore();
  var qz = st.quiz || { correct: 0, attempts: 0 };
  var head = '<div class="qhead"><span>' + esc(t('score')) + ' ' + (qz.correct || 0) + ' / ' + (qz.attempts || 0) + '</span>' +
    '<button type="button" class="ab ghost" data-act="quiz-reset">' + esc(t('reset')) + '</button></div>';
  if (!S.quizIds.length) {
    return head + '<section class="card"><h2>' + esc(t('tabQuiz')) + '</h2><p class="clinical">Seven core questions cover acute otitis media, effusion, perforation, wax, papilloedema, diabetic retinopathy, and hypertensive retinopathy. The full set adds more.</p>' +
      '<div class="row"><button type="button" class="ab" data-act="quiz-start" data-id="core">' + esc(t('coreSet')) + '</button>' +
      '<button type="button" class="ab ghost" data-act="quiz-start" data-id="all">' + esc(t('allSet')) + '</button></div></section>';
  }
  if (S.quizAt >= S.quizIds.length) {
    return head + '<section class="card"><h2>' + esc(t('sessionDone')) + '</h2><p>' + esc(t('score')) + ': ' + (qz.correct || 0) + ' / ' + (qz.attempts || 0) + '</p>' +
      '<button type="button" class="ab" data-act="quiz-clear">' + esc(t('again')) + '</button></section>';
  }
  var q = quizById(S.quizIds[S.quizAt]);
  var fig = q.photo
    ? '<figure class="shot"><img src="' + esc(q.photo) + '" alt=""><figcaption class="clinical">' + esc(t('photo')) + '</figcaption></figure>'
    : '<figure class="shot"><canvas id="quizCvs"></canvas><figcaption>' + esc(t('illustration')) + ' · ' + esc(t('notPhoto')) + '</figcaption></figure>';
  var opts = q.options.map(function (op, i) {
    var cls = 'opt';
    if (S.quizLocked) {
      if (i === q.answer) cls += ' right';
      else if (i === S.quizPick) cls += ' wrong';
    }
    return '<button type="button" class="' + cls + '" data-act="quiz-opt" data-i="' + i + '">' + esc(op) + '</button>';
  }).join('');
  var fb = '';
  if (S.quizLocked) {
    var good = S.quizPick === q.answer;
    fb = '<div class="fb' + (good ? '' : ' bad') + '"><b>' + esc(good ? t('correct') : t('incorrect')) + '</b><p class="clinical">' + esc(q.explain) + '</p></div>' +
      '<button type="button" class="ab" data-act="quiz-next">' + esc(t('next')) + '</button>';
  }
  return head + '<section class="card"><div class="muted">' + esc(t('question')) + ' ' + (S.quizAt + 1) + ' ' + esc(t('of')) + ' ' + S.quizIds.length + (q.must ? ' · ' + esc(t('coreSet')) : '') + '</div>' +
    fig + '<p class="stem clinical">' + esc(q.stem) + '</p><div class="opts clinical">' + opts + '</div>' + fb + '</section>';
}

function pageDrills() {
  var st = loadStore();
  var best = st.drills || {};
  function bestLine(key) { return best[key] ? ' · ' + t('drillBest') + ' ' + (best[key] / 1000).toFixed(1) + 's' : ''; }
  var cup = '<section class="card"><h2>' + esc(t('drillCup')) + '</h2><p>' + esc(t('cupPrompt')) + '</p>' +
    '<canvas id="cupCvs" width="360" height="360" style="width:min(100%,360px);height:auto;border-radius:12px;background:#000"></canvas>' +
    '<label class="lbl" for="cupRange">' + esc(t('drillCup')) + ' <output id="cupOut">' + S.cupValue.toFixed(2) + '</output></label>' +
    '<input id="cupRange" type="range" min="0.1" max="0.9" step="0.05" value="' + S.cupValue + '">' +
    '<div class="row"><button type="button" class="ab" data-act="cup-submit">' + esc(t('cupSubmit')) + '</button>' +
    '<button type="button" class="ab ghost" data-act="cup-next">' + esc(t('cupNext')) + '</button></div>' +
    (S.cupMsg ? '<p>' + esc(S.cupMsg) + '</p>' : '') +
    '<p class="muted">' + S.cupHit + ' / ' + S.cupN + '</p></section>';
  var g = CONTENT.grade[S.gradeAt % CONTENT.grade.length];
  var gopts = g.options.map(function (op, i) {
    var cls = 'opt';
    if (S.gradeLocked) { if (i === g.answer) cls += ' right'; else if (i === S.gradePick) cls += ' wrong'; }
    return '<button type="button" class="' + cls + '" data-act="grade-opt" data-i="' + i + '">' + esc(op) + '</button>';
  }).join('');
  var gfb = '';
  if (S.gradeLocked) gfb = '<div class="fb"><p class="clinical">' + esc(g.explain) + '</p></div><button type="button" class="ab" data-act="grade-next">' + esc(t('next')) + '</button>';
  var grade = '<section class="card"><h2>' + esc(t('drillDR')) + '</h2><figure class="shot"><img src="' + esc(g.photo) + '" alt=""><figcaption class="clinical">' + esc(g.caption) + '</figcaption></figure>' +
    '<p class="stem clinical">' + esc(g.stem) + '</p><div class="opts">' + gopts + '</div>' + gfb + '</section>';
  return '<section class="card"><h2>' + esc(t('tabDrills')) + '</h2><div class="row">' +
    '<button type="button" class="ab" data-act="drill-start" data-id="ear">' + esc(t('drillFindEar')) + esc(bestLine('ear')) + '</button>' +
    '<button type="button" class="ab" data-act="drill-start" data-id="eye">' + esc(t('drillFindEye')) + esc(bestLine('eye')) + '</button></div>' +
    '<p class="clinical">' + esc(t('drillTaskEar')) + ' ' + esc(t('drillTaskEye')) + '</p></section>' + cup + grade;
}

function pageCredits() {
  var rows = CONTENT.credits.map(function (c) {
    var link = c.url ? '<a href="' + esc(c.url) + '">' + esc(c.url.replace('https://', '')) + '</a>' : '';
    return '<tr><td>' + esc(c.what) + '<br><span class="muted">' + esc(c.file) + '</span></td><td>' + esc(c.author) + '</td><td>' + esc(c.licence) + '<br><span class="muted">' + esc(c.commercial) + '</span></td><td class="clinical">' + link + '<br>' + esc(c.note) + '</td></tr>';
  }).join('');
  return '<section class="card credits"><h2>' + esc(t('tabCredits')) + '</h2>' +
    '<p class="clinical">Every photograph below allows commercial reuse: CC BY with attribution, or public domain. CC BY-SA and non-commercial datasets were not included. Illustrations were drawn for this simulator. Fonts are SIL Open Font License.</p>' +
    '<table><thead><tr><th>What</th><th>Author</th><th>Licence</th><th>Source</th></tr></thead><tbody>' + rows + '</tbody></table>' +
    '<h3>Checked and not bundled</h3>' +
    '<p class="clinical">No permissively licensed interactive otoscopy or fundoscopy trainer was available to build on. OtoSim, OphthoSim, and Eyesi are proprietary. sim-eye, Open-Ophthalmoscope, and openDR are MIT, but they are a paper eye-net and hardware imagers, not a browser trainer. The POCUS simulator was a visual reference only.</p>' +
    '<p class="clinical">Not shipped because commercial redistribution is not clearly allowed: DRIVE, STARE, Messidor, Messidor-2, IDRiD, APTOS 2019, and ODIR. HRF’s own page states no open licence. A RFMiD mirror says CC BY 4.0, but that was not clear enough on the original release to ship the files. Kaggle eardrum sets had no usable licence. The figshare ear database returned 403, so it was not read. An IEEE DataPort otoscopy set needs a login and says it is for research and education. Wikimedia CC BY-SA pictures (a clear serous otitis, wax, tympanosclerosis, CRAO, drusen, glaucoma cupping) were left out so this pack does not carry a share-alike duty. A CC0 cholesteatoma still was too blurred to teach from and was not included.</p></section>';
}

function pageCases() {
  var focus = S.caseId ? caseById(S.caseId) : null;
  if (!focus) {
    return '<h1>' + esc(t('tabCases')) + '</h1><p class="clinical">Fictional primary-care presentations. Examine first. The decision stays shut until the view is good enough, except when the point is that you cannot see the drum. Guidelines are named. Local policy wins if it differs. No doses.</p><div class="find-grid">' +
      CONTENT.cases.map(function (c) {
        return '<article class="card case-card"><h2>' + esc(c.title) + '</h2><p class="clinical">' + esc(c.who) + '</p><button type="button" class="ab" data-act="open-case" data-id="' + c.id + '">' + esc(t('examine')) + '</button></article>';
      }).join('') + '</div>';
  }
  var ready = S.caseReady || focus.ready === 'always';
  var opts = focus.options.map(function (op, i) {
    var cls = 'opt';
    if (S.caseLocked) { if (i === focus.answer) cls += ' right'; else if (i === S.casePick) cls += ' wrong'; }
    return '<button type="button" class="' + cls + '" data-act="case-opt" data-i="' + i + '"' + (ready ? '' : ' disabled') + '>' + esc(op) + '</button>';
  }).join('');
  var fb = '';
  if (S.caseLocked) {
    var good = S.casePick === focus.answer;
    fb = '<div class="fb' + (good ? '' : ' bad') + '"><b>' + esc(good ? t('correct') : t('incorrect')) + '</b><p class="clinical">' + esc(focus.explain) + '</p><p class="muted"><b>' + esc(t('guideline')) + '.</b> ' + esc(focus.guideline) + '</p></div>';
  }
  return '<article class="card case-card"><button type="button" class="ab ghost" data-act="clear-case">' + esc(t('back')) + '</button><h2>' + esc(focus.title) + '</h2><p class="clinical">' + esc(focus.who) + '</p>' +
    '<p>' + esc(ready ? t('caseReady') : t('caseNotReady')) + '</p>' +
    '<div class="row"><button type="button" class="ab" data-act="open-case" data-id="' + focus.id + '">' + esc(t('examine')) + '</button></div>' +
    '<div class="k">' + esc(t('decide')) + '</div><div class="opts clinical">' + opts + '</div>' + fb + '</article>';
}
function openCase(id) {
  var c = caseById(id);
  if (!c) return;
  S.caseId = id;
  S.casePick = -1;
  S.caseLocked = false;
  S.caseReady = c.ready === 'always';
  S.organ = c.organ;
  S.finding = c.finding;
  S.drill = null;
  S.page = 'scope';
  S.pneumatic = 0;
  S.pneuNote = '';
  var setup = c.setup || {};
  Object.keys(setup).forEach(function (k) { S[k] = setup[k]; });
  if (c.organ === 'ear') {
    var ec = Draw.earCenter();
    S.panX = ec.x;
    S.panY = ec.y - 80;
  } else {
    var g = Draw.eyeGeom(S.side || 'right');
    S.panX = (g.disc.x + g.macula.x) / 2;
    S.panY = g.disc.y - 160;
  }
  remember(c.finding);
  render();
}
function applyChrome() {
  document.documentElement.lang = S.lang === 'ar' ? 'ar' : 'en';
  document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i]').forEach(function (el) {
    var key = el.getAttribute('data-i');
    if (I18N.en[key] != null) el.textContent = t(key);
  });
  document.querySelectorAll('.tab').forEach(function (el) {
    el.classList.toggle('on', el.getAttribute('data-page') === S.page);
  });
}
function render() {
  sceneKey = '';
  var root = document.getElementById('app');
  var html = '';
  if (S.page === 'home') html = pageHome();
  else if (S.page === 'scope') html = pageScope();
  else if (S.page === 'technique') html = pageTechnique();
  else if (S.page === 'anatomy') html = pageAnatomy();
  else if (S.page === 'findings') html = pageFindings();
  else if (S.page === 'quiz') html = pageQuiz();
  else if (S.page === 'cases') html = pageCases();
  else if (S.page === 'drills') html = pageDrills();
  else if (S.page === 'credits') html = pageCredits();
  root.innerHTML = html;
  applyChrome();
  if (S.page === 'scope') { sizeScope(); bindScope(); drawView(); if (S.compare) { paintInto(document.getElementById('compareA'), S.organ === 'ear' ? 'normal' : 'enormal'); paintInto(document.getElementById('compareB'), S.finding); } }
  if (S.page === 'anatomy') mountAnatomy();
  if (S.page === 'quiz') { var qc = document.getElementById('quizCvs'); if (qc && S.quizIds[S.quizAt]) paintInto(qc, quizById(S.quizIds[S.quizAt]).finding); }
  if (S.page === 'drills') { var cup = document.getElementById('cupCvs'); if (cup) Draw.paintDiscDrill(cup.getContext('2d'), 360, S.cupTarget); }
}
function mountAnatomy() {
  var cvs = document.getElementById('anat');
  if (!cvs) return;
  var finding = S.organ === 'ear' ? 'normal' : 'enormal';
  var fake = baseFake(finding);
  fake.organ = S.organ;
  var n = S.organ === 'ear' ? Draw.EAR : Draw.EYE;
  cvs.width = n; cvs.height = n;
  var ctx = cvs.getContext('2d');
  if (S.organ === 'ear') Draw.paintEar(ctx, fake); else Draw.paintEye(ctx, fake);
  var pins = document.getElementById('pins');
  var pts = Draw.landmarks(fake);
  pins.innerHTML = pts.map(function (p) {
    var meta = lmMeta(p.id);
    return '<button type="button" class="pin' + (S.lm === p.id ? ' on' : '') + '" style="left:' + (p.x / n * 100) + '%;top:' + (p.y / n * 100) + '%" data-act="lm" data-id="' + p.id + '">' + esc(meta ? meta.name.split(' ')[0] : p.id) + '</button>';
  }).join('');
  if (S.lm) showLm(S.lm);
}
function showLm(id) {
  var meta = lmMeta(id);
  var box = document.getElementById('lmDetail');
  if (box && meta) box.innerHTML = '<h3>' + esc(meta.name) + '</h3><p class="clinical">' + esc(meta.text) + '</p>';
}
function showFindingInScope(id) {
  var f = findingById(id);
  if (!f) return;
  S.organ = f.organ; S.finding = id; S.page = 'scope'; S.drill = null; S.focusId = null;
  if (f.organ === 'ear') {
    S.age = 'adult'; S.traction = 'up'; S.light = 66; S.zoom = 1.35; S.speculum = 4;
    var c = Draw.earCenter(); S.panX = c.x; S.panY = c.y;
  } else {
    S.approach = 100; S.dioptre = 0; S.side = 'right'; S.hand = 'right'; S.dilated = true; S.zoom = 1.3; S.light = 60;
    var g = Draw.eyeGeom('right');
    var mac = id === 'dr-mac' || id === 'amd' || id === 'crao';
    S.panX = mac ? g.macula.x : g.disc.x; S.panY = mac ? g.macula.y : g.disc.y;
  }
  remember(id);
  render();
}
function puff() {
  if (S.page !== 'scope' || S.organ !== 'ear') return;
  var mob = mobility(S.finding);
  var map = { mobile: 'pneuMobile', reduced: 'pneuReduced', immobile: 'pneuImmobile', perf: 'pneuPerf', vented: 'pneuVented', unseen: 'pneuUnseen' };
  S.pneuNote = map[mob] || 'pneuUnseen';
  updateCoach();
  setTimeout(function () { if (S.pneuNote === map[mob]) { S.pneuNote = ''; updateCoach(); } }, 2400);
  if (mob !== 'mobile' && mob !== 'reduced') return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var amp = mob === 'reduced' ? 0.35 : 1;
  var t0 = performance.now();
  function step(now) {
    var u = (now - t0) / 800;
    if (u >= 1) { S.pneumatic = 0; drawView(); return; }
    S.pneumatic = Math.sin(u * Math.PI * 2) * amp * (1 - u);
    drawView();
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
function showMe() {
  if (S.drill) S.drill = null;
  S.depth = 55; S.battery = false;
  if (S.organ === 'ear') {
    S.traction = S.age === 'child' ? 'down' : 'up';
    var c = Draw.earCenter(); S.panX = c.x; S.panY = c.y; S.zoom = 1.4; S.light = 66;
  } else {
    S.approach = 100; S.dioptre = 0; S.hand = S.side; S.dilated = true;
    var g = Draw.eyeGeom(S.side); S.panX = g.disc.x; S.panY = g.disc.y; S.zoom = 1.35;
  }
  render();
}
function startFind(which) {
  S.drill = { which: which, t0: performance.now(), done: false, heldSince: 0, ms: 0 };
  S.page = 'scope';
  if (which === 'ear') {
    S.organ = 'ear'; S.finding = 'normal'; S.age = 'adult'; S.traction = 'none'; S.depth = 55; S.battery = false;
    S.panX = 600; S.panY = 340; S.zoom = 1.2; S.speculum = 4; S.light = 66; S.side = 'right';
  } else {
    S.organ = 'eye'; S.finding = 'enormal'; S.side = 'right'; S.hand = 'right'; S.depth = 55; S.battery = false;
    S.approach = 18; S.dioptre = 3; S.dilated = false; S.zoom = 1.2; S.light = 60;
    var g = Draw.eyeGeom('right');
    S.panX = (g.disc.x + g.macula.x) / 2; S.panY = g.disc.y - 180;
  }
  render();
}
function pickCup() {
  var choices = [0.2, 0.3, 0.45, 0.55, 0.7, 0.85];
  S.cupTarget = choices[Math.floor(Math.random() * choices.length)];
  S.cupMsg = '';
}
function onAct(act, el) {
  var id = el.getAttribute('data-id');
  if (act === 'nav') { S.page = el.getAttribute('data-page'); if (S.page !== 'scope') S.drill = null; render(); return; }
  if (act === 'lang') {
    S.lang = S.lang === 'ar' ? 'en' : 'ar';
    writeStore(function (st) { st.lang = S.lang; });
    render();
    return;
  }
  if (act === 'help') { document.getElementById('help').hidden = false; return; }
  if (act === 'close') { document.getElementById('help').hidden = true; document.getElementById('splash').hidden = true; return; }
  if (act === 'splash-go') {
    writeStore(function (st) { st.splash = 1; });
    document.getElementById('splash').hidden = true;
    return;
  }
  if (act === 'go-organ') {
    S.organ = id; S.finding = id === 'ear' ? 'normal' : 'enormal'; S.page = 'scope'; S.drill = null; resetView(); render(); return;
  }
  if (act === 'organ') {
    S.organ = id; S.finding = id === 'ear' ? 'normal' : 'enormal';
    if (S.page === 'scope') resetView();
    render(); return;
  }
  if (act === 'finding') { S.finding = id; S.pneuNote = ''; remember(id); render(); return; }
  if (act === 'side') { S.side = id; render(); return; }
  if (act === 'age') { S.age = id; if (id === 'child' && S.speculum > 4) S.speculum = 3; render(); return; }
  if (act === 'traction') { S.traction = id; render(); return; }
  if (act === 'spec') { S.speculum = parseFloat(id); render(); return; }
  if (act === 'labels') { S.labels = !S.labels; render(); return; }
  if (act === 'compare') { S.compare = !S.compare; render(); return; }
  if (act === 'dilate') { S.dilated = !S.dilated; render(); return; }
  if (act === 'hand') { S.hand = id; render(); return; }
  if (act === 'show') { showMe(); return; }
  if (act === 'puff') { puff(); return; }
  if (act === 'filter') { S.filter = id; S.focusId = null; render(); return; }
  if (act === 'open-finding') { S.focusId = id; S.page = 'findings'; render(); return; }
  if (act === 'back-findings') { S.focusId = null; render(); return; }
  if (act === 'scope-finding') { showFindingInScope(id); return; }
  if (act === 'tech') {
    writeStore(function (st) { st.tech = st.tech || {}; st.tech[id] = !st.tech[id]; });
    render(); return;
  }
  if (act === 'lm') { S.lm = id; showLm(id); if (S.page === 'anatomy') mountAnatomy(); return; }
  if (act === 'quiz-start') {
    var pool = CONTENT.quiz.filter(function (q) { return id === 'all' ? true : q.must; });
    S.quizIds = pool.map(function (q) { return q.id; });
    for (var i = S.quizIds.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tmp = S.quizIds[i]; S.quizIds[i] = S.quizIds[j]; S.quizIds[j] = tmp; }
    S.quizAt = 0; S.quizLocked = false; S.quizPick = -1; render(); return;
  }
  if (act === 'quiz-opt') {
    if (S.quizLocked) return;
    var q = quizById(S.quizIds[S.quizAt]);
    S.quizPick = parseInt(el.getAttribute('data-i'), 10);
    S.quizLocked = true;
    var ok = S.quizPick === q.answer;
    writeStore(function (st) {
      st.quiz = st.quiz || { correct: 0, attempts: 0, byId: {} };
      if (!st.quiz.byId[q.id]) { st.quiz.attempts++; if (ok) st.quiz.correct++; }
      st.quiz.byId[q.id] = { ok: ok };
    });
    render(); return;
  }
  if (act === 'quiz-next') { S.quizAt++; S.quizLocked = false; S.quizPick = -1; render(); return; }
  if (act === 'quiz-clear') { S.quizIds = []; S.quizAt = 0; render(); return; }
  if (act === 'quiz-reset') { writeStore(function (st) { st.quiz = { correct: 0, attempts: 0, byId: {} }; }); render(); return; }
  if (act === 'drill-start') { startFind(id); return; }
  if (act === 'drill-stop') { S.drill = null; S.page = 'drills'; render(); return; }
  if (act === 'cup-submit') {
    var diff = Math.abs(S.cupValue - S.cupTarget);
    S.cupN++;
    if (diff <= 0.1) S.cupHit++;
    S.cupMsg = (diff <= 0.1 ? t('cupClose') : t('cupFar')) + ' · ' + S.cupTarget.toFixed(2);
    render(); return;
  }
  if (act === 'cup-next') { pickCup(); render(); return; }
  if (act === 'grade-opt') {
    if (S.gradeLocked) return;
    S.gradePick = parseInt(el.getAttribute('data-i'), 10);
    S.gradeLocked = true;
    render(); return;
  }
  if (act === 'grade-next') {
    S.gradeAt = (S.gradeAt + 1) % CONTENT.grade.length;
    S.gradeLocked = false; S.gradePick = -1; render(); return;
  }
  if (act === 'open-case') { openCase(id); return; }
  if (act === 'clear-case') { S.caseId = null; S.page = 'cases'; render(); return; }
  if (act === 'battery') { S.battery = !S.battery; render(); return; }
  if (act === 'case-opt') {
    var cc = caseById(S.caseId);
    if (!cc || S.caseLocked) return;
    if (!(S.caseReady || cc.ready === 'always')) return;
    S.casePick = parseInt(el.getAttribute('data-i'), 10);
    S.caseLocked = true;
    render();
  }
}

function boot() {
  var qs = new URLSearchParams(location.search);
  var st = loadStore();
  if (st.lang === 'ar' || st.lang === 'en') S.lang = st.lang;
  if (qs.get('lang') === 'ar' || qs.get('lang') === 'en') S.lang = qs.get('lang');
  if (qs.get('page')) S.page = qs.get('page');
  if (qs.get('organ') === 'eye' || qs.get('organ') === 'ear') {
    S.organ = qs.get('organ');
    S.finding = S.organ === 'ear' ? 'normal' : 'enormal';
    resetView();
  }
  if (qs.get('finding') && findingById(qs.get('finding'))) S.finding = qs.get('finding');
  if (qs.get('case') && caseById(qs.get('case'))) {
    openCase(qs.get('case'));
  }
  if (qs.get('show') === '1' && S.page === 'scope') {
    if (S.organ === 'ear') { S.traction = 'up'; S.age = 'adult'; var c = Draw.earCenter(); S.panX = c.x; S.panY = c.y; S.zoom = 1.35; }
    else { S.approach = 100; S.dioptre = 0; S.dilated = true; var g = Draw.eyeGeom(S.side); S.panX = g.disc.x; S.panY = g.disc.y; }
  }
  pickCup();
  render();
  var skipSplash = qs.get('nosplash') === '1' || qs.get('selftest') === '1' || st.splash;
  document.getElementById('splash').hidden = !!skipSplash;
  document.body.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    onAct(el.getAttribute('data-act'), el);
  });
  document.body.addEventListener('input', function (e) {
    var el = e.target;
    if (el.id === 'light') S.light = +el.value;
    else if (el.id === 'zoom') S.zoom = +el.value;
    else if (el.id === 'approach') S.approach = +el.value;
    else if (el.id === 'dioptre') S.dioptre = +el.value;
    else if (el.id === 'depth') S.depth = +el.value;
    else if (el.id === 'cupRange') { S.cupValue = +el.value; var o = document.getElementById('cupOut'); if (o) o.textContent = S.cupValue.toFixed(2); return; }
    else return;
    var out = document.getElementById(el.id + 'Out');
    if (out) out.textContent = el.id === 'dioptre' ? ((S.dioptre > 0 ? '+' : '') + S.dioptre) : (el.id === 'zoom' ? S.zoom.toFixed(2) : el.value);
    if (S.page === 'scope') drawView();
  });
  window.addEventListener('keydown', function (e) {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (e.key === '?') { document.getElementById('help').hidden = false; return; }
    if (S.page !== 'scope') return;
    var step = viewSpan() * 0.08;
    if (e.shiftKey && e.key === 'ArrowUp') S.light = Math.min(100, S.light + 6);
    else if (e.shiftKey && e.key === 'ArrowDown') S.light = Math.max(0, S.light - 6);
    else if (e.key === 'ArrowLeft') S.panX -= step;
    else if (e.key === 'ArrowRight') S.panX += step;
    else if (e.key === 'ArrowUp') S.panY -= step;
    else if (e.key === 'ArrowDown') S.panY += step;
    else if (e.key === '+' || e.key === '=') S.zoom = Math.min(2.6, S.zoom + 0.1);
    else if (e.key === '-' || e.key === '_') S.zoom = Math.max(0.8, S.zoom - 0.1);
    else if (e.key === '[') S.dioptre = Math.max(-12, S.dioptre - 1);
    else if (e.key === ']') S.dioptre = Math.min(12, S.dioptre + 1);
    else if (e.key === 'l' || e.key === 'L') S.labels = !S.labels;
    else if (e.key === 'b' || e.key === 'B') { puff(); return; }
    else return;
    e.preventDefault();
    syncOutputs();
    drawView();
  });
  window.addEventListener('resize', function () { if (S.page === 'scope') { sizeScope(); drawView(); } });
  setInterval(function () { if (S.page === 'scope' && S.drill && S.drill.t0 && !S.drill.done) checkDrill(); }, 200);
  window.OFS = { S: S, t: t, panBy: function (dx, dy) { S.panX += dx; S.panY += dy; drawView(); }, setLang: function (l) { S.lang = l; render(); }, render: render };
  if (qs.get('selftest') === '1') runSelfTest();
}

function runSelfTest() {
  var report = { errors: [], checks: [] };
  function add(name, ok, detail) { report.checks.push({ name: name, ok: !!ok, detail: detail || '' }); }
  try {
    var enKeys = Object.keys(I18N.en);
    var missing = enKeys.filter(function (k) { return I18N.ar[k] == null; });
    add('i18n-keys', missing.length === 0, missing.join(','));
    var must = ['q-aom', 'q-ome', 'q-perf', 'q-wax', 'q-pap', 'q-dr', 'q-htn'];
    add('quiz-must', must.every(function (id) { return !!quizById(id); }));
    ['home', 'scope', 'technique', 'anatomy', 'findings', 'quiz', 'drills', 'cases', 'credits'].forEach(function (p) {
      S.page = p; S.organ = 'ear';
      try { render(); add('render-' + p, true); }
      catch (err) { add('render-' + p, false, String(err)); }
    });
    S.page = 'scope'; S.organ = 'ear'; S.finding = 'normal'; resetView(); render();
    var before = S.panX;
    var cvs0 = document.getElementById('scope');
    var rect = cvs0.getBoundingClientRect();
    cvs0.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: rect.left + 40, clientY: rect.top + 40, pointerId: 1, buttons: 1 }));
    cvs0.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: rect.left + 120, clientY: rect.top + 90, pointerId: 1, buttons: 1 }));
    cvs0.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, clientX: rect.left + 120, clientY: rect.top + 90, pointerId: 1 }));
    add('pointer-drag', Math.abs(S.panX - before) > 2, 'rectw ' + Math.round(rect.width) + ' pan ' + before + ' to ' + S.panX);
    var mid = S.panX;
    window.OFS.panBy(40, 30);
    add('drag-pan', Math.abs(S.panX - mid) > 5, 'pan ' + mid + ' to ' + S.panX);
    var cvs = document.getElementById('scope');
    var pix = cvs.getContext('2d').getImageData(cvs.width / 2, cvs.height / 2, 1, 1).data;
    add('canvas-pixel', pix[3] > 0, 'alpha ' + pix[3]);
    S.lang = 'ar'; render();
    add('rtl', document.documentElement.dir === 'rtl');
    add('arabic-brand', document.querySelector('.brand b').textContent.indexOf('قاع') !== -1, document.querySelector('.brand b').textContent);
    S.lang = 'en'; render();
    var srcs = [];
    CONTENT.findings.forEach(function (f) { (f.photos || []).forEach(function (p) { srcs.push(p.src); }); });
    CONTENT.quiz.forEach(function (q) { if (q.photo) srcs.push(q.photo); });
    CONTENT.grade.forEach(function (g) { srcs.push(g.photo); });
    srcs = srcs.filter(function (s, i) { return srcs.indexOf(s) === i; });
    var left = srcs.length;
    function finish() {
      report.errors = (window.__errors || []).slice();
      add('console', report.errors.length === 0, report.errors.join(' | '));
      var pre = document.getElementById('selftest');
      pre.hidden = false;
      pre.textContent = JSON.stringify(report, null, 2);
    }
    if (!left) finish();
    srcs.forEach(function (src) {
      var img = new Image();
      img.onload = function () { add('img-' + src, img.naturalWidth > 0, String(img.naturalWidth)); if (--left === 0) finish(); };
      img.onerror = function () { add('img-' + src, false, 'error'); if (--left === 0) finish(); };
      img.src = src;
    });
  } catch (err) {
    report.errors.push(String(err));
    document.getElementById('selftest').hidden = false;
    document.getElementById('selftest').textContent = JSON.stringify(report, null, 2);
  }
}

boot();
