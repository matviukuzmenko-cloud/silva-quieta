(() => {
const ENABLED = true;
if (!ENABLED || window.__snow) return;
window.__snow = 1;
const ANCHORS = '[data-snow], .mac-lid-front, .app-card, .card, .install-card, .shot, .xcmp, .stats-grid, .steps, .ipf, .site-footer, body > footer';
const MAXB = 5, R0 = 7, RMAX = 24, G = 1650, HEAD = 34, MELT = 18;
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const NS = 'w3.org';
const uri = s => 'data:image/svg+xml,' + encodeURIComponent(s);
const bulbSvg = (glass, core) => uri(<svg xmlns="${NS}" viewBox="0 0 24 32"><rect x="9" y="0" width="6" height="5" rx="1.2" fill="#3a3d42"/><rect x="8.5" y="4" width="7" height="2.2" rx="1" fill="#585c63"/><path d="M9.5 6.2C9.5 9 6 12 6 17.5C6 22 8.7 25.5 12 25.5C15.3 25.5 18 22 18 17.5C18 12 14.5 9 14.5 6.2Z" fill="${glass}"/><ellipse cx="12" cy="17" rx="3.2" ry="5" fill="${core}" opacity="0.85"/><path d="M8.5 12.5C7.8 14.5 7.8 17.5 8.5 19.5" stroke="#fff" stroke-width="1.1" stroke-linecap="round" opacity="0.55"/></svg>);
const ball = uri(<svg xmlns="${NS}" viewBox="0 0 64 64"><defs><radialGradient id="g" cx=".35" cy=".28" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".58" stop-color="#f2f7ff"/><stop offset="1" stop-color="#b8cae6"/></radialGradient></defs><circle cx="32" cy="32" r="30.5" fill="url(#g)" stroke="#95aac9" stroke-opacity=".4"/></svg>);
const grain = uri(<svg xmlns="${NS}" viewBox="0 0 64 64" fill="#8ea4c6" fill-opacity=".38"><circle cx="18" cy="24" r="3"/><circle cx="43" cy="17" r="2"/><circle cx="47" cy="40" r="3.5"/><circle cx="27" cy="49" r="2.5"/><circle cx="33" cy="33" r="1.5"/><circle cx="12" cy="39" r="1.5"/></svg>);
const cord = uri(<svg xmlns="${NS}" width="130" height="18" fill="none"><path d="M0 2Q65 20 130 2" stroke="#2c3531" stroke-width="1.6" stroke-opacity="0.75"/><path d="M0 1.4Q65 19.4 130 1.4" stroke="#94a39b" stroke-width=".5" stroke-opacity="0.45"/></svg>);
const style = document.createElement('style');
style.textContent = body{isolation:isolate} .topbar{padding-top:30px}html{scroll-padding-top:86px}.section{scroll-margin-top:86px} .site-footer{position:relative;padding-bottom:calc(64px + env(safe-area-inset-bottom,0px))} @media (max-width:760px){.menu{top:86px}} .silva-garland{position:absolute;top:0;left:0;right:0;height:36px;pointer-events:none;user-select:none;-webkit-user-select:none;background:url("${cord}") repeat-x 0 0/130px 18px} .silva-bulb{position:absolute;top:9px;width:18px;height:24px;pointer-events:auto;transform-origin:50% 0} .silva-bulb img{position:absolute;left:1px;top:0;width:16px;height:22px;max-width:none;animation:silva-flicker var(--t) ease-in-out var(--d) infinite} .silva-bulb i{position:absolute;left:-11px;top:-4px;width:40px;height:40px;border-radius:50%;mix-blend-mode:screen;background:radial-gradient(circle,var(--c) 0,transparent 70%);animation:silva-glow var(--t) ease-in-out var(--d) infinite} .silva-bulb.sway{animation:silva-sway 1.9s cubic-bezier(.22,1,.36,1)} @keyframes silva-glow{0%,100%{opacity:.22}45%{opacity:.68}62%{opacity:.42}78%{opacity:.62}} @keyframes silva-flicker{0%,100%{opacity:.82}45%{opacity:1}62%{opacity:.9}78%{opacity:1}} @keyframes silva-sway{0%,100%{transform:rotate(0)}14%{transform:rotate(14deg)}32%{transform:rotate(-10deg)}50%{transform:rotate(6deg)}68%{transform:rotate(-3deg)}84%{transform:rotate(1.5deg)}} .silva-drift{position:absolute;left:0;top:0;overflow:visible;pointer-events:none;z-index:8;filter:drop-shadow(0 3px 5px rgba(30,48,80,.22))} .silva-drift path{fill:url(#silva-snow);stroke:rgba(135,155,185,.32);stroke-width:.75} .silva-ball{position:absolute;left:0;top:0;pointer-events:none;z-index:9;filter:drop-shadow(0 3px 4px rgba(30,48,80,.32))} .silva-ball.air{position:fixed;z-index:1001} .silva-ball img{position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;margin:0} html.snow-over,html.snow-over *{cursor:grab!important} html.snow-grab,html.snow-grab *{cursor:grabbing!important;user-select:none!important;-webkit-user-select:none!important} .silva-snow{position:fixed;left:0;top:0;pointer-events:none;z-index:1000} @media (prefers-reduced-motion:reduce){.silva-bulb i,.silva-bulb img,.silva-bulb.sway{animation:none}};
document.head.appendChild(style);
const defs = document.createElementNS(NS, 'svg');
defs.setAttribute('aria-hidden', 'true');
defs.style.cssText = 'position:absolute;width:0;height:0';
defs.innerHTML = '';
document.body.appendChild(defs);
const drifts = new Map();
function initDrift(el, w) {
const R = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, 32);
const n = Math.max(24, Math.ceil(w / 4));
const s = rand(0, 9);
const baseY = new Float32Array(n + 1);
const targetH = new Float32Array(n + 1);
const curH = new Float32Array(n + 1);
const delay = new Float32Array(n + 1);
for (let i = 0; i <= n; i++) {
const x = i * w / n, e = Math.min(x, w - x);
baseY[i] = HEAD + (e < R ? R - Math.sqrt(R * R - (R - e) ** 2) : 0);
const h = (11 + 3.2 * Math.sin(x / 68 + s) + 1.8 * Math.sin(x / 27 + s * 3) + 8.5 * Math.exp(-(((x - 42) / 48) ** 2)) + 6.5 * Math.exp(-(((w - x - 52) / 58) ** 2))) * Math.min(1, Math.sqrt(e / 14));
targetH[i] = curH[i] = h;
}
return { n, baseY, targetH, curH, delay, dirty: true };
}
function renderDrift(d) {
if (!d.dirty) return;
d.dirty = false;
const up = new Array(d.n + 1);
const down = new Array(d.n + 1);
for (let i = 0; i <= d.n; i++) {
const x = (i * d.w / d.n).toFixed(1);
const yTop = (d.baseY[i] - d.curH[i]).toFixed(1);
const yBot = (d.baseY[i] + 2.2).toFixed(1);
up[i] = ${x} ${yTop};
down[d.n - i] = ${x} ${yBot};
}
d.svg.firstChild.setAttribute('d', M${up.join('L')}L${down.join('L')}Z);
}
function surface(d, x) {
const p = clamp(x / d.w, 0, 1) * d.n;
const i = Math.min(d.n - 1, p | 0);
const h = d.curH[i] + (d.curH[i + 1] - d.curH[i]) * (p - i);
const by = d.baseY[i] + (d.baseY[i + 1] - d.baseY[i]) * (p - i);
return by - h - HEAD;
}
function scoopSnow(d, x, radius) {
const stepW = d.w / d.n;
const center = clamp(x / stepW, 0, d.n);
const span = Math.max(2, Math.ceil((radius * 1.35) / stepW));
const i0 = Math.max(1, Math.floor(center - span));
const i1 = Math.min(d.n - 1, Math.ceil(center + span));
let eaten = 0;
for (let i = i0; i <= i1; i++) {
const distNorm = Math.abs(i - center) / span;
if (distNorm > 1) continue;
const profile = Math.cos(distNorm * Math.PI * 0.5);
const take = Math.min(d.curH[i] - 0.8, profile * 2.4);
if (take > 0.05) {
d.curH[i] -= take;
d.delay[i] = 2.4;
eaten += take;
d.dirty = true;
}
}
return eaten;
}
function sync() {
for (const [el, d] of drifts) {
if (!el.isConnected) { d.svg.remove(); d.w = 0; drifts.delete(el); }
}
for (const el of document.querySelectorAll(ANCHORS)) {
const r = el.getBoundingClientRect(), w = el.offsetWidth;
let d = drifts.get(el);
if (w < 60) { if (d) { d.svg.style.display = 'none'; d.alpha = 0; } continue; }
if (!d) {
const svg = document.createElementNS(NS, 'svg');
svg.setAttribute('class', 'silva-drift');
svg.setAttribute('aria-hidden', 'true');
svg.appendChild(document.createElementNS(NS, 'path'));
document.body.appendChild(svg);
drifts.set(el, d = { svg, w: 0 });
}
if (d.w !== w) {
Object.assign(d, initDrift(el, w), { w });
d.svg.setAttribute('width', w);
d.svg.setAttribute('height', HEAD + 40);
renderDrift(d);
}
d.X = r.left + scrollX + (r.width - w) / 2;
d.Y = r.top + scrollY;
d.alpha = +getComputedStyle(el.closest('.reveal') || el).opacity;
d.svg.style.display = '';
d.svg.style.transform = translate(${d.X}px,${d.Y - HEAD}px);
d.svg.style.opacity = d.alpha;
}
}
sync();
setInterval(sync, 250);
const host = document.querySelector('.topbar, header') || document.body;
const garland = document.createElement('div');
garland.className = 'silva-garland';
garland.setAttribute('aria-hidden', 'true');
if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
host.appendChild(garland);
const palette = [
[bulbSvg('#ffcf6e', '#fff6d6'), 'rgba(255, 200, 90, 0.75)'],
[bulbSvg('#fff2cc', '#ffffff'), 'rgba(255, 240, 195, 0.75)'],
[bulbSvg('#ff7b89', '#ffd6db'), 'rgba(255, 110, 130, 0.65)'],
[bulbSvg('#7cc4ff', '#dff1ff'), 'rgba(110, 190, 255, 0.65)']
];
let strung = -1;
function string() {
const n = Math.floor(garland.offsetWidth / 65);
if (n === strung) return;
strung = n;
garland.textContent = '';
for (let i = 0; i < n; i++) {
const b = garland.appendChild(document.createElement('span'));
b.className = 'silva-bulb';
const [src, glow] = palette[i % palette.length];
b.style.cssText = left:${i * 65 + 24}px;--c:${glow};--t:${(3.0 + (i * .41) % 1.8).toFixed(2)}s;--d:${-((i * .85) % 4.0).toFixed(2)}s;
b.appendChild(document.createElement('i'));
const img = b.appendChild(document.createElement('img'));
img.src = src; img.alt = ''; img.draggable = false;
b.addEventListener('pointerenter', () => b.classList.add('sway'));
b.addEventListener('animationend', e => { if (e.animationName === 'silva-sway') b.classList.remove('sway'); });
}
}
string();
const cv = document.createElement('canvas');
cv.className = 'silva-snow';
cv.setAttribute('aria-hidden', 'true');
document.body.appendChild(cv);
const c = cv.getContext('2d');
function sprite(size, draw) {
const s = document.createElement('canvas');
s.width = s.height = size;
draw(s.getContext('2d'));
return s;
}
const flakeImg = sprite(32, x => {
const g = x.createRadialGradient(16, 16, 0, 16, 16, 16);
g.addColorStop(0, 'rgba(210,225,248,.92)');
g.addColorStop(.55, 'rgba(200,218,245,.45)');
g.addColorStop(1, 'rgba(200,218,245,0)');
x.fillStyle = g;
x.fillRect(0, 0, 32, 32);
});
const starImg = sprite(32, x => {
x.translate(16, 16);
x.lineCap = 'round';
for (const [color, width] of [['#9bb4d8', 3.6], ['#fff', 1.7]]) {
x.strokeStyle = color; x.lineWidth = width; x.beginPath();
for (let i = 0; i < 6; i++) {
const a = i * Math.PI / 3;
x.moveTo(0, 0);
x.lineTo(Math.cos(a) * 12, Math.sin(a) * 12);
}
x.stroke();
}
});
let W, H, flakes, bits = new Array(0);
function resize() {
const dpr = Math.min(devicePixelRatio || 1, 2);
W = root.clientWidth; H = innerHeight;
cv.width = W * dpr; cv.height = H * dpr;
cv.style.width = W + 'px'; cv.style.height = H + 'px';
c.setTransform(dpr, 0, 0, dpr, 0, 0);
flakes = Array.from({ length: Math.min(85, W * H / 17000 | 0) }, (_, i) => ({
x: rand(0, W), y: rand(0, H), r: i % 8 ? rand(1.4, 3.0) : rand(4.5, 7.5),
a: i % 8 ? rand(.45, .85) : rand(.18, .32), p: rand(0, 6.3)
}));
}
resize();
addEventListener('resize', () => { resize(); sync(); string(); });
const balls = new Array(0);
const held = new Map();
function spawn(d, x, v) {
const el = document.createElement('div');
el.className = 'silva-ball';
el.setAttribute('aria-hidden', 'true');
el.innerHTML = <img alt="" src="${ball}"><img alt="" src="${grain}">;
document.body.appendChild(el);
const b = { el, d, x, v, r: R0, rot: 0, idle: 0, X: 0, Y: 0, vx: 0, vy: 0, held: false, born: 0 };
scoopSnow(d, x, R0);
balls.push(b);
place(b);
return b;
}
function remove(b) {
b.el.remove();
const idx = balls.indexOf(b);
if (idx !== -1) balls.splice(idx, 1);
}
const pos = b => b.d ? [b.d.X + b.x - scrollX, b.d.Y + surface(b.d, b.x) - b.r + 1.5 - scrollY] : [b.X, b.Y];
function place(b) {
let [x, y] = pos(b);
if (b.d) { x += scrollX; y += scrollY; }
const s = b.el.style, size = b.r * 2 * Math.min(1, .5 + b.born * 3.5);
b.el.classList.toggle('air', !b.d);
s.width = s.height = size + 'px';
s.transform = translate(${x - size / 2}px,${y - size / 2}px);
s.opacity = b.d ? b.d.alpha : 1;
b.el.lastChild.style.transform = rotate(${b.rot}rad);
}
function detach(b) { [b.X, b.Y] = pos(b); b.d = null; }
const at = (x, y) => balls.find(b => {
const p = pos(b);
return (!b.d || b.d.alpha > .5) && Math.hypot(x - p.at(0), y - p.at(1)) <= b.r + 16;
});
let prev = null, travel = 0, spawned = 0, swallow = false;
function move(e) {
const now = e.timeStamp, x = e.clientX, y = e.clientY;
const b = held.get(e.pointerId);
if (b) {
if (!e.buttons) return release(e.pointerId);
b.tx = x; b.ty = y; b.trail.push([x, y, now]);
while (b.trail.length > 2 && now - b.trail.at(0).at(2) > 95) b.trail.shift();
for (const d of drifts.values()) {
const lx = x + scrollX - d.X, ly = y + scrollY - d.Y;
if (d.alpha > .5 && lx >= 4 && lx <= d.w - 4 && ly >= surface(d, lx) - 18 && ly <= 22) {
const eaten = scoopSnow(d, lx, b.r);
if (eaten > 0) b.r = Math.min(RMAX, Math.sqrt(b.r * b.r + eaten * 3.2));
}
}
return;
}
const last = prev;
prev = { x, y, t: now, id: e.pointerId };
if (!last || last.id !== e.pointerId || now - last.t > 130) return;
const dx = x - last.x, dy = y - last.y, dist = Math.hypot(dx, dy), dt = Math.max(8, now - last.t) / 1000;
if (!dist) return;
let touched = false;
for (const s of balls) {
if (!s.d || s.d.alpha < .5) continue;
const [bx, by] = pos(s), k = clamp(((bx - last.x) * dx + (by - last.y) * dy) / (dist * dist), 0, 1);
if (Math.hypot(bx - last.x - dx * k, by - last.y - dy * k) > s.r + 12) continue;
touched = true;
if (dist / dt < 110) continue;
const dir = Math.abs(dx) > 1 ? Math.sign(dx) : Math.sign(bx - x) || 1;
s.v = dir * clamp(Math.abs(dx) / dt * .75, 120, 480);
s.idle = 0;
}
root.classList.toggle('snow-over', !!at(x, y));
if (touched || (e.pointerType === 'mouse' && e.buttons)) return;
for (const d of drifts.values()) {
const lx = x + scrollX - d.X, ly = y + scrollY - d.Y;
if (d.alpha < .5 || lx < 6 || lx > d.w - 6 || ly < surface(d, lx) - 18 || ly > 20) continue;
travel += dist;
if (travel < 18 || now - spawned < 420) return;
if (balls.length >= MAXB) {
const old = balls.find(s => s.d && s.idle > 2) || balls.at(0);
if (old) remove(old);
}
const dir = Math.sign(dx) || 1;
spawn(d, clamp(lx + dir * 16, 10, d.w - 10), dir * clamp(Math.abs(dx) / dt * .4, 65, 220));
travel = 0; spawned = now; return;
}
travel = 0;
}
addEventListener('pointermove', move, { passive: true });
addEventListener('pointerdown', e => {
swallow = false;
if (e.button) return;
const b = at(e.clientX, e.clientY);
if (!b || b.held) return;
e.preventDefault(); e.stopPropagation();
detach(b); b.held = true; swallow = true;
b.tx = e.clientX; b.ty = e.clientY;
b.trail = [[e.clientX, e.clientY, e.timeStamp]];
held.set(e.pointerId, b);
root.classList.add('snow-grab');
}, true);
addEventListener('click', e => {
if (swallow) { swallow = false; e.preventDefault(); e.stopPropagation(); }
}, true);
function release(id, t) {
const b = held.get(id);
if (!b) return;
held.delete(id); b.held = false;
const a = b.trail.at(0), z = b.trail.at(-1);
const dt = t && t - z.at(2) > 95 ? 0 : (z.at(2) - a.at(2)) / 1000;
b.vx = dt > .005 ? clamp((z.at(0) - a.at(0)) / dt, -2200, 2200) : 0;
b.vy = dt > .005 ? clamp((z.at(1) - a.at(1)) / dt, -2200, 2200) : 0;
if (!held.size) root.classList.remove('snow-grab');
}
addEventListener('pointerup', e => release(e.pointerId, e.timeStamp), true);
addEventListener('pointercancel', e => release(e.pointerId), true);
addEventListener('blur', () => { for (const id of [...held.keys()]) release(id); });
function burst(x, y, r) {
for (let j = 0, n = 10 + r / 2 | 0; j < n; j++) {
bits.push({ x, y, vx: rand(-220, 220), vy: rand(-400, -90), s: rand(6, 8 + r / 2), a: rand(0, 6.3), w: rand(-7, 7), life: rand(.55, 1.0) });
}
}
function step(b, dt) {
b.born += dt;
if (b.held) {
const k = 1 - Math.exp(-dt * 32), dx = (b.tx - b.X) * k;
b.X += dx; b.Y += (b.ty - b.Y) * k; b.rot += dx / b.r;
} else if (b.d) {
if (!b.d.w || !b.d.alpha) return remove(b);
const dx = b.v * dt;
b.x += dx; b.rot += dx / b.r; b.v *= Math.exp(-dt * 1.5);
if (Math.abs(dx) > 0.15) {
const eaten = scoopSnow(b.d, b.x, b.r);
if (eaten > 0) b.r = Math.min(RMAX, Math.sqrt(b.r * b.r + eaten * 2.8));
}
if (b.x < 2 || b.x > b.d.w - 2) {
const v = b.v; detach(b);
b.vx = Math.sign(v || 1) * Math.max(90, Math.abs(v)); b.vy = 0;
} else if (Math.abs(b.v) < 6) {
b.v = 0; b.idle += dt; if (b.idle > MELT) return remove(b);
} else b.idle = 0;
} else {
const prevY = b.Y;
b.vy += G * dt; b.X += b.vx * dt; b.Y += b.vy * dt; b.rot += b.vx * dt / b.r;
if ((b.X < b.r && b.vx < 0) || (b.X > W - b.r && b.vx > 0)) b.vx *= -.55;
if (b.vy > 0) {
for (const d of drifts.values()) {
if (!d.w || d.alpha < .5) continue;
const lx = b.X + scrollX - d.X;
if (lx < 6 || lx > d.w - 6) continue;
const surfY = d.Y + surface(d, lx) - b.r + 1.5 - scrollY;
if (prevY <= surfY + 8 && b.Y >= surfY) {
b.d = d; b.x = lx; b.v = b.vx * 0.45; b.vy = 0; b.idle = 0;
scoopSnow(d, lx, b.r);
break;
}
}
}
if (!b.d && b.Y >= H - b.r) {
burst(clamp(b.X, 0, W), H - 6, b.r);
return remove(b);
}
}
place(b);}
let last = performance.now();
function frame(ms) {
const dt = clamp((ms - last) / 1000, .001, .033);
last = ms;
for (const d of drifts.values()) {
if (!d.w) continue;
for (let i = 0; i <= d.n; i++) {
if (d.delay[i] > 0) {
d.delay[i] -= dt;
} else if (d.curH[i] < d.targetH[i] - 0.05) {
d.curH[i] += (d.targetH[i] - d.curH[i]) * Math.min(1, dt * 1.4);
d.dirty = true;
}
}
renderDrift(d);
}
for (let i = balls.length - 1; i >= 0; i--) step(balls[i], dt);
c.clearRect(0, 0, W, H);
if (!calm.matches) for (const f of flakes) {
f.y += (10 + f.r * 8) * dt;
f.x += Math.sin(ms / 1600 + f.p) * 8 * dt;
if (f.y > H + 10) { f.y = -10; f.x = rand(0, W); }
c.globalAlpha = f.a;
c.drawImage(flakeImg, f.x - f.r * 1.5, f.y - f.r * 1.5, f.r * 3, f.r * 3);
}
bits = bits.filter(p => {
p.life -= dt; if (p.life <= 0) return false;
p.vy += G * .5 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.w * dt;
c.save(); c.globalAlpha = Math.min(1, p.life * 3);
c.translate(p.x, p.y); c.rotate(p.a);
c.drawImage(starImg, -p.s / 2, -p.s / 2, p.s, p.s);
c.restore();
return true;
});
c.globalAlpha = 1;
requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
