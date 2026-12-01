'use strict';
/* Original illustrations for the scope. Not photographs. */
var Draw = (function () {
  var EAR = 1200;
  var EYE = 1500;

  function openAmount(S) {
    if (!S || S.traction === 'none') return 0;
    var ok = (S.age === 'adult' && S.traction === 'up') || (S.age === 'child' && S.traction === 'down');
    return ok ? 1 : 0.35;
  }

  function wall(S) {
    var open = openAmount(S);
    if (S.age === 'child') return { from: 'bottom', edge: 400 + open * 580 };
    return { from: 'top', edge: 920 - open * 560 };
  }

  function earCenter() { return { x: 600, y: 660, r: 270 }; }

  function eyeGeom(side) {
    var right = side !== 'left';
    return {
      side: right ? 'right' : 'left',
      disc: right ? { x: 1040, y: 760 } : { x: 460, y: 760 },
      macula: right ? { x: 560, y: 810 } : { x: 940, y: 810 }
    };
  }

  function L(geo, lx, ly) {
    if (geo.side === 'right') return { x: geo.disc.x - lx, y: geo.disc.y + ly };
    return { x: geo.disc.x + lx, y: geo.disc.y + ly };
  }

  function pointHidden(S, x, y) {
    if (S.organ === 'eye') return S.approach < 30 || Math.abs(S.dioptre) > 4;
    if (S.finding === 'wax' || S.finding === 'oe') return true;
    var w = wall(S);
    if (w.from === 'top') return y < w.edge;
    return y > w.edge;
  }

  function rnd(seed) {
    var s = seed >>> 0;
    return function () {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function skin(ctx, x0, y0, x1, y1, light) {
    var g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, light || '#e0aa90');
    g.addColorStop(0.5, '#c4846c');
    g.addColorStop(1, '#8d5344');
    return g;
  }

  function paintEar(ctx, S) {
    var W = EAR;
    var rand = rnd(11);
    ctx.clearRect(0, 0, W, W);
    var bg = ctx.createRadialGradient(600, 700, 40, 600, 660, 760);
    bg.addColorStop(0, '#efc2aa');
    bg.addColorStop(0.55, '#c17a62');
    bg.addColorStop(1, '#4a2824');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, W);
    var i;
    for (i = 0; i < 500; i++) {
      ctx.fillStyle = rand() > 0.55 ? 'rgba(80,30,24,0.22)' : 'rgba(255,226,206,0.16)';
      ctx.fillRect(rand() * W, rand() * W, 2 + rand() * 2, 2);
    }
    ctx.strokeStyle = 'rgba(50,24,16,0.4)';
    ctx.lineWidth = 1.3;
    for (i = 0; i < 26; i++) {
      var a = rand() * Math.PI * 2;
      var rad = 460 + rand() * 120;
      var x = 600 + Math.cos(a) * rad;
      var y = 660 + Math.sin(a) * rad;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + (rand() - 0.5) * 24, y + (rand() - 0.5) * 24, x + Math.cos(a) * 46, y + Math.sin(a) * 46);
      ctx.stroke();
    }

    var c = earCenter();
    var flip = S.side === 'left' ? -1 : 1;
    var puff = (S.pneumatic || 0) * 26;

    if (S.finding === 'wax') {
      drawWax(ctx, c.x, c.y + 10);
    } else if (S.finding === 'oe') {
      drawOE(ctx, c);
    } else {
      drawTM(ctx, c, flip, S.finding, puff);
      if (S.finding === 'fb') drawBead(ctx, c.x - flip * 90, c.y - 160);
      drawWall(ctx, S);
    }

    var vg = ctx.createRadialGradient(600, 660, 280, 600, 660, 720);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(0,0,0,0.5)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, W);
  }

  function drawWall(ctx, S) {
    var w = wall(S);
    ctx.save();
    ctx.fillStyle = skin(ctx, 0, 0, 0, 400, '#e7b49a');
    if (w.from === 'top') {
      ctx.fillRect(0, 0, EAR, w.edge);
      ctx.beginPath();
      ctx.ellipse(600, w.edge, 380, 34, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(40,16,12,0.28)';
      ctx.beginPath();
      ctx.ellipse(600, w.edge + 18, 300, 16, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(0, w.edge, EAR, EAR - w.edge);
      ctx.beginPath();
      ctx.ellipse(600, w.edge, 380, 34, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(40,16,12,0.28)';
      ctx.beginPath();
      ctx.ellipse(600, w.edge - 16, 300, 16, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawWax(ctx, x, y) {
    var g = ctx.createRadialGradient(x - 30, y - 40, 20, x, y, 250);
    g.addColorStop(0, '#f6e2a4');
    g.addColorStop(0.45, '#e2b04a');
    g.addColorStop(1, '#6d4212');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, 250, 210, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f0d78a';
    ctx.beginPath();
    ctx.ellipse(x - 50, y - 30, 90, 54, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(90,50,10,0.35)';
    ctx.beginPath();
    ctx.ellipse(x + 60, y + 40, 70, 36, 0.6, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawOE(ctx, c) {
    ctx.fillStyle = '#d46868';
    ctx.beginPath();
    ctx.ellipse(c.x, c.y - 220, 340, 200, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(c.x, c.y + 240, 360, 210, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,244,230,0.85)';
    ctx.beginPath();
    ctx.ellipse(c.x - 40, c.y + 10, 120, 28, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f2f0ea';
    ctx.beginPath();
    ctx.ellipse(c.x + 70, c.y - 20, 46, 22, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(90,20,20,0.35)';
    ctx.fillRect(c.x - 180, c.y - 8, 360, 16);
  }

  function drawBead(ctx, x, y) {
    var g = ctx.createRadialGradient(x - 16, y - 18, 4, x, y, 54);
    g.addColorStop(0, '#f7fbff');
    g.addColorStop(0.35, '#3aa0e0');
    g.addColorStop(1, '#0c3f72');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.8)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x - 14, y - 14, 10, 0.2, 1.4);
    ctx.stroke();
  }

  function drawTM(ctx, c, flip, finding, puff) {
    var R = c.r;
    ctx.save();
    ctx.translate(c.x, c.y + (puff || 0));
    ctx.scale(flip, 1);
    if (finding === 'aom') ctx.scale(1.03, 1.07);

    ctx.beginPath();
    ctx.ellipse(0, 8, R * 0.9, R, 0, 0, Math.PI * 2);
    var g = ctx.createRadialGradient(-40, -50, 10, 10, 20, R);
    if (finding === 'aom') {
      g.addColorStop(0, '#f0b2aa');
      g.addColorStop(0.5, '#d4534c');
      g.addColorStop(1, '#8d2424');
    } else if (finding === 'ome') {
      g.addColorStop(0, '#f6e2a8');
      g.addColorStop(0.55, '#d7a84a');
      g.addColorStop(1, '#8a5a22');
    } else {
      g.addColorStop(0, '#f7f3ee');
      g.addColorStop(0.5, '#e4d5c8');
      g.addColorStop(1, '#b08978');
    }
    ctx.fillStyle = g;
    ctx.fill();
    ctx.lineWidth = 16;
    ctx.strokeStyle = 'rgba(92,48,40,0.65)';
    ctx.stroke();

    if (finding === 'aom') {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(0, 8, R * 0.9, R, 0, 0, Math.PI * 2);
      ctx.clip();
      ctx.strokeStyle = 'rgba(110,16,16,0.55)';
      ctx.lineWidth = 1.6;
      var i;
      for (i = 0; i < 16; i++) {
        var ang = -Math.PI / 2 + (i - 8) * 0.2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * 30, Math.sin(ang) * 30);
        ctx.lineTo(Math.cos(ang) * R * 0.82, Math.sin(ang) * R * 0.82);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(230, 186, 70, 0.62)';
      ctx.beginPath();
      ctx.ellipse(36, 48, 78, 50, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (finding === 'ome') {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(0, 8, R * 0.9, R, 0, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = 'rgba(150, 90, 20, 0.38)';
      ctx.fillRect(-R, 36, R * 2, R);
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 2;
      [[-30, 78, 16], [36, 110, 11], [-8, 140, 8]].forEach(function (b) {
        ctx.beginPath();
        ctx.arc(b[0], b[1], b[2], 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.restore();
    }

    ctx.fillStyle = finding === 'cholesteatoma' ? 'rgba(240,236,220,0.3)' : 'rgba(170,90,90,0.16)';
    ctx.beginPath();
    ctx.ellipse(0, -R * 0.62, R * 0.5, R * 0.26, 0, 0, Math.PI * 2);
    ctx.fill();

    if (finding === 'cholesteatoma') {
      ctx.fillStyle = '#f6f3e8';
      ctx.beginPath();
      ctx.ellipse(-8, -R * 0.58, 84, 54, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e4ddc8';
      ctx.beginPath();
      ctx.ellipse(24, -R * 0.48, 40, 26, 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#7a4020';
      ctx.fillRect(-36, -R * 0.78, 34, 12);
    }

    if (finding === 'perf') {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(0, 8, R * 0.9, R, 0, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = '#241c22';
      ctx.beginPath();
      ctx.ellipse(62, 18, 86, 60, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.stroke();
      ctx.restore();
    }

    if (finding === 'tympanosclerosis') {
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.beginPath();
      ctx.ellipse(-56, 36, 74, 38, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(78, -16, 42, 24, 0.5, 0, Math.PI * 2);
      ctx.fill();
    }

    if (finding === 'grommet') {
      ctx.save();
      ctx.translate(78, 78);
      ctx.rotate(0.2);
      ctx.fillStyle = '#1c8d4e';
      ctx.beginPath();
      ctx.ellipse(0, 0, 38, 32, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#08331c';
      ctx.beginPath();
      ctx.ellipse(0, 0, 14, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (finding !== 'aom') {
      ctx.strokeStyle = 'rgba(255,250,244,0.92)';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (finding === 'ome') {
        ctx.moveTo(-8, -R * 0.42);
        ctx.lineTo(86, -6);
      } else if (finding !== 'perf') {
        ctx.moveTo(-2, -R * 0.46);
        ctx.lineTo(18, 30);
      } else {
        ctx.strokeStyle = 'rgba(255,250,244,0.75)';
        ctx.moveTo(-2, -R * 0.46);
        ctx.lineTo(8, -10);
      }
      ctx.stroke();
      ctx.fillStyle = '#fffaf3';
      ctx.beginPath();
      ctx.arc(-2, -R * 0.46, 9, 0, Math.PI * 2);
      ctx.fill();
    }

    if (finding === 'normal' || finding === 'tympanosclerosis' || finding === 'grommet') {
      ctx.fillStyle = 'rgba(255,255,255,0.62)';
      ctx.beginPath();
      ctx.moveTo(18, 30);
      ctx.lineTo(128, 138);
      ctx.lineTo(74, 156);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function earLandmarks(S) {
    var c = earCenter();
    var f = S.side === 'left' ? -1 : 1;
    var R = c.r;
    var pts = [
      { id: 'flaccida', x: c.x, y: c.y - R * 0.62 },
      { id: 'process', x: c.x + f * (-2), y: c.y - R * 0.46 },
      { id: 'handle', x: c.x + f * 8, y: c.y - 20 },
      { id: 'umbo', x: c.x + f * 18, y: c.y + 30 },
      { id: 'cone', x: c.x + f * 96, y: c.y + 120 },
      { id: 'tensa', x: c.x + f * (-70), y: c.y + 40 },
      { id: 'annulus', x: c.x + f * 150, y: c.y + 8 }
    ];
    return pts.map(function (p) {
      p.hidden = pointHidden(S, p.x, p.y);
      return p;
    });
  }

  function paintEye(ctx, S) {
    var W = EYE;
    var geo = eyeGeom(S.side);
    var rand = rnd(S.finding === 'crvo' ? 3 : 9);
    ctx.clearRect(0, 0, W, W);
    var g = ctx.createRadialGradient(geo.macula.x, geo.macula.y, 30, 750, 780, 980);
    if (S.finding === 'crao') {
      g.addColorStop(0, '#fbf6ee');
      g.addColorStop(0.6, '#f3e6d6');
      g.addColorStop(1, '#c8b39a');
    } else if (S.finding === 'crvo') {
      g.addColorStop(0, '#e25b42');
      g.addColorStop(1, '#7a1c16');
    } else {
      g.addColorStop(0, '#f0995c');
      g.addColorStop(0.55, '#e06a38');
      g.addColorStop(1, '#6e2c16');
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, W);
    var i;
    for (i = 0; i < 700; i++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(90,30,10,0.13)' : 'rgba(255,210,170,0.07)';
      ctx.fillRect(rand() * W, rand() * W, 2, 2);
    }

    drawVessels(ctx, geo, S.finding);
    if (S.finding.indexOf('dr-') === 0) drawDR(ctx, geo, S.finding, rand);
    if (S.finding === 'htn') drawHTN(ctx, geo);
    if (S.finding === 'crvo') drawBlots(ctx, rand, 160, '#8e1a16');
    if (S.finding === 'crao') drawCherry(ctx, geo);
    if (S.finding === 'amd') drawDrusen(ctx, geo, rand);
    if (S.finding === 'papilloedema') drawFlames(ctx, geo, 10, 70);
    drawDisc(ctx, geo, S.finding, discRatio(S.finding));
    if (S.finding !== 'crao') drawMacula(ctx, geo, S.finding);

    var vg = ctx.createRadialGradient(750, 780, 360, 750, 780, 860);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(0,0,0,0.55)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, W);
  }

  function discRatio(finding) {
    if (finding === 'glaucoma') return 0.78;
    if (finding === 'papilloedema') return 0.08;
    if (finding === 'atrophy') return 0.5;
    return 0.3;
  }

  function strokeLocal(ctx, geo, locals, width, color) {
    ctx.beginPath();
    var p0 = L(geo, locals[0][0], locals[0][1]);
    ctx.moveTo(p0.x, p0.y);
    for (var i = 1; i < locals.length; i++) {
      var p = L(geo, locals[i][0], locals[i][1]);
      ctx.lineTo(p.x, p.y);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  }

  function drawVessels(ctx, geo, finding) {
    var veinW = finding === 'crvo' ? 18 : 12;
    var artW = finding === 'crao' ? 3.5 : 6.5;
    var vein = finding === 'crvo' ? '#5c1018' : '#9a2434';
    var art = finding === 'htn' ? '#e07a3a' : '#ff5c4c';
    if (finding === 'crao') art = '#e7b2a4';
    var veins = [
      [[0, 0], [70, -40], [190, -160], [360, -210], [560, -150], [700, -70]],
      [[0, 0], [60, 50], [180, 170], [360, 240], [560, 210]],
      [[0, 0], [-50, -30], [-140, -90], [-230, -50]]
    ];
    var arts = [
      [[0, 0], [80, -8], [200, -110], [380, -140], [560, -70]],
      [[0, 0], [90, 16], [210, 120], [400, 160]],
      [[0, 0], [-36, 24], [-120, 80]]
    ];
    if (finding === 'glaucoma') {
      veins[0] = [[0, -20], [40, -70], [190, -160], [360, -210], [560, -150]];
      arts[0] = [[0, -16], [46, -64], [200, -110], [380, -140], [560, -70]];
    }
    veins.forEach(function (p) { strokeLocal(ctx, geo, p, veinW, vein); });
    arts.forEach(function (p) { strokeLocal(ctx, geo, p, artW, art); });
    if (finding === 'htn') {
      arts.forEach(function (p) { strokeLocal(ctx, geo, p, 2.2, 'rgba(255,220,160,0.8)'); });
      var nick = L(geo, 200, -110);
      ctx.fillStyle = 'rgba(255,236,210,0.9)';
      ctx.beginPath();
      ctx.arc(nick.x, nick.y, 7, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawDisc(ctx, geo, finding, ratio) {
    var x = geo.disc.x;
    var y = geo.disc.y;
    var R = finding === 'papilloedema' ? 124 : 96;
    if (finding === 'papilloedema') {
      ctx.fillStyle = 'rgba(220,70,60,0.35)';
      ctx.beginPath();
      ctx.arc(x, y, R + 34, 0, Math.PI * 2);
      ctx.fill();
    }
    var g = ctx.createRadialGradient(x - 16, y - 16, 8, x, y, R);
    if (finding === 'atrophy') {
      g.addColorStop(0, '#f7f4ee');
      g.addColorStop(1, '#d5d0c6');
    } else if (finding === 'papilloedema') {
      g.addColorStop(0, '#ffc0b4');
      g.addColorStop(1, '#e24a42');
    } else if (finding === 'glaucoma') {
      g.addColorStop(0, '#f8edd4');
      g.addColorStop(1, '#e7d7b0');
    } else {
      g.addColorStop(0, '#ffe3b8');
      g.addColorStop(0.72, '#f0c27a');
      g.addColorStop(1, '#e39a52');
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, R, 0, Math.PI * 2);
    ctx.fill();
    if (finding !== 'papilloedema' && finding !== 'atrophy') {
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(120,60,20,0.4)';
      ctx.stroke();
    }
    var cr = Math.max(4, R * ratio);
    ctx.fillStyle = finding === 'glaucoma' ? 'rgba(255,252,246,0.92)' : 'rgba(255,236,205,0.72)';
    ctx.beginPath();
    ctx.ellipse(x, y + 2, cr * 0.82, cr, 0, 0, Math.PI * 2);
    ctx.fill();
    if (finding === 'glaucoma') {
      ctx.fillStyle = '#c43030';
      ctx.beginPath();
      ctx.ellipse(x - R * 0.7, y + R * 0.15, 8, 14, 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawMacula(ctx, geo, finding) {
    var x = geo.macula.x;
    var y = geo.macula.y;
    ctx.fillStyle = 'rgba(110,36,16,0.28)';
    ctx.beginPath();
    ctx.arc(x, y, 74, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(80,16,8,0.4)';
    ctx.beginPath();
    ctx.arc(x, y, 16, 0, Math.PI * 2);
    ctx.fill();
    if (finding === 'normal' || finding === 'glaucoma' || finding === 'htn' || finding === 'atrophy') {
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.beginPath();
      ctx.arc(x - 5, y - 5, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawCherry(ctx, geo) {
    ctx.fillStyle = '#e1062c';
    ctx.beginPath();
    ctx.arc(geo.macula.x, geo.macula.y, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.beginPath();
    ctx.arc(geo.macula.x - 6, geo.macula.y - 6, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawBlots(ctx, rand, n, color) {
    var i;
    for (i = 0; i < n; i++) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(80 + rand() * 1340, 80 + rand() * 1340, 4 + rand() * 10, 3 + rand() * 8, rand(), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawFlames(ctx, geo, n, spread) {
    var i;
    for (i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2;
      var x = geo.disc.x + Math.cos(a) * (110 + (i % 3) * 16);
      var y = geo.disc.y + Math.sin(a) * (110 + (i % 3) * 16);
      ctx.strokeStyle = '#b41818';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(a) * spread * 0.45, y + Math.sin(a) * spread * 0.2);
      ctx.stroke();
    }
  }

  function drawDR(ctx, geo, finding, rand) {
    drawBlots(ctx, rand, finding === 'dr-bg' ? 28 : 55, '#b42020');
    var i;
    var exudateN = finding === 'dr-mac' ? 0 : 18;
    for (i = 0; i < exudateN; i++) {
      ctx.fillStyle = '#f2d15a';
      ctx.beginPath();
      ctx.ellipse(200 + rand() * 1100, 200 + rand() * 1000, 7 + rand() * 10, 5 + rand() * 7, rand(), 0, Math.PI * 2);
      ctx.fill();
    }
    if (finding === 'dr-pp' || finding === 'dr-pdr') {
      for (i = 0; i < 5; i++) {
        var x = 300 + rand() * 900;
        var y = 280 + rand() * 800;
        ctx.fillStyle = 'rgba(255,250,245,0.88)';
        ctx.beginPath();
        ctx.ellipse(x, y, 28, 16, rand(), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (finding === 'dr-pdr') {
      ctx.strokeStyle = '#ff4a3a';
      ctx.lineWidth = 2;
      var k;
      for (k = 0; k < 7; k++) {
        ctx.beginPath();
        ctx.arc(geo.disc.x + 70, geo.disc.y - 20, 18 + k * 7, 0.2, 1.5);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(120,8,8,0.85)';
      ctx.beginPath();
      ctx.ellipse(geo.macula.x + 80, geo.macula.y + 120, 70, 28, -0.2, 0, Math.PI * 2);
      ctx.fill();
    }
    if (finding === 'dr-mac') {
      for (i = 0; i < 16; i++) {
        var ang = (i / 16) * Math.PI * 2;
        ctx.fillStyle = '#f0c94a';
        ctx.beginPath();
        ctx.ellipse(geo.macula.x + Math.cos(ang) * 58, geo.macula.y + Math.sin(ang) * 48, 12, 8, ang, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawHTN(ctx, geo) {
    drawFlames(ctx, geo, 8, 90);
    ctx.fillStyle = 'rgba(255,252,248,0.9)';
    ctx.beginPath();
    ctx.ellipse(geo.macula.x - 40, geo.disc.y - 180, 30, 16, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(geo.disc.x - 160, geo.disc.y + 40, 26, 14, -0.3, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawDrusen(ctx, geo, rand) {
    var i;
    for (i = 0; i < 22; i++) {
      var a = rand() * Math.PI * 2;
      var d = rand() * 90;
      ctx.fillStyle = 'rgba(240, 206, 90, 0.9)';
      ctx.beginPath();
      ctx.arc(geo.macula.x + Math.cos(a) * d, geo.macula.y + Math.sin(a) * d * 0.8, 4 + rand() * 8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function eyeLandmarks(S) {
    var geo = eyeGeom(S.side);
    var artery = L(geo, 300, -120);
    var vein = L(geo, 280, 180);
    var cross = L(geo, 200, -110);
    var pts = [
      { id: 'disc', x: geo.disc.x, y: geo.disc.y },
      { id: 'cup', x: geo.disc.x, y: geo.disc.y + 8 },
      { id: 'artery', x: artery.x, y: artery.y },
      { id: 'vein', x: vein.x, y: vein.y },
      { id: 'crossing', x: cross.x, y: cross.y },
      { id: 'macula', x: geo.macula.x - 20, y: geo.macula.y },
      { id: 'fovea', x: geo.macula.x, y: geo.macula.y }
    ];
    return pts.map(function (p) {
      p.hidden = pointHidden(S, p.x, p.y);
      return p;
    });
  }

  function landmarks(S) {
    if (S.organ === 'eye') return eyeLandmarks(S);
    return earLandmarks(S);
  }

  function targetPoint(S, id) {
    var list = landmarks(S);
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function paintDiscDrill(ctx, size, ratio) {
    ctx.clearRect(0, 0, size, size);
    var g = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size * 0.48);
    g.addColorStop(0, '#e87440');
    g.addColorStop(1, '#8a3418');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    var x = size / 2;
    var y = size / 2;
    var R = size * 0.28;
    var dg = ctx.createRadialGradient(x - 8, y - 8, 4, x, y, R);
    dg.addColorStop(0, '#ffe6c0');
    dg.addColorStop(1, '#e7b56a');
    ctx.fillStyle = dg;
    ctx.beginPath();
    ctx.arc(x, y, R, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#9a2434';
    ctx.lineWidth = size * 0.018;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - size * 0.22, y - size * 0.16);
    ctx.moveTo(x, y);
    ctx.lineTo(x + size * 0.24, y - size * 0.08);
    ctx.moveTo(x, y);
    ctx.lineTo(x - size * 0.06, y + size * 0.26);
    ctx.stroke();
    ctx.strokeStyle = '#ff5c4c';
    ctx.lineWidth = size * 0.01;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + size * 0.16, y - size * 0.2);
    ctx.moveTo(x, y);
    ctx.lineTo(x - size * 0.2, y + size * 0.12);
    ctx.stroke();
    var cr = Math.max(4, R * ratio);
    ctx.fillStyle = 'rgba(255,250,240,0.92)';
    ctx.beginPath();
    ctx.ellipse(x, y, cr * 0.78, cr, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  return {
    EAR: EAR,
    EYE: EYE,
    openAmount: openAmount,
    wall: wall,
    pointHidden: pointHidden,
    earCenter: earCenter,
    eyeGeom: eyeGeom,
    paintEar: paintEar,
    paintEye: paintEye,
    paintDiscDrill: paintDiscDrill,
    landmarks: landmarks,
    targetPoint: targetPoint,
    discRatio: discRatio
  };
})();
