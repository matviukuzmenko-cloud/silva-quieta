(() => {
  const ENABLED = true; // общий выключатель зимы для всех сайтов Silva
  if (!ENABLED || window.__snow) return; window.__snow = 1;
  const ANCHORS = '[data-snow], .mac-lid-front, .app-card, .card, .install-card, .shot, .xcmp, .stats-grid, .steps, .ipf, .site-footer, body > footer';
  const STEP = 3, HEAD = 64, PAD = 30, G = 1700, R0 = 6, RMAX = 17, MAXB = 6, WAIT = 2.5, REGROW = .5;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const rand = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const dpr = Math.min(devicePixelRatio || 1, 2), root = document.documentElement;

  const style = document.createElement('style');
  style.textContent = `body{isolation:isolate}.snow-c{pointer-events:none;left:0;top:0}
.topbar{padding-top:23px}html{scroll-padding-top:79px}.section{scroll-margin-top:79px}
.site-footer{position:relative;padding-bottom:calc(64px + env(safe-area-inset-bottom,0px))}
html.snow-over,html.snow-over *{cursor:grab!important}
html.snow-grab,html.snow-grab *{cursor:grabbing!important;user-select:none!important;-webkit-user-select:none!important}
.silva-garland{position:absolute;top:0;left:0;right:0;height:30px;pointer-events:none;background:repeat-x 0 0/92px 14px url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='92' height='14'%3E%3Cpath d='M0 1Q46 17 92 1' fill='none' stroke='%23667' stroke-width='1.3'/%3E%3C/svg%3E")}
.silva-garland i{position:absolute;width:8px;height:15px;transform-origin:50% 0}
.silva-garland i::before{content:"";position:absolute;top:0;left:2px;width:4px;height:4px;background:#56584f;border-radius:1px}
.silva-garland i::after{content:"";position:absolute;top:4px;left:0;width:8px;height:11px;border-radius:45% 45% 50% 50%;background:radial-gradient(circle at 40% 35%,#fffbe8,var(--c) 70%);box-shadow:0 0 9px 2px var(--c)}
@media (max-width:760px){.menu{top:79px}}`;
  document.head.appendChild(style);

  function canvas(pos, z, w, h) {
    const c = document.createElement('canvas'); c.className = 'snow-c'; c.setAttribute('aria-hidden', 'true');
    Object.assign(c.style, { position: pos, zIndex: z, width: w + 'px', height: h + 'px' });
    c.width = w * dpr; c.height = h * dpr; document.body.appendChild(c);
    const x = c.getContext('2d'); x.scale(dpr, dpr); return x;
  }
  let W, H, sky, fx, flakes;
  const bokeh = document.createElement('canvas'); bokeh.width = bokeh.height = 32;
  { const c = bokeh.getContext('2d'), g = c.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, 'rgba(180,196,222,.95)'); g.addColorStop(.45, 'rgba(180,196,222,.6)'); g.addColorStop(1, 'rgba(180,196,222,0)');
    c.fillStyle = g; c.fillRect(0, 0, 32, 32); }
  function resize() {
    sky && sky.canvas.remove(); fx && fx.canvas.remove();
    W = root.clientWidth; H = innerHeight;
    sky = canvas('fixed', -1, W, H); fx = canvas('fixed', 1000, W, H);
    flakes = Array.from({ length: Math.min(110, W * H / 14000 | 0) }, (_, i) => ({ x: rand(0, W), y: rand(0, H), r: i % 9 ? rand(1, 2.6) : rand(5, 9), p: rand(0, 6.3), a: i % 9 ? rand(.5, .95) : rand(.2, .4) }));
  }
  addEventListener('resize', resize); resize();

  const drifts = new Map(), held = new Map();
  let balls = [], bits = [], dark, snow, edge, speck;
  function build(el) {
    const w = el.offsetWidth, R = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, 32);
    const n = Math.floor(w / STEP) + 1, s = rand(0, 9), top = new Float32Array(n), base = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = i * STEP, e = Math.min(x, w - x);
      top[i] = e < R ? R - Math.sqrt(R * R - (R - e) ** 2) : 0;
      const mound = 9 * Math.exp(-(((x - 40) / 46) ** 2)) + 7 * Math.exp(-(((w - x - 55) / 60) ** 2));
      base[i] = (8 + 2.6 * Math.sin(x / 73 + s) + 1.5 * Math.sin(x / 29 + s * 3) + mound) * Math.min(1, Math.sqrt(e / 16));
    }
    const grain = Array.from({ length: w / 4 | 0 }, () => [rand(4, w - 4), Math.random(), Math.random() < .5]);
    return { el, w, n, top, base, h: base.slice(), hit: new Float64Array(n), grain, c: canvas('absolute', 8, w + PAD * 2, HEAD + 44), X: 0, Y: 0, eh: 0, dirty: 1, alpha: -1 };
  }
  function scan() {
    for (const d of drifts.values()) if (!d.el.isConnected || Math.abs(d.el.offsetWidth - d.w) > 2) { d.c.canvas.remove(); drifts.delete(d.el); }
    for (const el of document.querySelectorAll(ANCHORS)) if (!drifts.has(el) && el.offsetWidth > 60) drifts.set(el, build(el));
  }
  function place(d) {
    const r = d.el.getBoundingClientRect(), X = r.left + scrollX + (r.width - d.w) / 2, Y = r.top + scrollY;
    d.eh = r.height;
    if (Math.abs(X - d.X) > .2 || Math.abs(Y - d.Y) > .2) { d.X = X; d.Y = Y; d.c.canvas.style.transform = `translate(${X - PAD}px,${Y - HEAD}px)`; }
    const a = +getComputedStyle(d.el.closest('.reveal') || d.el).opacity;
    if (a !== d.alpha) { d.alpha = a; d.c.canvas.style.opacity = a; }
  }

  function paint(c, shade) {
    c.shadowColor = dark ? 'rgba(0,0,0,.45)' : 'rgba(40,60,95,.28)'; c.shadowBlur = 7 * dpr; c.shadowOffsetY = 3 * dpr;
    c.fillStyle = shade || snow; c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = edge; c.lineWidth = .8; c.stroke();
  }
  function disc(c, x, y, r, fill) { c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); }
  function drawBall(c, b) {
    const x = b.x - scrollX, y = b.y - scrollY, r = b.r;
    const g = c.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r * 1.1);
    g.addColorStop(0, '#fff'); g.addColorStop(.65, snow); g.addColorStop(1, dark ? '#a9b4c6' : '#cfdcef');
    c.beginPath();
    for (let i = 0; i <= 28; i++) { const a = i / 28 * 6.2832, q = r * (1 + .035 * Math.sin(3 * (a - b.rot)) + .025 * Math.sin(7 * (a - b.rot))); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
    paint(c, g);
    for (let i = 0; i < r * 1.6; i++) { const q = r * .85 * Math.sqrt((i % 11) / 11); disc(c, x + Math.cos(b.rot + i * 2.4) * q, y + Math.sin(b.rot + i * 2.4) * q, .8, speck); }
  }
  function drawDrift(d) {
    const c = d.c; c.clearRect(0, 0, d.w + PAD * 2, HEAD + 44);
    const X = i => PAD + i * STEP, S = i => HEAD + d.top[i] + 1.5;
    c.beginPath(); c.moveTo(X(0), S(0));
    for (let i = 0; i < d.n; i++) c.lineTo(X(i), S(i) - d.h[i] - 1.5);
    for (let i = d.n - 1; i >= 0; i--) c.lineTo(X(i), S(i) + Math.min(2.5, d.h[i] * .25));
    c.closePath();
    const g = c.createLinearGradient(0, HEAD - 22, 0, HEAD + 5);
    g.addColorStop(0, '#fff'); g.addColorStop(.6, snow); g.addColorStop(1, dark ? '#aab6ca' : '#d3dfF0');
    paint(c, g);
    for (const [x, q, light] of d.grain) { const i = Math.min(d.n - 1, Math.round(x / STEP)); disc(c, PAD + x, S(i) - q * d.h[i] * .85, .7, light ? '#fff' : speck); }
  }

  const surface = (d, x) => { const i = clamp(Math.round((x - d.X) / STEP), 0, d.n - 1); return { i, y: d.Y + d.top[i], h: d.h[i] }; };
  function eat(b, dt, now) {
    for (const d of drifts.values()) {
      if (d.alpha < .5 || b.x < d.X || b.x > d.X + d.w) continue;
      const s = surface(d, b.x);
      if (b.y + b.r < s.y - s.h - 2 || b.y - b.r > s.y + 4) continue;
      const half = Math.max(8, b.r); let eaten = 0;
      for (let i = Math.max(0, Math.ceil((b.x - d.X - half) / STEP)); i <= Math.min(d.n - 1, (b.x - d.X + half) / STEP | 0); i++) {
        const k = 1 - ((d.X + i * STEP - b.x) / half) ** 2, low = Math.min(d.base[i], 1.5);
        const next = Math.max(low, d.h[i] - (d.h[i] - low) * Math.min(1, k * dt * 16));
        eaten += (d.h[i] - next) * STEP; d.h[i] = next; d.hit[i] = now;
      }
      if (eaten) { b.r = Math.min(RMAX, Math.sqrt(b.r * b.r + eaten * .3)); d.dirty = 1; }
    }
  }

  // Что под курсором: лежащий снежок или сугроб. Всё остальное кликается как обычно.
  function pick(px, py) {
    const busy = new Set(held.values());
    const ball = balls.find(b => !busy.has(b) && Math.hypot(b.x - px, b.y - py) < b.r + 6);
    if (ball) return { ball };
    for (const d of drifts.values()) {
      if (d.alpha < .5 || px < d.X || px > d.X + d.w) continue;
      const s = surface(d, px);
      if (s.h > 3 && py <= s.y + 3 && py >= s.y - s.h - 4) return { d };
    }
  }
  let mouse = null, swallow = false;
  const stop = e => { e.preventDefault(); e.stopImmediatePropagation(); };
  addEventListener('pointerdown', e => {
    swallow = false;
    if (e.button) return;
    const hit = pick(e.pageX, e.pageY); if (!hit) return;
    stop(e); swallow = true;
    let b = hit.ball;
    if (!b) {
      if (balls.length >= MAXB) balls.shift();
      balls.push(b = { x: e.pageX, y: e.pageY, r: R0, rot: 0, vx: 0, vy: 0 });
    }
    b.cx = e.clientX; b.cy = e.clientY; b.age = 0; held.set(e.pointerId, b); root.classList.add('snow-grab');
  }, true);
  addEventListener('pointermove', e => {
    mouse = e;
    const b = held.get(e.pointerId);
    if (b) { b.cx = e.clientX; b.cy = e.clientY; }
  }, { passive: true });
  const release = e => { held.delete(e.pointerId); if (!held.size) root.classList.remove('snow-grab'); };
  addEventListener('pointerup', release, true);
  addEventListener('pointercancel', release, true);
  addEventListener('blur', () => { held.clear(); root.classList.remove('snow-grab'); });
  addEventListener('click', e => { if (swallow) { swallow = false; stop(e); } }, true);
  addEventListener('dragstart', e => { if (held.size) e.preventDefault(); }, true);
  addEventListener('touchstart', e => { const t = e.changedTouches[0]; if (pick(t.pageX, t.pageY)) e.preventDefault(); }, { passive: false });

  function burst(x, y, r) {
    for (let i = 0; i < 10 + r; i++) bits.push({ x, y, vx: rand(-190, 190), vy: rand(-280, -30), r: rand(1.2, 1.5 + r / 6), life: rand(.5, 1.1) });
  }
  // Возвращает false, когда снежок рассыпался или растаял.
  function step(b, dt, now, isHeld) {
    const ox = b.x, oy = b.y;
    if (isHeld) {
      const k = 1 - Math.exp(-dt * 20);
      b.x += (b.cx + scrollX - b.x) * k; b.y += (b.cy + scrollY - b.y) * k;
      b.vx += ((b.x - ox) / dt - b.vx) * .35; b.vy += ((b.y - oy) / dt - b.vy) * .35;
      b.rot += (b.x - ox) / b.r; eat(b, dt, now); return true;
    }
    b.vx = clamp(b.vx, -2400, 2400); b.vy = clamp(b.vy + G * dt, -2400, 2400);
    b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vx * dt / b.r;
    let impact = 0;
    const bounce = axis => { const v = 'v' + axis; impact = Math.max(impact, Math.abs(b[v])); b[v] *= -.45; if (axis === 'y') b.vx *= .88; };
    for (const d of drifts.values()) {
      if (d.alpha < .5) continue;
      const l = d.X - b.r, r = d.X + d.w + b.r, t = d.Y - b.r, u = d.Y + d.eh + b.r;
      if (b.x <= l || b.x >= r || b.y <= t || b.y >= u) continue;
      if (oy <= t) { b.y = t; bounce('y'); }
      else if (ox <= l) { b.x = l; bounce('x'); }
      else if (ox >= r) { b.x = r; bounce('x'); }
      else if (oy >= u) { b.y = u; bounce('y'); }
    }
    const left = scrollX + b.r, right = scrollX + W - b.r, floor = scrollY + H - b.r;
    if (b.x < left || b.x > right) { b.x = clamp(b.x, left, right); bounce('x'); }
    if (b.y > floor) { b.y = floor; bounce('y'); }
    if (impact > 900) { burst(b.x, b.y, b.r); return false; }
    if (Math.abs(b.vy) < 40) b.vy = 0;
    b.age += dt; if (b.age > 9) b.r -= dt * 4;
    return b.r > 3;
  }

  let host = document.querySelector('.topbar, header') || document.body;
  const garland = document.createElement('div'); garland.className = 'silva-garland'; garland.setAttribute('aria-hidden', 'true');
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
  host.appendChild(garland);
  let bulbs = [];
  function string() {
    garland.textContent = '';
    bulbs = Array.from({ length: Math.ceil(garland.offsetWidth / 46) }, (_, i) => {
      const el = garland.appendChild(document.createElement('i')), x = i * 46 + 23, y = i % 2 ? 4 : 7;
      el.style.cssText = `left:${x - 4}px;top:${y}px;--c:${['#ffb84d', '#ffd98a', '#ff9a5c'][i % 3]}`;
      return { el, x, a: 0, v: 0 };
    });
  }
  string(); addEventListener('resize', string);
  addEventListener('pointermove', e => {
    if (calm.matches) return;
    const r = garland.getBoundingClientRect();
    if (e.clientY < r.top || e.clientY > r.bottom + 6) return;
    for (const l of bulbs) if (Math.abs(e.clientX - r.left - l.x) < 20) l.v = clamp(l.v + (e.movementX || 2) * .6, -9, 9);
  }, { passive: true });

  let last = performance.now(), scanned = 0, theme;
  function frame(ms) {
    const now = ms / 1000, dt = clamp((ms - last) / 1000, .001, .033); last = ms;
    dark = root.dataset.theme === 'dark';
    snow = dark ? '#e9e8e4' : '#f8fbff'; edge = dark ? 'rgba(255,255,255,.5)' : 'rgba(125,145,175,.4)'; speck = 'rgba(130,145,170,.28)';
    if (now - scanned > .5) { scan(); scanned = now; }
    for (const d of drifts.values()) place(d);
    const busy = new Set(held.values());
    balls = balls.filter(b => step(b, dt, now, busy.has(b)));
    for (const d of drifts.values()) {
      for (let i = 0; i < d.n; i++) if (d.h[i] < d.base[i] && now - d.hit[i] > WAIT) { d.h[i] = Math.min(d.base[i], d.h[i] + Math.max(6, d.base[i]) * dt / REGROW); d.dirty = 1; }
      if (d.dirty || theme !== dark) { d.dirty = 0; drawDrift(d); }
    }
    theme = dark;
    root.classList.toggle('snow-over', !held.size && !!mouse && mouse.pointerType === 'mouse' && !!pick(mouse.clientX + scrollX, mouse.clientY + scrollY));
    sky.clearRect(0, 0, W, H);
    if (!calm.matches) for (const f of flakes) {
      f.y += (10 + f.r * 8) * dt; f.x += Math.sin(now * .6 + f.p) * 8 * dt;
      if (f.y > H + 10) { f.y = -10; f.x = rand(0, W); }
      sky.globalAlpha = f.a; sky.drawImage(bokeh, f.x - f.r * 1.5, f.y - f.r * 1.5, f.r * 3, f.r * 3);
    }
    for (const l of bulbs) { l.v += (-30 * l.a - 1.8 * l.v) * dt; l.a += l.v * dt; l.el.style.transform = `rotate(${l.a * 30}deg)`; }
    fx.clearRect(0, 0, W, H);
    for (const b of balls) drawBall(fx, b);
    bits = bits.filter(p => {
      p.life -= dt; if (p.life <= 0) return false;
      p.vy += G * .6 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      fx.globalAlpha = Math.min(1, p.life * 2.5);
      fx.beginPath(); fx.arc(p.x - scrollX, p.y - scrollY, p.r, 0, 6.2832); paint(fx);
      fx.globalAlpha = 1; return true;
    });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
