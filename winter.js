(() => {
  const ENABLED = true; // общий выключатель зимы для всех сайтов Silva
  if (!ENABLED || window.__snow) return; window.__snow = 1;
  const ANCHORS = '[data-snow], .mac-lid-front, .app-card, .card, .install-card, .shot, .xcmp, .stats-grid, .steps, .ipf, .site-footer, body > footer';
  const MAXB = 4, R0 = 8, RMAX = 22, G = 1800, HEAD = 34, MELT = 20;
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)');
  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const NS = 'http://www.w3.org/2000/svg';
  const uri = s => 'data:image/svg+xml,' + encodeURIComponent(s);

  // Тонкая ретро-гирлянда собирается из DOM-элементов без внешних эмодзи.
  const ball = uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><radialGradient id="g" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#f1f6fe"/><stop offset="1" stop-color="#b4c6e2"/></radialGradient></defs><circle cx="32" cy="32" r="31" fill="url(#g)" stroke="#8fa3c2" stroke-opacity=".5"/></svg>');
  const grain = uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="#8ea4c6" fill-opacity=".4"><circle cx="18" cy="24" r="3"/><circle cx="43" cy="17" r="2"/><circle cx="47" cy="40" r="3.5"/><circle cx="27" cy="49" r="2.5"/><circle cx="33" cy="33" r="1.5"/><circle cx="12" cy="39" r="1.5"/></svg>');
  const cord = uri('<svg xmlns="http://www.w3.org/2000/svg" width="130" height="26" fill="none"><path d="M0 3Q32.5 24 65 12T130 3" stroke="#172019" stroke-width="1.8"/><path d="M0 2.2Q32.5 23.2 65 11.2T130 2.2" stroke="#59665d" stroke-width=".55"/></svg>');

  const style = document.createElement('style');
  style.textContent = `body{isolation:isolate}
.topbar{padding-top:34px}html{scroll-padding-top:90px}.section{scroll-margin-top:90px}
.site-footer{position:relative;padding-bottom:calc(64px + env(safe-area-inset-bottom,0px))}
@media (max-width:760px){.menu{top:90px}}
.silva-garland{position:absolute;top:0;left:0;right:0;height:38px;pointer-events:none;user-select:none;-webkit-user-select:none;background:url("${cord}") repeat-x 0 0/130px 26px}
.silva-bulb{position:absolute;top:7px;width:16px;height:24px;pointer-events:auto;transform-origin:50% 0}
.silva-bulb .glass{position:absolute;left:1px;top:5px;width:14px;height:17px;border-radius:55% 55% 48% 48%;border:1px solid rgba(255,255,255,.78);background:radial-gradient(circle at 35% 28%,#fff 0 7%,var(--c) 18%,rgba(255,170,60,.7) 58%,rgba(255,126,34,.18) 72%,transparent 74%);box-shadow:0 0 7px var(--c),0 0 15px var(--c),0 0 24px rgba(255,180,70,.24);mix-blend-mode:screen;animation:silva-flicker var(--t) ease-in-out var(--d) infinite}
.silva-bulb .glass:after{content:"";position:absolute;left:5px;top:6px;width:4px;height:7px;border-left:1px solid rgba(255,248,205,.9);border-right:1px solid rgba(255,214,126,.8);border-radius:50%;filter:drop-shadow(0 0 2px #fff)}
.silva-bulb .base{position:absolute;left:4px;top:20px;width:8px;height:4px;border-radius:1px 1px 2px 2px;background:linear-gradient(90deg,#9a8461,#e1d2af 35%,#7e6a50)}
.silva-bulb i{position:absolute;left:-10px;top:-5px;width:36px;height:36px;border-radius:50%;background:radial-gradient(circle,var(--c) 0,rgba(255,190,90,.25) 26%,transparent 68%);mix-blend-mode:screen;animation:silva-glow var(--t) ease-in-out var(--d) infinite}
.silva-bulb.sway{animation:silva-sway 1.8s ease-out}
@keyframes silva-glow{0%,100%{opacity:.2}45%{opacity:.6}60%{opacity:.45}75%{opacity:.55}}
@keyframes silva-flicker{0%,100%{opacity:.82}45%{opacity:1}60%{opacity:.93}75%{opacity:1}}
@keyframes silva-sway{0%,100%{transform:rotate(0)}12%{transform:rotate(16deg)}30%{transform:rotate(-11deg)}48%{transform:rotate(7deg)}66%{transform:rotate(-4deg)}82%{transform:rotate(2deg)}}
.silva-drift{position:absolute;left:0;top:0;overflow:visible;pointer-events:none;z-index:8;filter:drop-shadow(0 3px 4px rgba(40,60,95,.22))}
.silva-drift path{fill:url(#silva-snow);stroke:rgba(125,145,175,.35);stroke-width:.8}
.silva-ball{position:absolute;left:0;top:0;pointer-events:none;z-index:9;filter:drop-shadow(0 3px 3px rgba(40,60,95,.32))}
.silva-ball.air{position:fixed;z-index:1001}
.silva-ball img{position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;margin:0}
html.snow-over,html.snow-over *{cursor:grab!important}
html.snow-grab,html.snow-grab *{cursor:grabbing!important;user-select:none!important;-webkit-user-select:none!important}
.silva-snow{position:fixed;left:0;top:0;pointer-events:none;z-index:1000}
@media (prefers-reduced-motion:reduce){.silva-bulb i,.silva-bulb .glass,.silva-bulb.sway{animation:none}}`;
  document.head.appendChild(style);

  const defs = document.createElementNS(NS, 'svg');
  defs.setAttribute('aria-hidden', 'true'); defs.style.cssText = 'position:absolute;width:0;height:0';
  defs.innerHTML = '<linearGradient id="silva-snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#f6f9ff"/><stop offset="1" stop-color="#d3deef"/></linearGradient>';
  document.body.appendChild(defs);

  // Сугробы: динамическая сетка высот с плавной регенерацией.
  const drifts = new Map();
  function shape(el, w) {
    const R = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, 32), n = Math.ceil(w / 3), s = rand(0, 9);
    const base = [], targetH = [], up = [], down = [];
    for (let i = 0; i <= n; i++) {
      const x = i * w / n, e = Math.min(x, w - x);
      const y = HEAD + (e < R ? R - Math.sqrt(R * R - (R - e) ** 2) : 0);
      const h = (9 + 2.6 * Math.sin(x / 73 + s) + 1.5 * Math.sin(x / 29 + s * 3) + 8 * Math.exp(-(((x - 40) / 46) ** 2)) + 6 * Math.exp(-(((w - x - 55) / 60) ** 2))) * Math.min(1, Math.sqrt(e / 16));
      const bh = y - HEAD;
      base.push(bh); targetH.push(h);
      up.push(`${x.toFixed(1)} ${(y - h).toFixed(1)}`); down.unshift(`${x.toFixed(1)} ${(y + 2).toFixed(1)}`);
    }
    return { d: `M${up.join('L')}L${down.join('L')}Z`, base, targetH, n };
  }
  function renderDrift(d) {
    const up = [], down = [], top = [];
    for (let i = 0; i < d.curH.length; i++) {
      const x = i * d.w / d.n, y = HEAD + d.base[i];
      const h = d.curH[i];
      top.push(d.base[i] - h);
      up.push(`${x.toFixed(1)} ${(y - h).toFixed(1)}`); down.unshift(`${x.toFixed(1)} ${(y + 2).toFixed(1)}`);
    }
    d.top = top;
    d.svg.firstChild.setAttribute('d', `M${up.join('L')}L${down.join('L')}Z`);
  }
  // Высота поверхности сугроба относительно верхнего края карточки.
  function surface(d, x) {
    const t = d.top, p = clamp(x / d.w, 0, 1) * (t.length - 1), i = Math.min(t.length - 2, p | 0);
    return t[i] + (t[i + 1] - t[i]) * (p - i);
  }
  function sync() {
    for (const [el, d] of drifts) if (!el.isConnected) { d.svg.remove(); d.w = 0; drifts.delete(el); }
    for (const el of document.querySelectorAll(ANCHORS)) {
      const r = el.getBoundingClientRect(), w = el.offsetWidth;
      let d = drifts.get(el);
      if (w < 60) { if (d) { d.svg.style.display = 'none'; d.alpha = 0; } continue; }
      if (!d) {
        const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'silva-drift'); svg.setAttribute('aria-hidden', 'true');
        svg.appendChild(document.createElementNS(NS, 'path'));
        document.body.appendChild(svg); drifts.set(el, d = { svg, w: 0, curH: [], targetH: [], eatUntil: [], base: [], top: [], n: 0 });
      }
      if (d.w !== w) {
        const s = shape(el, w);
        d.w = w; d.n = s.n; d.base = s.base; d.targetH = s.targetH;
        d.curH = s.targetH.slice(); d.eatUntil = new Array(s.targetH.length).fill(0);
        d.svg.setAttribute('width', w); d.svg.setAttribute('height', HEAD + 40);
        renderDrift(d);
      }
      d.X = r.left + scrollX + (r.width - w) / 2; d.Y = r.top + scrollY;
      d.alpha = +getComputedStyle(el.closest('.reveal') || el).opacity;
      d.svg.style.display = '';
      d.svg.style.transform = `translate(${d.X}px,${d.Y - HEAD}px)`;
      d.svg.style.opacity = d.alpha;
    }
  }
  sync(); setInterval(sync, 250);

  // Гирлянда
  const host = document.querySelector('.topbar, header') || document.body;
  const garland = document.createElement('div'); garland.className = 'silva-garland'; garland.setAttribute('aria-hidden', 'true');
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
  host.appendChild(garland);
  const colors = ['#ffc44d', '#ff704d', '#91c66a', '#62a8ff'];
  let strung = -1;
  function string() {
    const n = Math.max(0, Math.floor((garland.offsetWidth - 24) / 65) + 1);
    if (n === strung) return; strung = n; garland.textContent = '';
    for (let i = 0; i < n; i++) {
      const b = garland.appendChild(document.createElement('span')); b.className = 'silva-bulb';
      b.style.cssText = `left:${i * 65 + 24}px;top:${7 + 9 * Math.sin(i * Math.PI / 2)}px;--c:${colors[i % colors.length]};--t:${(2.8 + i * .37 % 1.6).toFixed(2)}s;--d:${-(i * .7 % 3.6).toFixed(2)}s`;
      b.appendChild(document.createElement('i'));
      b.appendChild(Object.assign(document.createElement('span'), { className: 'glass' }));
      b.appendChild(Object.assign(document.createElement('span'), { className: 'base' }));
      b.addEventListener('pointerenter', () => b.classList.add('sway'));
      b.addEventListener('animationend', e => { if (e.animationName === 'silva-sway') b.classList.remove('sway'); });
    }
  }
  string();

  // Падающий снег и осколки: холст в координатах окна.
  const cv = document.createElement('canvas'); cv.className = 'silva-snow'; cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  const c = cv.getContext('2d');
  function sprite(size, draw) { const s = document.createElement('canvas'); s.width = s.height = size; draw(s.getContext('2d')); return s; }
  const flakeImg = sprite(32, x => {
    const g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, 'rgba(185,200,225,.95)'); g.addColorStop(.5, 'rgba(185,200,225,.55)'); g.addColorStop(1, 'rgba(185,200,225,0)');
    x.fillStyle = g; x.fillRect(0, 0, 32, 32);
  });
  const starImg = sprite(32, x => {
    x.translate(16, 16); x.lineCap = 'round';
    for (const [color, width] of [['#8ea8cf', 4], ['#fff', 1.8]]) {
      x.strokeStyle = color; x.lineWidth = width; x.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3, px = Math.cos(a), py = Math.sin(a);
        x.moveTo(0, 0); x.lineTo(px * 13, py * 13);
        for (const s of [-.8, .8]) { x.moveTo(px * 7, py * 7); x.lineTo(px * 7 + Math.cos(a + s) * 4, py * 7 + Math.sin(a + s) * 4); }
      }
      x.stroke();
    }
  });
  let W, H, flakes = [], bits = [];
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2); W = root.clientWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; c.setTransform(dpr, 0, 0, dpr, 0, 0);
    flakes = Array.from({ length: Math.min(90, W * H / 16000 | 0) }, (_, i) => ({ x: rand(0, W), y: rand(0, H), r: i % 9 ? rand(1.2, 2.8) : rand(5, 8), a: i % 9 ? rand(.5, .9) : rand(.2, .35), p: rand(0, 6.3) }));
  }
  resize(); addEventListener('resize', () => { resize(); sync(); string(); });

  // Снежки. Состояния: лежит/катится на сугробе (d), в руке (held), летит.
  const balls = [], held = new Map();
  function spawn(d, x, v) {
    const el = document.createElement('div'); el.className = 'silva-ball'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `<img alt="" src="${ball}"><img alt="" src="${grain}">`;
    document.body.appendChild(el);
    const b = { el, d, x, v, r: R0, rot: 0, idle: 0, X: 0, Y: 0, vx: 0, vy: 0, held: false, born: 0 };
    balls.push(b); place(b); return b;
  }
  function remove(b) { b.el.remove(); balls.splice(balls.indexOf(b), 1); }
  // Положение в координатах окна.
  const pos = b => b.d ? [b.d.X + b.x - scrollX, b.d.Y + surface(b.d, b.x) - b.r + 1 - scrollY] : [b.X, b.Y];
  function place(b) {
    let [x, y] = pos(b);
    if (b.d) { x += scrollX; y += scrollY; }
    const s = b.el.style, size = b.r * 2 * Math.min(1, .45 + b.born * 3);
    b.el.classList.toggle('air', !b.d);
    s.width = s.height = size + 'px'; s.transform = `translate(${x - size / 2}px,${y - size / 2}px)`;
    s.opacity = b.d ? b.d.alpha : 1;
    b.el.lastChild.style.transform = `rotate(${b.rot}rad)`;
  }
  function detach(b) { [b.X, b.Y] = pos(b); b.d = null; }
  const at = (x, y) => balls.find(b => { const p = pos(b); return (!b.d || b.d.alpha > .5) && Math.hypot(x - p[0], y - p[1]) <= b.r + 16; });

  let prev = null, travel = 0, spawned = 0, swallow = false;
  function move(e) {
    const now = e.timeStamp, x = e.clientX, y = e.clientY;
    const b = held.get(e.pointerId);
    if (b) {
      if (!e.buttons) return release(e.pointerId);
      b.tx = x; b.ty = y; b.trail.push([x, y, now]);
      while (b.trail.length > 2 && now - b.trail[0][2] > 90) b.trail.shift();
      return;
    }
    const last = prev; prev = { x, y, t: now, id: e.pointerId };
    if (!last || last.id !== e.pointerId || now - last.t > 120) return;
    const dx = x - last.x, dy = y - last.y, dist = Math.hypot(dx, dy), dt = Math.max(8, now - last.t) / 1000;
    if (!dist) return;

    // Толчок: проверяем весь отрезок пути, чтобы быстрый курсор не проскакивал сквозь снежок.
    let touched = false;
    for (const s of balls) {
      if (!s.d || s.d.alpha < .5) continue;
      const [bx, by] = pos(s), k = clamp(((bx - last.x) * dx + (by - last.y) * dy) / (dist * dist), 0, 1);
      if (Math.hypot(bx - last.x - dx * k, by - last.y - dy * k) > s.r + 7) continue;
      touched = true;
      if (dist / dt < 140) continue; // медленно подведённый курсор не толкает: снежок можно схватить
      const dir = Math.abs(dx) > 1 ? Math.sign(dx) : Math.sign(bx - x) || 1;
      s.v = dir * clamp(Math.abs(dx) / dt * .7, 110, 460); s.idle = 0;
    }
    root.classList.toggle('snow-over', !!at(x, y));
    if (touched || e.pointerType === 'mouse' && e.buttons) return;

    // Новый снежок: только если курсор ведут прямо по сугробу.
    for (const d of drifts.values()) {
      const lx = x + scrollX - d.X, ly = y + scrollY - d.Y;
      if (d.alpha < .5 || lx < 8 || lx > d.w - 8 || ly < surface(d, lx) - 18 || ly > surface(d, lx) + 20) continue;
      travel += dist;
      if (travel < 18 || now - spawned < 650) return;
      if (balls.length >= MAXB) {
        const old = balls.find(s => s.d && s.idle > 3); if (!old) return; remove(old);
      }
      const dir = Math.sign(dx) || 1;
      spawn(d, clamp(lx + dir * 24, 10, d.w - 10), dir * clamp(Math.abs(dx) / dt * .35, 45, 170));
      travel = 0; spawned = now; return;
    }
    travel = 0;
  }
  addEventListener('pointermove', move, { passive: true });

  // Схватить можно только сам снежок. Клики по остальной странице не перехватываются.
  addEventListener('pointerdown', e => {
    swallow = false;
    if (e.button) return;
    const b = at(e.clientX, e.clientY);
    if (!b || b.held) return;
    e.preventDefault(); e.stopPropagation();
    detach(b); b.held = true; swallow = true;
    b.tx = e.clientX; b.ty = e.clientY; b.trail = [[e.clientX, e.clientY, e.timeStamp]];
    held.set(e.pointerId, b); root.classList.add('snow-grab');
  }, true);
  addEventListener('click', e => { if (swallow) { swallow = false; e.preventDefault(); e.stopPropagation(); } }, true);
  function release(id, t) {
    const b = held.get(id); if (!b) return;
    held.delete(id); b.held = false;
    const a = b.trail[0], z = b.trail[b.trail.length - 1];
    // Если перед отпусканием курсор остановился, броска нет: снежок просто падает.
    const dt = t && t - z[2] > 90 ? 0 : (z[2] - a[2]) / 1000;
    b.vx = dt > .005 ? clamp((z[0] - a[0]) / dt, -2200, 2200) : 0;
    b.vy = dt > .005 ? clamp((z[1] - a[1]) / dt, -2200, 2200) : 0;
    if (!held.size) root.classList.remove('snow-grab');
  }
  addEventListener('pointerup', e => release(e.pointerId, e.timeStamp), true);
  addEventListener('pointercancel', e => release(e.pointerId), true);
  addEventListener('blur', () => { for (const id of [...held.keys()]) release(id); });
  addEventListener('touchstart', e => { const t = e.changedTouches[0]; if (at(t.clientX, t.clientY)) e.preventDefault(); }, { passive: false });

  function burst(x, r) {
    for (let j = 0, n = 10 + r / 2 | 0; j < n; j++) bits.push({ x, y: H - 6, vx: rand(-230, 230), vy: rand(-430, -100), s: rand(7, 9 + r / 2), a: rand(0, 6.3), w: rand(-7, 7), life: rand(.6, 1.1) });
  }
  function eatDrift(d, x, b, dt, now) {
    if (!d.curH || !d.curH.length) return;
    let changed = false, collected = 0;
    for (let i = 0; i < d.curH.length; i++) {
      const px = i * d.w / d.n, dist = Math.abs(px - x);
      if (dist > b.r + 10) continue;
      const weight = Math.exp(-((dist / Math.max(8, b.r * .75)) ** 2));
      const ate = Math.min(d.curH[i], 7.5 * dt * weight);
      if (ate > .001) {
        d.curH[i] = Math.max(0, d.curH[i] - ate);
        d.eatUntil[i] = now + 2400;
        collected += ate;
        changed = true;
      }
    }
    if (changed) {
      b.r = Math.min(RMAX, b.r + collected * .28);
      renderDrift(d);
    }
  }
  function eatHeld(b, dt, now) {
    if (!b.held) return;
    for (const d of drifts.values()) {
      if (!d.w || d.alpha < .5) continue;
      const lx = b.X - d.X + scrollX;
      if (lx < 0 || lx > d.w) continue;
      const sy = d.Y + surface(d, lx) - scrollY;
      if (Math.abs(b.Y - sy) <= b.r + 14) eatDrift(d, lx, b, dt, now);
    }
  }
  function regenerateDrifts(dt, now) {
    for (const d of drifts.values()) {
      if (!d.curH || !d.curH.length) continue;
      let changed = false;
      for (let i = 0; i < d.curH.length; i++) {
        if (now < d.eatUntil[i]) continue;
        const next = d.curH[i] + (d.targetH[i] - d.curH[i]) * (1 - Math.exp(-dt * 1.15));
        if (Math.abs(next - d.curH[i]) > .01) {
          d.curH[i] = next;
          changed = true;
        } else if (d.curH[i] !== d.targetH[i]) {
          d.curH[i] = d.targetH[i];
          changed = true;
        }
      }
      if (changed) renderDrift(d);
    }
  }
  function step(b, dt) {
    b.born += dt;
    if (b.held) {
      const k = 1 - Math.exp(-dt * 30), dx = (b.tx - b.X) * k;
      b.X += dx; b.Y += (b.ty - b.Y) * k; b.rot += dx / b.r;
      eatHeld(b, dt, performance.now());
    } else if (b.d) {
      // Карточка исчезла или скрыта: снежок убираем вместе с сугробом.
      if (!b.d.w || !b.d.alpha) return remove(b);
      const dx = b.v * dt;
      b.x += dx; b.rot += dx / b.r; b.v *= Math.exp(-dt * 1.8);
      b.r = Math.min(RMAX, Math.sqrt(b.r * b.r + Math.abs(dx) * .9));
      eatDrift(b.d, b.x, b, dt, performance.now());
      if (b.x < 2 || b.x > b.d.w - 2) {
        const v = b.v; detach(b); b.vx = Math.sign(v || 1) * Math.max(80, Math.abs(v)); b.vy = 0;
      } else if (Math.abs(b.v) < 6) { b.v = 0; b.idle += dt; if (b.idle > MELT) return remove(b); }
      else b.idle = 0;
    } else {
      b.vy += G * dt; b.X += b.vx * dt; b.Y += b.vy * dt; b.rot += b.vx * dt / b.r;
      if (b.X < b.r && b.vx < 0 || b.X > W - b.r && b.vx > 0) b.vx *= -.55;
      if (b.vy >= 0) {
        for (const d of drifts.values()) {
          if (!d.w || d.alpha < .5) continue;
          const lx = b.X - d.X + scrollX;
          if (lx < 2 || lx > d.w - 2) continue;
          const sy = d.Y + surface(d, lx) - scrollY;
          if (b.Y + b.r >= sy && b.Y - b.r < sy) {
            b.d = d; b.x = clamp(lx, 2, d.w - 2); b.v = b.vx * .28; b.vx = 0; b.vy = 0; b.idle = 0;
            break;
          }
        }
      }
      if (b.Y >= H - b.r) { burst(clamp(b.X, 0, W), b.r); return remove(b); }
    }
    place(b);
  }

  let last = performance.now();
  function frame(ms) {
    const dt = clamp((ms - last) / 1000, .001, .033); last = ms;
    regenerateDrifts(dt, ms);
    for (let i = balls.length - 1; i >= 0; i--) step(balls[i], dt);
    c.clearRect(0, 0, W, H);
    if (!calm.matches) for (const f of flakes) {
      f.y += (10 + f.r * 8) * dt; f.x += Math.sin(ms / 1600 + f.p) * 8 * dt;
      if (f.y > H + 10) { f.y = -10; f.x = rand(0, W); }
      c.globalAlpha = f.a; c.drawImage(flakeImg, f.x - f.r * 1.5, f.y - f.r * 1.5, f.r * 3, f.r * 3);
    }
    bits = bits.filter(p => {
      p.life -= dt; if (p.life <= 0) return false;
      p.vy += G * .5 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.w * dt;
      c.save(); c.globalAlpha = Math.min(1, p.life * 3); c.translate(p.x, p.y); c.rotate(p.a); c.drawImage(starImg, -p.s / 2, -p.s / 2, p.s, p.s); c.restore();
      return true;
    });
    c.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
