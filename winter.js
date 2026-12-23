(() => {
  const ENABLED = true; // общий выключатель зимы для всех сайтов Silva
  if (!ENABLED || window.__snow) return; window.__snow = 1;
  const ANCHORS = '[data-snow], .mac-lid-front, .app-card, .card, .install-card, .shot, .xcmp, .stats-grid, .steps, .ipf, .site-footer, body > footer';
  // Нажатие на эти элементы всегда остаётся обычным кликом.
  const BUSY = 'a, button, input, textarea, select, option, label, summary, video, audio, iframe, [role="button"], [onclick], [contenteditable]';
  const MAXB = 3, R0 = 7, RMAX = 13, G = 1800, HEAD = 34;
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)');
  const rand = (a, b) => a + Math.random() * (b - a);
  const NS = 'http://www.w3.org/2000/svg';

  const cord = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='16'%3E%3Cpath d='M0 2Q48 22 96 2' fill='none' stroke='%2323302a' stroke-width='1.6'/%3E%3C/svg%3E\")";
  const style = document.createElement('style');
  style.textContent = `body{isolation:isolate}
.topbar{padding-top:23px}html{scroll-padding-top:79px}.section{scroll-margin-top:79px}
.site-footer{position:relative;padding-bottom:calc(64px + env(safe-area-inset-bottom,0px))}
@media (max-width:760px){.menu{top:79px}}
.silva-garland{position:absolute;top:0;left:0;right:0;height:34px;pointer-events:none;background:${cord} repeat-x 0 0/96px 16px}
.silva-bulb{position:absolute;top:8px;width:14px;height:24px;pointer-events:auto;transform-origin:top center}
.silva-bulb::before{content:"";position:absolute;top:0;left:4px;width:6px;height:7px;border-radius:2px 2px 1px 1px;background:repeating-linear-gradient(#59635c 0 1px,#2b342f 1px 3px)}
.silva-bulb::after{content:"";position:absolute;top:6px;left:2px;width:10px;height:15px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;background:radial-gradient(circle at 35% 30%,#fff 0 8%,var(--l) 32%,var(--c) 75%);box-shadow:inset 0 -2px 3px rgba(0,0,0,.18)}
.silva-bulb i{position:absolute;left:-11px;top:-4px;width:36px;height:36px;border-radius:50%;background:radial-gradient(circle,var(--c) 0,transparent 68%);opacity:.45;animation:silva-glow 3.6s ease-in-out infinite;will-change:opacity,transform}
.silva-bulb.sway{animation:silva-sway 1.8s ease-out}
@keyframes silva-glow{0%,100%{opacity:.25;transform:scale(.85)}50%{opacity:.6;transform:scale(1.1)}}
@keyframes silva-sway{0%,100%{transform:rotate(0)}12%{transform:rotate(17deg)}30%{transform:rotate(-12deg)}48%{transform:rotate(8deg)}66%{transform:rotate(-4deg)}82%{transform:rotate(2deg)}}
.silva-drift{position:absolute;left:0;top:0;overflow:visible;pointer-events:none;z-index:8;filter:drop-shadow(0 3px 4px rgba(40,60,95,.22))}
.silva-drift path{fill:url(#silva-snow);stroke:rgba(125,145,175,.35);stroke-width:.8;pointer-events:visiblePainted;cursor:grab;touch-action:none}
html.snow-grab,html.snow-grab *{cursor:grabbing!important;user-select:none!important;-webkit-user-select:none!important}
.silva-snow{position:fixed;left:0;top:0;pointer-events:none}
@media (prefers-reduced-motion:reduce){.silva-bulb i,.silva-bulb.sway{animation:none}}`;
  document.head.appendChild(style);

  const defs = document.createElementNS(NS, 'svg');
  defs.setAttribute('aria-hidden', 'true'); defs.style.cssText = 'position:absolute;width:0;height:0';
  defs.innerHTML = '<linearGradient id="silva-snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#f6f9ff"/><stop offset="1" stop-color="#d3deef"/></linearGradient>';
  document.body.appendChild(defs);

  // Сугробы: неподвижный SVG, пересчитывается только при изменении размеров.
  const drifts = new Map();
  function shape(el, w) {
    const R = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, 32), n = Math.ceil(w / 8), s = rand(0, 9);
    const up = [], down = [];
    for (let i = 0; i <= n; i++) {
      const x = i * w / n, e = Math.min(x, w - x);
      const y = HEAD + (e < R ? R - Math.sqrt(R * R - (R - e) ** 2) : 0);
      const h = (9 + 2.6 * Math.sin(x / 73 + s) + 1.5 * Math.sin(x / 29 + s * 3) + 8 * Math.exp(-(((x - 40) / 46) ** 2)) + 6 * Math.exp(-(((w - x - 55) / 60) ** 2))) * Math.min(1, Math.sqrt(e / 16));
      up.push(`${x.toFixed(1)} ${(y - h).toFixed(1)}`); down.unshift(`${x.toFixed(1)} ${(y + 2).toFixed(1)}`);
    }
    return `M${up.join('L')}L${down.join('L')}Z`;
  }
  function sync() {
    for (const [el, d] of drifts) if (!el.isConnected) { d.svg.remove(); drifts.delete(el); }
    for (const el of document.querySelectorAll(ANCHORS)) {
      const r = el.getBoundingClientRect(), w = el.offsetWidth;
      let d = drifts.get(el);
      if (w < 60) { if (d) d.svg.style.display = 'none'; continue; }
      if (!d) {
        const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'silva-drift'); svg.setAttribute('aria-hidden', 'true');
        svg.appendChild(document.createElementNS(NS, 'path'));
        document.body.appendChild(svg); drifts.set(el, d = { svg, w: 0 });
      }
      if (d.w !== w) { d.w = w; d.svg.setAttribute('width', w); d.svg.setAttribute('height', HEAD + 40); d.svg.firstChild.setAttribute('d', shape(el, w)); }
      d.svg.style.display = '';
      d.svg.style.transform = `translate(${r.left + scrollX + (r.width - w) / 2}px,${r.top + scrollY - HEAD}px)`;
      d.svg.style.opacity = getComputedStyle(el.closest('.reveal') || el).opacity;
    }
  }
  sync(); setInterval(sync, 250); addEventListener('resize', sync);

  // Гирлянда
  const host = document.querySelector('.topbar, header') || document.body;
  const garland = document.createElement('div'); garland.className = 'silva-garland'; garland.setAttribute('aria-hidden', 'true');
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
  host.appendChild(garland);
  const colors = [['#ffad33', '#ffe3a3'], ['#e8483f', '#ffb3a8'], ['#3fae6a', '#bdf0cc'], ['#4a8fe0', '#c2defc']];
  function string() {
    garland.textContent = '';
    for (let i = 0, n = Math.floor(garland.offsetWidth / 48); i < n; i++) {
      const b = garland.appendChild(document.createElement('span')); b.className = 'silva-bulb';
      b.style.cssText = `left:${i * 48 + 17}px;--c:${colors[i % 4][0]};--l:${colors[i % 4][1]}`;
      b.appendChild(document.createElement('i')).style.animationDelay = `${-(i * .7 % 3.6)}s`;
      b.addEventListener('pointerenter', () => b.classList.add('sway'));
      b.addEventListener('animationend', e => { if (e.animationName === 'silva-sway') b.classList.remove('sway'); });
    }
  }
  string();

  // Снег и снежки: один холст в координатах окна, прокрутка на них не влияет.
  const cv = document.createElement('canvas'); cv.className = 'silva-snow'; cv.setAttribute('aria-hidden', 'true'); cv.style.zIndex = 1000;
  document.body.appendChild(cv);
  const c = cv.getContext('2d');
  // Спрайты рисуются один раз, поэтому в кадре нет дорогих теней и градиентов.
  function sprite(size, draw) { const s = document.createElement('canvas'); s.width = s.height = size; draw(s.getContext('2d')); return s; }
  const ballImg = sprite(96, x => {
    const g = x.createRadialGradient(36, 32, 4, 48, 46, 34); g.addColorStop(0, '#fff'); g.addColorStop(.6, '#f3f7fe'); g.addColorStop(1, '#c6d5ec');
    x.shadowColor = 'rgba(40,60,95,.35)'; x.shadowBlur = 12; x.shadowOffsetY = 6; x.fillStyle = g; x.beginPath(); x.arc(48, 46, 32, 0, 6.2832); x.fill();
  });
  const flakeImg = sprite(32, x => {
    const g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, 'rgba(185,200,225,.95)'); g.addColorStop(.5, 'rgba(185,200,225,.55)'); g.addColorStop(1, 'rgba(185,200,225,0)');
    x.fillStyle = g; x.fillRect(0, 0, 32, 32);
  });
  let W, H, flakes;
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2); W = root.clientWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; c.setTransform(dpr, 0, 0, dpr, 0, 0);
    flakes = Array.from({ length: Math.min(90, W * H / 16000 | 0) }, (_, i) => ({ x: rand(0, W), y: rand(0, H), r: i % 9 ? rand(1.2, 2.8) : rand(5, 8), a: i % 9 ? rand(.5, .9) : rand(.2, .35), p: rand(0, 6.3) }));
  }
  resize(); addEventListener('resize', () => { resize(); string(); });

  const balls = [], held = new Map(); let bits = [];
  const onDrift = t => !!(t.closest && t.closest('.silva-drift'));
  const hasText = t => [...t.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
  addEventListener('pointerdown', e => {
    const t = e.target, drift = onDrift(t);
    if (e.button || balls.length >= MAXB || e.clientX >= W) return;
    // Пальцем лепим только из сугроба, чтобы фон по-прежнему прокручивался.
    if (!drift && (e.pointerType === 'touch' || t.closest(BUSY) || hasText(t))) return;
    e.preventDefault();
    const b = { x: e.clientX, y: e.clientY, tx: e.clientX, ty: e.clientY, r: R0, vx: 0, vy: 0, drift };
    balls.push(b); held.set(e.pointerId, b); root.classList.add('snow-grab');
  }, true);
  addEventListener('pointermove', e => {
    const b = held.get(e.pointerId); if (!b) return;
    b.tx = e.clientX; b.ty = e.clientY; b.drift = onDrift(document.elementFromPoint(e.clientX, e.clientY) || root);
  }, { passive: true });
  function release(id) { held.delete(id); if (!held.size) root.classList.remove('snow-grab'); }
  addEventListener('pointerup', e => release(e.pointerId), true);
  addEventListener('pointercancel', e => release(e.pointerId), true);
  addEventListener('blur', () => { for (const id of [...held.keys()]) release(id); });
  addEventListener('touchstart', e => { if (onDrift(e.target)) e.preventDefault(); }, { passive: false });

  let last = performance.now();
  function frame(ms) {
    const dt = Math.max(.001, Math.min(.033, (ms - last) / 1000)); last = ms;
    c.clearRect(0, 0, W, H);
    if (!calm.matches) for (const f of flakes) {
      f.y += (10 + f.r * 8) * dt; f.x += Math.sin(ms / 1600 + f.p) * 8 * dt;
      if (f.y > H + 10) { f.y = -10; f.x = rand(0, W); }
      c.globalAlpha = f.a; c.drawImage(flakeImg, f.x - f.r * 1.5, f.y - f.r * 1.5, f.r * 3, f.r * 3);
    }
    c.globalAlpha = 1;
    const active = new Set(held.values());
    for (let i = balls.length - 1; i >= 0; i--) {
      const b = balls[i];
      if (active.has(b)) {
        const k = 1 - Math.exp(-dt * 22), dx = (b.tx - b.x) * k, dy = (b.ty - b.y) * k;
        b.x += dx; b.y += dy;
        b.vx += (dx / dt - b.vx) * .3; b.vy += (dy / dt - b.vy) * .3;
        if (b.drift) b.r = Math.min(RMAX, b.r + Math.hypot(dx, dy) * .03);
      } else {
        b.vx = Math.max(-1800, Math.min(1800, b.vx)); b.vy = Math.max(-1800, Math.min(1800, b.vy)) + G * dt;
        b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.y >= H - b.r) {
          for (let j = 0, n = 10 + (Math.random() * 3 | 0); j < n; j++) bits.push({ x: b.x, y: H - 3, vx: rand(-160, 160), vy: rand(-320, -90), r: rand(1.8, 3.6), life: rand(.45, .8) });
          balls.splice(i, 1); continue;
        }
        if (b.x < -60 || b.x > W + 60) { balls.splice(i, 1); continue; }
      }
      const s = b.r * 3; c.drawImage(ballImg, b.x - s / 2, b.y - s * 46 / 96, s, s);
    }
    bits = bits.filter(p => {
      p.life -= dt; if (p.life <= 0) return false;
      p.vy += G * .6 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      c.globalAlpha = Math.min(1, p.life * 3); c.drawImage(ballImg, p.x - p.r * 1.5, p.y - p.r * 1.5, p.r * 3, p.r * 3);
      c.globalAlpha = 1; return true;
    });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
