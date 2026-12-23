(() => {
  'use strict';

  if (window.__silvaWinter) return;
  window.__silvaWinter = true;

  const SELECTOR = '[data-snow], .mac-lid-front, .app-card, .card, .install-card, .shot, .xcmp, .stats-grid, .steps, .ipf, .site-footer, body > footer';
  const GARLAND_URL = 'https://silvaquieta.com/garland.svg';
  const MAX_BALLS = 5;
  const REGEN_DELAY = 2500;
  const NS = 'http://www.w3.org/2000/svg';
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const rand = (min, max) => min + Math.random() * (max - min);

  const style = document.createElement('style');
  style.textContent = `
    .silva-winter-garland {
      position: absolute;
      z-index: 1200;
      top: -1px;
      left: 50%;
      width: min(920px, 96vw);
      height: 54px;
      transform: translateX(-50%);
      pointer-events: none;
      user-select: none;
      -webkit-user-select: none;
      overflow: hidden;
    }
    .silva-winter-garland img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      display: block;
      pointer-events: none;
      user-select: none;
      filter: drop-shadow(0 0 5px rgba(255, 219, 134, .74))
              drop-shadow(0 2px 7px rgba(255, 176, 82, .22));
      transform-origin: 50% 0;
      animation: silva-garland-glow 2.8s ease-in-out infinite;
    }
    .silva-winter-garland:hover img {
      animation: silva-garland-sway 1.8s ease-out,
                 silva-garland-glow 2.8s ease-in-out .15s infinite;
    }
    @keyframes silva-garland-glow {
      0%, 100% { opacity: .82; filter: drop-shadow(0 0 4px rgba(255, 219, 134, .62)); }
      45% { opacity: 1; filter: drop-shadow(0 0 10px rgba(255, 219, 134, .92)); }
      68% { opacity: .9; filter: drop-shadow(0 0 6px rgba(255, 190, 96, .72)); }
    }
    @keyframes silva-garland-sway {
      0%, 100% { transform: rotate(0deg); }
      20% { transform: rotate(.55deg) translateY(1px); }
      45% { transform: rotate(-.4deg); }
      70% { transform: rotate(.24deg); }
      88% { transform: rotate(-.1deg); }
    }
    .silva-drift {
      position: absolute;
      z-index: 1190;
      left: 0;
      top: 0;
      overflow: visible;
      pointer-events: none;
      filter: drop-shadow(0 5px 7px rgba(76, 105, 142, .16));
    }
    .silva-drift path {
      stroke: rgba(139, 161, 193, .24);
      stroke-width: .8;
      stroke-linejoin: round;
      fill: url(#silva-snow-fill);
    }
    .silva-snow-canvas {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 1180;
      pointer-events: none;
    }
    .silva-snowball {
      position: absolute;
      z-index: 1195;
      border-radius: 50%;
      pointer-events: none;
      background:
        radial-gradient(circle at 32% 25%, #fff 0 9%, #f5f9ff 28%, #dfe8f5 62%, #b9c8dc 100%);
      box-shadow:
        inset -3px -4px 7px rgba(122, 145, 176, .24),
        inset 2px 2px 4px rgba(255, 255, 255, .95),
        0 4px 7px rgba(72, 96, 128, .22);
    }
    .silva-snowball::after {
      content: "";
      position: absolute;
      left: 17%;
      top: 18%;
      width: 24%;
      height: 18%;
      border-radius: 50%;
      background: rgba(255, 255, 255, .92);
      filter: blur(.4px);
    }
    @media (prefers-reduced-motion: reduce) {
      .silva-winter-garland img,
      .silva-winter-garland:hover img {
        animation: none;
      }
    }
  `;
  document.head.appendChild(style);

  const host = document.querySelector('.topbar, header') || document.body;
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
  const garland = document.createElement('div');
  garland.className = 'silva-winter-garland';
  garland.setAttribute('aria-hidden', 'true');
  const garlandImage = document.createElement('img');
  garlandImage.src = GARLAND_URL;
  garlandImage.alt = '';
  garlandImage.draggable = false;
  garland.appendChild(garlandImage);
  host.insertBefore(garland, host.firstChild);

  const defs = document.createElementNS(NS, 'svg');
  defs.setAttribute('aria-hidden', 'true');
  defs.style.cssText = 'position:absolute;width:0;height:0';
  defs.innerHTML = `
    <defs>
      <linearGradient id="silva-snow-fill" x1="0" y1="0" x2=".2" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset=".48" stop-color="#f8fbff"/>
        <stop offset="1" stop-color="#cad8ea"/>
      </linearGradient>
    </defs>`;
  document.body.appendChild(defs);

  const canvas = document.createElement('canvas');
  canvas.className = 'silva-snow-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let flakes = [];

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    width = document.documentElement.clientWidth;
    height = innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = reducedMotion.matches ? 0 : clamp(Math.floor(width * height / 18000), 18, 85);
    flakes = Array.from({ length: count }, () => ({
      x: rand(0, width),
      y: rand(0, height),
      r: rand(.8, 2.8),
      speed: rand(8, 28),
      phase: rand(0, Math.PI * 2),
      alpha: rand(.32, .85)
    }));
  }

  const drifts = new Map();
  const balls = [];
  const held = new Map();

  function createDrift(el) {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'silva-drift');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(NS, 'path');
    svg.appendChild(path);
    document.body.appendChild(svg);
    return { el, svg, path, width: 0, height: 42, samples: 0, base: [], target: [], cur: [], eatenAt: [], rect: null };
  }

  function buildDrift(d) {
    d.width = d.el.offsetWidth;
    d.samples = Math.ceil(d.width / 5);
    d.target = [];
    d.base = [];
    d.cur = [];
    d.eatenAt = [];
    for (let i = 0; i <= d.samples; i++) {
      const x = i * d.width / d.samples;
      const h =
        8 +
        5 * Math.exp(-Math.pow((x - d.width * .32) / Math.max(28, d.width * .13), 2)) +
        4 * Math.exp(-Math.pow((x - d.width * .72) / Math.max(36, d.width * .16), 2)) +
        1.8 * Math.sin(x / 37 + d.width * .01);
      d.target.push(clamp(h, 6, 18));
      d.base.push(24);
      d.cur.push(d.target[i]);
      d.eatenAt.push(0);
    }
  }

  function renderDrift(d) {
    const top = [];
    const topPoints = [];
    const bottomPoints = [];
    for (let i = 0; i <= d.samples; i++) {
      const x = i * d.width / d.samples;
      const y = d.base[i] - d.cur[i];
      top.push(y);
      topPoints.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      bottomPoints.unshift(`${x.toFixed(1)},${(d.base[i] + 10).toFixed(1)}`);
    }
    d.top = top;
    d.path.setAttribute('d', `M${topPoints.join(' L')} L${bottomPoints.join(' L')} Z`);
  }

  function syncDrifts() {
    for (const el of document.querySelectorAll(SELECTOR)) {
      if (el.offsetWidth < 60 || el.offsetHeight < 10) continue;
      let d = drifts.get(el);
      if (!d) {
        d = createDrift(el);
        drifts.set(el, d);
      }
      if (d.width !== el.offsetWidth) buildDrift(d);
      d.rect = el.getBoundingClientRect();
      d.svg.setAttribute('width', d.width);
      d.svg.setAttribute('height', d.height);
      d.svg.style.transform = `translate(${d.rect.left + scrollX}px,${d.rect.top + scrollY - 24}px)`;
      d.svg.style.opacity = getComputedStyle(el).opacity || 1;
      renderDrift(d);
    }
    for (const [el, d] of drifts) {
      if (!el.isConnected) {
        d.svg.remove();
        drifts.delete(el);
      }
    }
  }

  syncDrifts();

  function surface(d, localX) {
    if (!d.cur || !d.cur.length) return d.rect.top - 12;
    const p = clamp(localX / d.width, 0, 1) * d.samples;
    const i = clamp(Math.floor(p), 0, d.samples - 1);
    const h = d.cur[i] + (d.cur[i + 1] - d.cur[i]) * (p - i);
    return d.rect.top - h;
  }

  function eatDrift(d, localX, radius, amount, now) {
    let changed = false;
    for (let i = 0; i <= d.samples; i++) {
      const x = i * d.width / d.samples;
      const distance = Math.abs(x - localX);
      if (distance > radius + 12) continue;
      const weight = Math.exp(-Math.pow(distance / Math.max(8, radius * .72), 2));
      const reduction = Math.min(d.cur[i], amount * weight);
      if (reduction > .05) {
        d.cur[i] = Math.max(0, d.cur[i] - reduction);
        d.eatenAt[i] = now + REGEN_DELAY;
        changed = true;
      }
    }
    if (changed) renderDrift(d);
  }

  function regenerate(now, dt) {
    for (const d of drifts.values()) {
      let changed = false;
      for (let i = 0; i <= d.samples; i++) {
        if (now < d.eatenAt[i]) continue;
        const next = d.cur[i] + (d.target[i] - d.cur[i]) * (1 - Math.exp(-dt * 1.05));
        if (Math.abs(next - d.cur[i]) > .01) {
          d.cur[i] = next;
          changed = true;
        }
      }
      if (changed) renderDrift(d);
    }
  }

  function removeBall(ball) {
    ball.el.remove();
    const index = balls.indexOf(ball);
    if (index >= 0) balls.splice(index, 1);
  }

  function spawnBall(d, localX, velocity) {
    if (balls.length >= MAX_BALLS) {
      const removable = balls.find(b => b.mode !== 'held');
      if (removable) removeBall(removable);
      else return null;
    }
    const el = document.createElement('div');
    el.className = 'silva-snowball';
    el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);
    const ball = {
      el,
      mode: 'drift',
      d,
      x: clamp(localX, 8, d.width - 8),
      vx: velocity,
      vy: 0,
      px: 0,
      py: 0,
      radius: 9,
      idle: 0,
      held: false,
      trail: []
    };
    balls.push(ball);
    placeBall(ball);
    return ball;
  }

  function driftPosition(ball) {
    const rect = ball.d.rect;
    const sx = rect.left + ball.x;
    const sy = surface(ball.d, ball.x) - ball.radius;
    return [sx, sy];
  }

  function placeBall(ball) {
    let x;
    let y;
    if (ball.mode === 'drift') {
      [x, y] = driftPosition(ball);
    } else {
      x = ball.px;
      y = ball.py;
    }
    const size = ball.radius * 2;
    ball.el.style.width = size + 'px';
    ball.el.style.height = size + 'px';
    ball.el.style.left = '0';
    ball.el.style.top = '0';
    ball.el.style.transform = `translate(${x - ball.radius}px,${y - ball.radius}px)`;
  }

  function pointOverBall(x, y) {
    for (let i = balls.length - 1; i >= 0; i--) {
      const ball = balls[i];
      let bx;
      let by;
      if (ball.mode === 'drift') [bx, by] = driftPosition(ball);
      else { bx = ball.px; by = ball.py; }
      if (Math.hypot(x - bx, y - by) <= ball.radius + 12) return ball;
    }
    return null;
  }

  let previousMove = null;
  let spawnedAt = 0;
  let travel = 0;

  function localPointOnDrift(d, x, y) {
    if (!d.rect) return null;
    const lx = x - d.rect.left;
    const ly = y - d.rect.top;
    if (lx < 8 || lx > d.width - 8) return null;
    const topY = surface(d, lx);
    if (ly < topY - d.rect.top - 16 || ly > topY - d.rect.top + 22) return null;
    return lx;
  }

  addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' && event.buttons === 0) return;
    const ball = held.get(event.pointerId);
    if (ball) {
      ball.px = event.clientX;
      ball.py = event.clientY;
      ball.trail.push([event.clientX, event.clientY, event.timeStamp]);
      while (ball.trail.length > 2 && event.timeStamp - ball.trail[0][2] > 100) ball.trail.shift();
      eatHeldBall(ball, event.timeStamp);
      return;
    }

    if (!previousMove || previousMove.id !== event.pointerId) {
      previousMove = { x: event.clientX, y: event.clientY, t: event.timeStamp, id: event.pointerId };
      return;
    }
    const dx = event.clientX - previousMove.x;
    const dy = event.clientY - previousMove.y;
    const distance = Math.hypot(dx, dy);
    const dt = Math.max(8, event.timeStamp - previousMove.t) / 1000;
    previousMove = { x: event.clientX, y: event.clientY, t: event.timeStamp, id: event.pointerId };
    if (distance < 1) return;

    for (const b of balls) {
      if (b.mode !== 'drift') continue;
      const [bx, by] = driftPosition(b);
      const distToBall = Math.hypot(event.clientX - bx, event.clientY - by);
      if (distToBall <= b.radius + 18 && distance / dt > 170) {
        b.vx = clamp(dx / dt * .58, -460, 460);
        b.idle = 0;
      }
    }

    for (const d of drifts.values()) {
      const lx = localPointOnDrift(d, event.clientX, event.clientY);
      if (lx === null) continue;
      travel += distance;
      if (travel < 22 || event.timeStamp - spawnedAt < 520) break;
      if (pointOverBall(event.clientX, event.clientY)) break;
      const speed = clamp(distance / dt * .32, 50, 180);
      spawnBall(d, lx, Math.sign(dx || 1) * speed);
      travel = 0;
      spawnedAt = event.timeStamp;
      break;
    }
  }, { passive: true });

  addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    const ball = pointOverBall(event.clientX, event.clientY);
    if (!ball) return;
    event.preventDefault();
    event.stopPropagation();
    if (ball.mode === 'drift') {
      ball.mode = 'held';
      ball.held = true;
      ball.px = event.clientX;
      ball.py = event.clientY;
    }
    ball.trail = [[event.clientX, event.clientY, event.timeStamp]];
    held.set(event.pointerId, ball);
  }, true);

  function releaseBall(pointerId) {
    const ball = held.get(pointerId);
    if (!ball) return;
    held.delete(pointerId);
    ball.held = false;
    const trail = ball.trail;
    if (trail.length >= 2) {
      const first = trail[0];
      const last = trail[trail.length - 1];
      const seconds = Math.max(.02, (last[2] - first[2]) / 1000);
      ball.mode = 'air';
      ball.vx = clamp((last[0] - first[0]) / seconds, -1800, 1800);
      ball.vy = clamp((last[1] - first[1]) / seconds, -1800, 1800);
    } else {
      ball.mode = 'air';
      ball.vx = rand(-35, 35);
      ball.vy = rand(-120, -45);
    }
  }

  addEventListener('pointerup', event => releaseBall(event.pointerId), true);
  addEventListener('pointercancel', event => releaseBall(event.pointerId), true);
  addEventListener('blur', () => { for (const id of [...held.keys()]) releaseBall(id); });

  function eatHeldBall(ball, now) {
    for (const d of drifts.values()) {
      if (!d.rect) continue;
      const lx = ball.px - d.rect.left;
      if (lx < 0 || lx > d.width) continue;
      const surfaceY = surface(d, lx);
      if (Math.abs(ball.py - surfaceY) <= ball.radius + 16) {
        eatDrift(d, lx, ball.radius, 3.8 * .016, now);
      }
    }
  }

  let last = performance.now();

  function physics(now) {
    const dt = clamp((now - last) / 1000, .001, .033);
    last = now;

    regenerate(now, dt);

    for (let i = balls.length - 1; i >= 0; i--) {
      const ball = balls[i];
      if (ball.mode === 'held') {
        placeBall(ball);
        continue;
      }
      if (ball.mode === 'drift') {
        ball.x += ball.vx * dt;
        ball.idle += dt;
        ball.vx *= Math.exp(-1.2 * dt);
        eatDrift(ball.d, ball.x, ball.radius, 7.2 * dt, now);
        ball.radius = Math.min(22, ball.radius + Math.abs(ball.vx * dt) * .018);

        if (ball.x <= 5 || ball.x >= ball.d.width - 5) {
          ball.mode = 'air';
          ball.px = ball.d.rect.left + ball.x;
          ball.py = surface(ball.d, ball.x);
          ball.vx = Math.sign(ball.vx || 1) * 90;
          ball.vy = -35;
        } else if (Math.abs(ball.vx) < 5) {
          if (ball.idle > 20) removeBall(ball);
        }
        placeBall(ball);
      } else if (ball.mode === 'air') {
        ball.vy += 980 * dt;
        ball.px += ball.vx * dt;
        ball.py += ball.vy * dt;

        if (ball.px < ball.radius) { ball.px = ball.radius; ball.vx = Math.abs(ball.vx) * .55; }
        if (ball.px > width - ball.radius) { ball.px = width - ball.radius; ball.vx = -Math.abs(ball.vx) * .55; }

        if (ball.vy >= 0) {
          for (const d of drifts.values()) {
            if (!d.rect) continue;
            const lx = ball.px - d.rect.left;
            if (lx < 2 || lx > d.width - 2) continue;
            const sy = surface(d, lx) - ball.radius;
            if (ball.py + ball.radius >= sy && ball.py - ball.radius < sy) {
              ball.mode = 'drift';
              ball.d = d;
              ball.x = clamp(lx, 2, d.width - 2);
              ball.vx = ball.vx * .28;
              ball.vy = 0;
              ball.idle = 0;
              break;
            }
          }
        }
        if (ball.py >= height - ball.radius) removeBall(ball);
        else placeBall(ball);
      }
    }
  }

  function drawSnow(now, dt) {
    ctx.clearRect(0, 0, width, height);
    if (reducedMotion.matches) return;
    for (const flake of flakes) {
      flake.y += flake.speed * dt;
      flake.x += Math.sin(now / 1300 + flake.phase) * 5 * dt;
      if (flake.y > height + 8) {
        flake.y = -8;
        flake.x = rand(0, width);
      }
      ctx.globalAlpha = flake.alpha;
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      ctx.fillStyle = '#fff';
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function frame(now) {
    const dt = clamp((now - last) / 1000, .001, .033);
    physics(now);
    drawSnow(now, dt);
    requestAnimationFrame(frame);
  }

  resize();
  syncDrifts();
  addEventListener('resize', () => { resize(); syncDrifts(); });
  setInterval(syncDrifts, 400);
  requestAnimationFrame(frame);
})();
