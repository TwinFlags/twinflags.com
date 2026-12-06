/* Strike the Set: a hidden game that turns the page's own letters into bricks.
   Self-contained; reads the rendered page, never changes its content. */
(function () {
  'use strict';
  var GOLD = '#D2AE60', MONO = 'ui-monospace, "SF Mono", Menlo, monospace';
  var TOP = 56, ZONE = 0.68; // letters taken from between TOP and this share of the viewport

  var css =
    '.ts-launch{position:fixed;right:18px;bottom:18px;z-index:60;display:inline-flex;align-items:center;gap:8px;min-height:38px;padding:0 14px;border-radius:999px;border:1px solid #2C2C33;background:rgba(18,18,22,.82);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);color:#8A8A94;font:500 12px/1 ' + MONO + ';letter-spacing:.02em;cursor:pointer;transition:color .2s,border-color .2s,transform .2s}' +
    '.ts-launch:hover,.ts-launch:focus-visible{color:#fff;border-color:' + GOLD + ';transform:translateY(-1px)}' +
    '.ts-launch svg{width:14px;height:14px}' +
    'html.ts-on{overflow:hidden}html.ts-on .ts-launch{display:none}' +
    'html.ts-on .ts-dim{opacity:.09;transition:opacity .5s}html.ts-on .ts-dim *{color:transparent!important;-webkit-text-fill-color:transparent!important}' +
    '.ts-cv{position:fixed;inset:0;z-index:70;touch-action:none;cursor:none}' +
    '.ts-hud{position:fixed;left:0;right:0;top:0;z-index:71;display:flex;justify-content:space-between;align-items:center;padding:14px 18px;font:500 12px/1 ' + MONO + ';color:#8A8A94;pointer-events:none}' +
    '.ts-hud b{color:#fff;font-weight:500}.ts-hud .ts-l{display:flex;gap:22px;align-items:center}.ts-hud .ts-r{display:flex;gap:8px;pointer-events:auto}' +
    '.ts-hud button{display:inline-flex;align-items:center;gap:6px;min-height:30px;padding:0 10px;border-radius:7px;border:1px solid #2C2C33;background:#141418;color:#8A8A94;font:inherit;cursor:pointer}' +
    '.ts-hud button:hover{color:#fff}.ts-hearts{letter-spacing:3px;color:' + GOLD + '}' +
    '.ts-msg{position:fixed;inset:0;z-index:72;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;pointer-events:none;opacity:0;transition:opacity .35s;font-family:-apple-system,BlinkMacSystemFont,"Inter Tight",system-ui,sans-serif;color:#fff}' +
    '.ts-msg.show{opacity:1}.ts-msg.sticky{background:rgba(0,0,0,.8);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}.ts-msg h2{margin:0;font-size:clamp(34px,7vw,64px);font-weight:700;letter-spacing:-.02em}' +
    '.ts-msg p{margin:0;font:500 12px/1.6 ' + MONO + ';color:#8A8A94}.ts-msg .ts-big{font-size:14px;color:#fff}';

  var G = null; // the running game, or null

  function ready(f) { if (document.readyState !== 'loading') f(); else document.addEventListener('DOMContentLoaded', f); }

  ready(function () {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var b = document.createElement('button');
    b.className = 'ts-launch'; b.type = 'button';
    b.setAttribute('aria-label', "Play Strike the Set, a game with this page's letters");
    b.innerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="1.5" y="10.5" width="13" height="3" rx="1.5"/><circle cx="8" cy="6" r="2.2"/></svg>Strike the set';
    b.addEventListener('click', start);
    document.body.appendChild(b);
  });

  /* ---------- reading the page ---------- */
  function pageRoot() { return document.getElementById('app') || document.body; }
  function ours(e) { return e.closest('.ts-launch,.ts-hud,.ts-msg,.ts-cv'); }
  function dim(on) {
    var r = pageRoot(), els = r === document.body ? Array.prototype.filter.call(r.children, function (e) { return !ours(e) && !/^(SCRIPT|STYLE)$/.test(e.tagName); }) : [r];
    els.forEach(function (e) { e.classList.toggle('ts-dim', on); });
  }
  function collect(ctx) {
    var app = pageRoot();
    var html = document.documentElement, was = html.classList.contains('ts-on');
    if (was) html.classList.remove('ts-on'); // read real colours
    var W = innerWidth, H = innerHeight, out = [], r = document.createRange(), n;
    var tw = document.createTreeWalker(app, NodeFilter.SHOW_TEXT, { acceptNode: function (t) {
      if (!t.nodeValue.trim()) return 2;
      var p = t.parentElement;
      if (!p || p.closest('script,style,noscript,template') || ours(p)) return 2;
      if (p.checkVisibility && !p.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return 2;
      return 1;
    } });
    while ((n = tw.nextNode())) {
      var cs = getComputedStyle(n.parentElement);
      if (parseFloat(cs.opacity) < 0.2) continue;
      var font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
      var up = cs.textTransform === 'uppercase', s = n.nodeValue;
      ctx.font = font;
      for (var i = 0; i < s.length; i++) {
        var ch = s[i], len = 1;
        if (/\s/.test(ch)) continue;
        var c = s.charCodeAt(i);
        if (c >= 0xD800 && c <= 0xDBFF && i + 1 < s.length) { ch = s.substr(i, 2); len = 2; }
        r.setStart(n, i); r.setEnd(n, i + len); i += len - 1;
        var rc = r.getClientRects(); if (!rc.length) continue;
        var q = rc[0];
        if (q.width < 1 || q.height < 4 || q.top < TOP || q.bottom > H * ZONE || q.left < 0 || q.right > W) continue;
        if (up) ch = ch.toUpperCase();
        var m = ctx.measureText(ch), asc = m.fontBoundingBoxAscent || q.height * 0.8, desc = m.fontBoundingBoxDescent || q.height * 0.2;
        out.push({ x: q.left, y: q.top, w: q.width, h: q.height, ch: ch, font: font, color: cs.color,
          base: q.top + (q.height - asc - desc) / 2 + asc, alive: true });
      }
    }
    if (was) html.classList.add('ts-on');
    return out;
  }

  /* ---------- game ---------- */
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function start() {
    if (G) return;
    var dpr = Math.min(devicePixelRatio || 1, 2);
    var cv = el('canvas', 'ts-cv'); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Strike the Set game');
    var layer = document.createElement('canvas');
    var hud = el('div', 'ts-hud',
      '<div class="ts-l"><span>SC <b class="ts-sc">1</b></span><span><b class="ts-pts">0</b> pts</span><span class="ts-hearts">●●●</span></div>' +
      '<div class="ts-r"><button type="button" class="ts-p" aria-label="Pause">P <span>pause</span></button><button type="button" class="ts-x" aria-label="Quit">esc <span>quit</span></button></div>');
    var msg = el('div', 'ts-msg');
    document.body.append(cv, hud, msg);
    G = { cv: cv, ctx: cv.getContext('2d'), layer: layer, lctx: layer.getContext('2d'), hud: hud, msg: msg, dpr: dpr,
      scroll0: scrollY, score: 0, lives: 3, scene: 1, keys: {}, parts: [], falls: [], state: 'play', last: 0, msgT: 0 };
    size();
    document.documentElement.classList.add('ts-on'); dim(true);
    G.paddle = { x: innerWidth / 2, tx: innerWidth / 2, y: innerHeight - 64, w: Math.max(84, Math.min(130, innerWidth * 0.16)), h: 8 };
    loadScene();
    hud.querySelector('.ts-x').onclick = quit;
    hud.querySelector('.ts-p').onclick = togglePause;
    cv.addEventListener('pointermove', onPoint);
    cv.addEventListener('pointerdown', function (e) { onPoint(e); tap(); });
    msg.addEventListener('pointerdown', tap);
    addEventListener('keydown', onKey, true); addEventListener('keyup', onKeyUp, true);
    addEventListener('resize', onResize); document.addEventListener('visibilitychange', onVis);
    G.raf = requestAnimationFrame(frame);
  }

  function size() {
    var W = innerWidth, H = innerHeight, d = G.dpr;
    [G.cv, G.layer].forEach(function (c) { c.width = W * d; c.height = H * d; c.style.width = W + 'px'; c.style.height = H + 'px'; });
    G.ctx.setTransform(d, 0, 0, d, 0, 0); G.lctx.setTransform(d, 0, 0, d, 0, 0);
  }

  function loadScene() {
    G.bricks = collect(G.lctx);
    G.left = G.bricks.length;
    var l = G.lctx; l.clearRect(0, 0, innerWidth, innerHeight); l.textBaseline = 'alphabetic';
    G.bricks.forEach(function (b) { l.font = b.font; l.fillStyle = b.color; l.fillText(b.ch, b.x, b.base); });
    G.speed = (430 + 55 * (G.scene - 1)) * Math.max(0.72, Math.min(1, innerWidth / 1100));
    resetBall();
    hudSet();
    if (!G.left) nextScene();
  }

  function resetBall() {
    G.ball = { x: G.paddle.x, y: G.paddle.y - 9, vx: 0, vy: 0, r: 6, stuck: true, trail: [] };
    G.launchAt = performance.now() + 1100;
  }
  function launch() {
    var b = G.ball; if (!b.stuck) return;
    var a = (Math.random() * 0.6 - 0.3);
    b.vx = G.speed * Math.sin(a); b.vy = -G.speed * Math.cos(a); b.stuck = false;
  }
  function hudSet() {
    var h = G.hud;
    h.querySelector('.ts-sc').textContent = G.scene;
    h.querySelector('.ts-pts').textContent = G.score;
    h.querySelector('.ts-hearts').textContent = '●●●'.slice(0, G.lives) + '○○○'.slice(0, 3 - G.lives);
  }
  function say(title, lines, sticky) {
    G.msg.innerHTML = '<h2>' + title + '</h2>' + (lines || []).map(function (t, i) { return '<p' + (i === 0 && sticky ? ' class="ts-big"' : '') + '>' + t + '</p>'; }).join('');
    G.msg.classList.add('show'); G.msg.classList.toggle('sticky', !!sticky); G.msg.style.pointerEvents = sticky ? 'auto' : 'none';
    G.msgT = sticky ? 0 : performance.now() + 1400;
  }
  function hush() { G.msg.classList.remove('show'); G.msg.style.pointerEvents = 'none'; G.msgT = 0; }

  function nextScene() {
    var prev = scrollY;
    scrollTo({ top: prev + innerHeight * (ZONE - TOP / innerHeight), behavior: 'instant' });
    if (Math.abs(scrollY - prev) < 40) { G.state = 'won'; say('That’s a wrap.', [G.score + ' pts', 'tap or space to play again · esc to quit'], true); return; }
    G.scene++; G.state = 'play';
    loadScene();
    say('Scene ' + G.scene);
  }

  function restart() {
    hush();
    scrollTo({ top: G.scroll0, behavior: 'instant' });
    G.score = 0; G.lives = 3; G.scene = 1; G.state = 'play'; G.parts = []; G.falls = [];
    loadScene();
  }

  function quit() {
    if (!G) return;
    cancelAnimationFrame(G.raf);
    removeEventListener('keydown', onKey, true); removeEventListener('keyup', onKeyUp, true);
    removeEventListener('resize', onResize); document.removeEventListener('visibilitychange', onVis);
    G.cv.remove(); G.hud.remove(); G.msg.remove();
    document.documentElement.classList.remove('ts-on'); dim(false);
    scrollTo({ top: G.scroll0, behavior: 'instant' });
    G = null;
    var b = document.querySelector('.ts-launch'); if (b) b.focus({ preventScroll: true });
  }

  function togglePause() {
    if (G.state === 'play') { G.state = 'paused'; say('Paused', ['P to resume'], true); }
    else if (G.state === 'paused') { G.state = 'play'; hush(); }
  }
  function tap() {
    if (G.state === 'won' || G.state === 'over') restart();
    else if (G.state === 'paused') togglePause();
    else launch();
  }
  function onPoint(e) { G.paddle.tx = e.clientX; }
  function onKey(e) {
    var k = e.key;
    if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); quit(); return; }
    if (k === 'p' || k === 'P') { togglePause(); return; }
    if (k === ' ' || k === 'ArrowUp' || k === 'Enter') { e.preventDefault(); tap(); return; }
    if (k === 'ArrowLeft' || k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown' || k === 'PageUp') e.preventDefault();
    G.keys[k] = true;
  }
  function onKeyUp(e) { if (G) G.keys[e.key] = false; }
  function onResize() { size(); G.paddle.y = innerHeight - 64; loadScene(); }
  function onVis() { if (document.hidden && G && G.state === 'play') togglePause(); }

  function hit(b) {
    b.alive = false; G.left--; G.score += 10;
    G.lctx.clearRect(b.x - 0.5, b.y, b.w + 1, b.h);
    G.falls.push({ b: b, x: b.x, y: b.base, vx: (Math.random() - 0.5) * 90, vy: -60 - Math.random() * 80, rot: 0, vr: (Math.random() - 0.5) * 6, t: 0 });
    for (var i = 0; i < 5; i++) {
      var a = Math.random() * Math.PI * 2, s = 60 + Math.random() * 160;
      G.parts.push({ x: b.x + b.w / 2, y: b.y + b.h / 2, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: 0, c: b.color });
    }
    hudSet();
  }

  function step(dt) {
    var W = innerWidth, H = innerHeight, p = G.paddle, b = G.ball, k = G.keys;
    var dir = (k.ArrowRight || k.d ? 1 : 0) - (k.ArrowLeft || k.a ? 1 : 0);
    if (dir) p.tx = p.x + dir * 900 * dt;
    p.tx = Math.max(p.w / 2, Math.min(W - p.w / 2, p.tx));
    p.x += (p.tx - p.x) * Math.min(1, dt * 22);

    if (b.stuck) { b.x = p.x; b.y = p.y - b.r - 2; if (performance.now() > G.launchAt) launch(); return; }

    var sp = Math.hypot(b.vx, b.vy), n = Math.max(1, Math.ceil(sp * dt / (b.r * 0.8)));
    for (var s = 0; s < n; s++) {
      b.x += b.vx * dt / n; b.y += b.vy * dt / n;
      if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx); }
      if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx); }
      if (b.y < b.r + 40) { b.y = b.r + 40; b.vy = Math.abs(b.vy); }
      // paddle
      if (b.vy > 0 && b.y + b.r >= p.y && b.y - b.r <= p.y + p.h && b.x >= p.x - p.w / 2 - b.r && b.x <= p.x + p.w / 2 + b.r) {
        var off = Math.max(-1, Math.min(1, (b.x - p.x) / (p.w / 2))), ang = off * 1.05;
        b.vx = G.speed * Math.sin(ang); b.vy = -G.speed * Math.cos(ang); b.y = p.y - b.r;
      }
      // letters
      var bs = G.bricks;
      for (var i = 0; i < bs.length; i++) {
        var q = bs[i]; if (!q.alive) continue;
        var cx = Math.max(q.x, Math.min(b.x, q.x + q.w)), cy = Math.max(q.y, Math.min(b.y, q.y + q.h));
        var dx = b.x - cx, dy = b.y - cy;
        if (dx * dx + dy * dy < b.r * b.r) {
          if (Math.abs(dx) > Math.abs(dy)) b.vx = dx > 0 ? Math.abs(b.vx) : -Math.abs(b.vx);
          else b.vy = dy > 0 ? Math.abs(b.vy) : (dy < 0 ? -Math.abs(b.vy) : -b.vy);
          hit(q); break;
        }
      }
    }
    b.trail.push(b.x, b.y); if (b.trail.length > 16) b.trail.splice(0, 2);

    if (b.y - b.r > H) {
      G.lives--; hudSet();
      if (G.lives <= 0) { G.state = 'over'; say('Cut.', [G.score + ' pts · scene ' + G.scene, 'tap or space to play again · esc to quit'], true); }
      else resetBall();
    }
    if (G.left <= 0 && G.state === 'play') nextScene();
  }

  function draw(dt) {
    var c = G.ctx, W = innerWidth, H = innerHeight, p = G.paddle, b = G.ball;
    c.clearRect(0, 0, W, H);
    c.drawImage(G.layer, 0, 0, W, H);
    // falling letters
    c.textBaseline = 'alphabetic';
    G.falls = G.falls.filter(function (f) {
      f.t += dt; f.vy += 900 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.rot += f.vr * dt;
      if (f.t > 1.2 || f.y > H + 40) return false;
      c.save(); c.globalAlpha = Math.max(0, 1 - f.t / 1.2); c.translate(f.x + f.b.w / 2, f.y); c.rotate(f.rot);
      c.font = f.b.font; c.fillStyle = f.b.color; c.fillText(f.b.ch, -f.b.w / 2, 0); c.restore();
      return true;
    });
    G.parts = G.parts.filter(function (q) {
      q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= 0.96; q.vy *= 0.96;
      if (q.t > 0.5) return false;
      c.globalAlpha = 1 - q.t / 0.5; c.fillStyle = q.c; c.fillRect(q.x - 1, q.y - 1, 2, 2);
      return true;
    });
    c.globalAlpha = 1;
    // paddle
    c.fillStyle = '#F2F2F4'; c.beginPath(); c.roundRect(p.x - p.w / 2, p.y, p.w, p.h, 4); c.fill();
    // ball trail + ball
    for (var i = 0; i < b.trail.length; i += 2) {
      c.globalAlpha = (i / b.trail.length) * 0.35; c.fillStyle = GOLD;
      c.beginPath(); c.arc(b.trail[i], b.trail[i + 1], b.r * (0.4 + 0.6 * i / b.trail.length), 0, 7); c.fill();
    }
    c.globalAlpha = 1; c.shadowColor = GOLD; c.shadowBlur = 18; c.fillStyle = '#FFF7E3';
    c.beginPath(); c.arc(b.x, b.y, b.r, 0, 7); c.fill(); c.shadowBlur = 0;
  }

  function frame(t) {
    if (!G) return;
    var dt = Math.min(1 / 30, (t - (G.last || t)) / 1000); G.last = t;
    if (G.msgT && t > G.msgT) hush();
    if (G.state === 'play') step(dt);
    draw(G.state === 'play' ? dt : 0);
    G.raf = requestAnimationFrame(frame);
  }
})();
