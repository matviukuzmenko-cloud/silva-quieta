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

  // Лампочка гирлянды: "light-bulb" из Fluent Emoji, (c) Microsoft Corporation, лицензия MIT.
  // https://github.com/microsoft/fluentui-emoji
  const BULB = uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><g fill="none"><circle cx="15.868" cy="28.102" r="1.773" fill="url(#ir8smLe)"/><rect width="6.781" height="6.719" x="12.516" y="22.172" fill="url(#iFZFAHd)" rx="1.25"/><rect width="6.781" height="6.719" x="12.516" y="22.172" fill="url(#iVVkd1c)" rx="1.25"/><rect width="6.781" height="6.719" x="12.516" y="22.172" fill="url(#i1gDxyb)" rx="1.25"/><rect width="6.781" height="6.719" x="12.516" y="22.172" fill="url(#itUTe3c)" rx="1.25"/><g><path fill="url(#ig1mZec)" d="M15.767 22.969h.054c.556-.003 1.834-.024 2.347-.117c.55-.1.621-.375.719-.805c.602-2.654 1.612-3.674 2.288-4.356q.157-.157.286-.296c.293-.322.547-.606.74-.825a8.648 8.648 0 1 0-12.644-.057c.2.226.472.531.792.882a7 7 0 0 0 .286.296c.675.682 1.686 1.703 2.288 4.356c.098.43.169.705.719.805c.511.093 1.546.114 2.07.116z"/><path fill="url(#ioDOu1d)" d="M15.767 22.969h.054c.556-.003 1.834-.024 2.347-.117c.55-.1.621-.375.719-.805c.602-2.654 1.612-3.674 2.288-4.356q.157-.157.286-.296c.293-.322.547-.606.74-.825a8.648 8.648 0 1 0-12.644-.057c.2.226.472.531.792.882a7 7 0 0 0 .286.296c.675.682 1.686 1.703 2.288 4.356c.098.43.169.705.719.805c.511.093 1.546.114 2.07.116z"/></g><circle cx="17.462" cy="6.953" r="3.328" fill="url(#iuNAZMb)"/><g><path fill="#FFAD55" d="M15.479 22.966c-.035-2.172-.208-3.602-.472-4.598c-.303-1.147-.728-1.72-1.178-2.173l-.005-.006l-.006-.005a2.984 2.984 0 1 1 4.101 0l-.006.005l-.006.006c-.441.446-.872.98-1.179 2.118c-.266.985-.44 2.42-.475 4.651c.302-.005.663-.014 1.001-.03c.036-2.168.206-3.496.44-4.36c.252-.937.577-1.325.918-1.67a3.984 3.984 0 1 0-5.488 0c.333.337.662.758.917 1.72c.232.879.4 2.204.437 4.31c.347.02.712.028 1 .032"/></g><g><path stroke="url(#it586iq)" stroke-width=".25" d="M16.879 22.739c0-4.771.731-5.533 1.515-6.324a3.484 3.484 0 1 0-4.788 0c.784.791 1.511 2.161 1.511 6.324"/></g><g><rect width="6.811" height="1.07" x="12.43" y="25.123" fill="#7E6693" rx=".535" transform="rotate(-8.905 12.43 25.123)"/></g><g><rect width="6.811" height="1.07" x="12.43" y="27.494" fill="#7E6693" rx=".535" transform="rotate(-8.905 12.43 27.494)"/></g><rect width="8.32" height="1.102" x="11.685" y="27.463" fill="url(#iRZg9uD)" rx=".551" transform="rotate(-8.905 11.685 27.463)"/><rect width="8.32" height="1.102" x="11.685" y="27.463" fill="url(#iMKH0dc)" rx=".551" transform="rotate(-8.905 11.685 27.463)"/><rect width="8.32" height="1.102" x="11.685" y="27.463" fill="url(#iQw9b8c)" rx=".551" transform="rotate(-8.905 11.685 27.463)"/><rect width="8.32" height="1.102" x="11.685" y="27.463" fill="url(#iNhme0c)" rx=".551" transform="rotate(-8.905 11.685 27.463)"/><rect width="8.32" height="1.102" x="11.685" y="25.086" fill="url(#igJoQRa)" rx=".551" transform="rotate(-8.905 11.685 25.086)"/><rect width="8.32" height="1.102" x="11.685" y="25.086" fill="url(#iQNjDSr)" rx=".551" transform="rotate(-8.905 11.685 25.086)"/><rect width="8.32" height="1.102" x="11.685" y="25.086" fill="url(#ivQixjp)" rx=".551" transform="rotate(-8.905 11.685 25.086)"/><rect width="8.32" height="1.102" x="11.685" y="25.086" fill="url(#iA8ECmu)" rx=".551" transform="rotate(-8.905 11.685 25.086)"/><defs><linearGradient id="iFZFAHd" x1="19.297" x2="12.516" y1="25.802" y2="25.802" gradientUnits="userSpaceOnUse"><stop stop-color="#CDC2D1"/><stop offset="1" stop-color="#947C8D"/></linearGradient><linearGradient id="iVVkd1c" x1="12.181" x2="13.837" y1="26.313" y2="26.313" gradientUnits="userSpaceOnUse"><stop stop-color="#8A7B88"/><stop offset="1" stop-color="#8A7B88" stop-opacity="0"/></linearGradient><linearGradient id="itUTe3c" x1="17.462" x2="17.462" y1="28.891" y2="27.625" gradientUnits="userSpaceOnUse"><stop stop-color="#7E5F9E"/><stop offset="1" stop-color="#7E5F9E" stop-opacity="0"/></linearGradient><linearGradient id="iuNAZMb" x1="16.298" x2="19.72" y1="8.027" y2="5.361" gradientUnits="userSpaceOnUse"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".594" stop-color="#fff"/></linearGradient><linearGradient id="it586iq" x1="19.72" x2="15.714" y1="10.997" y2="20.54" gradientUnits="userSpaceOnUse"><stop stop-color="#FFBF5C"/><stop offset="1" stop-color="#FFBF5C" stop-opacity="0"/></linearGradient><linearGradient id="iRZg9uD" x1="15.744" x2="15.823" y1="27.472" y2="28.687" gradientUnits="userSpaceOnUse"><stop stop-color="#B1969A"/><stop offset="1" stop-color="#DAD2E2"/></linearGradient><linearGradient id="iMKH0dc" x1="16.715" x2="16.713" y1="28.542" y2="27.751" gradientUnits="userSpaceOnUse"><stop stop-color="#8A68A9"/><stop offset="1" stop-color="#DEC2E3" stop-opacity="0"/></linearGradient><linearGradient id="iQw9b8c" x1="11.587" x2="14.374" y1="28.086" y2="27.938" gradientUnits="userSpaceOnUse"><stop stop-color="#958387"/><stop offset="1" stop-color="#958387" stop-opacity="0"/></linearGradient><linearGradient id="igJoQRa" x1="15.744" x2="15.823" y1="25.096" y2="26.31" gradientUnits="userSpaceOnUse"><stop stop-color="#B1969A"/><stop offset="1" stop-color="#DAD2E2"/></linearGradient><linearGradient id="iQNjDSr" x1="16.715" x2="16.713" y1="26.165" y2="25.374" gradientUnits="userSpaceOnUse"><stop stop-color="#8A68A9"/><stop offset="1" stop-color="#DEC2E3" stop-opacity="0"/></linearGradient><linearGradient id="ivQixjp" x1="11.587" x2="14.374" y1="25.71" y2="25.561" gradientUnits="userSpaceOnUse"><stop stop-color="#958387"/><stop offset="1" stop-color="#958387" stop-opacity="0"/></linearGradient><radialGradient id="ir8smLe" cx="0" cy="0" r="1" gradientTransform="matrix(-.10937 .9375 -2.17141 -.25333 16.337 29.11)" gradientUnits="userSpaceOnUse"><stop offset=".268" stop-color="#AC90C6"/><stop offset="1" stop-color="#8E6AAA"/></radialGradient><radialGradient id="i1gDxyb" cx="0" cy="0" r="1" gradientTransform="matrix(.01964 .82464 -3.67138 .08742 17.305 22.64)" gradientUnits="userSpaceOnUse"><stop offset=".229" stop-color="#EDE2EB"/><stop offset="1" stop-color="#C8BCCB" stop-opacity="0"/></radialGradient><radialGradient id="ig1mZec" cx="0" cy="0" r="1" gradientTransform="rotate(138.066 8.221 7.81)scale(9.91369 8.17473)" gradientUnits="userSpaceOnUse"><stop offset=".286" stop-color="#FFEC87"/><stop offset="1" stop-color="#FFCD4B"/></radialGradient><radialGradient id="ioDOu1d" cx="0" cy="0" r="1" gradientTransform="matrix(-12.31245 -7.81251 7.51457 -11.8429 20.493 13.438)" gradientUnits="userSpaceOnUse"><stop offset=".622" stop-color="#FFB239" stop-opacity="0"/><stop offset="1" stop-color="#FFB239"/></radialGradient><radialGradient id="iNhme0c" cx="0" cy="0" r="1" gradientTransform="matrix(-.0047 .8375 -4.95703 -.0278 18.58 27.84)" gradientUnits="userSpaceOnUse"><stop offset=".127" stop-color="#FCF0FC"/><stop offset="1" stop-color="#E5C9E3" stop-opacity="0"/></radialGradient><radialGradient id="iA8ECmu" cx="0" cy="0" r="1" gradientTransform="matrix(-.0047 .8375 -4.95701 -.02777 18.58 25.463)" gradientUnits="userSpaceOnUse"><stop offset=".127" stop-color="#FCF0FC"/><stop offset="1" stop-color="#E5C9E3" stop-opacity="0"/></radialGradient></defs></g></svg>');
  const ball = uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><radialGradient id="g" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#f1f6fe"/><stop offset="1" stop-color="#b4c6e2"/></radialGradient></defs><circle cx="32" cy="32" r="31" fill="url(#g)" stroke="#8fa3c2" stroke-opacity=".5"/></svg>');
  const grain = uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="#8ea4c6" fill-opacity=".4"><circle cx="18" cy="24" r="3"/><circle cx="43" cy="17" r="2"/><circle cx="47" cy="40" r="3.5"/><circle cx="27" cy="49" r="2.5"/><circle cx="33" cy="33" r="1.5"/><circle cx="12" cy="39" r="1.5"/></svg>');
  const cord = uri('<svg xmlns="http://www.w3.org/2000/svg" width="96" height="16" fill="none"><path d="M0 2Q48 22 96 2" stroke="#23302a" stroke-width="2"/><path d="M0 1.4Q48 21.4 96 1.4" stroke="#7b8d80" stroke-width=".6"/></svg>');

  const style = document.createElement('style');
  style.textContent = `body{isolation:isolate}
.topbar{padding-top:34px}html{scroll-padding-top:90px}.section{scroll-margin-top:90px}
.site-footer{position:relative;padding-bottom:calc(64px + env(safe-area-inset-bottom,0px))}
@media (max-width:760px){.menu{top:90px}}
.silva-garland{position:absolute;top:0;left:0;right:0;height:38px;pointer-events:none;user-select:none;-webkit-user-select:none;background:url("${cord}") repeat-x 0 0/96px 16px}
.silva-bulb{position:absolute;top:6px;width:26px;height:30px;pointer-events:auto;transform-origin:50% 0}
.silva-bulb img{position:absolute;left:-2px;top:-2px;width:30px;height:30px;max-width:none;transform:rotate(180deg);animation:silva-flicker var(--t) ease-in-out var(--d) infinite}
.silva-bulb i{position:absolute;left:-9px;top:-3px;width:44px;height:44px;border-radius:50%;background:radial-gradient(circle,var(--c) 0,transparent 68%);animation:silva-glow var(--t) ease-in-out var(--d) infinite}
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
@media (prefers-reduced-motion:reduce){.silva-bulb i,.silva-bulb img,.silva-bulb.sway{animation:none}}`;
  document.head.appendChild(style);

  const defs = document.createElementNS(NS, 'svg');
  defs.setAttribute('aria-hidden', 'true'); defs.style.cssText = 'position:absolute;width:0;height:0';
  defs.innerHTML = '<linearGradient id="silva-snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#f6f9ff"/><stop offset="1" stop-color="#d3deef"/></linearGradient>';
  document.body.appendChild(defs);

  // Сугробы: неподвижный SVG, форма пересчитывается только при изменении ширины.
  const drifts = new Map();
  function shape(el, w) {
    const R = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, 32), n = Math.ceil(w / 3), s = rand(0, 9);
    const up = [], down = [], top = [];
    for (let i = 0; i <= n; i++) {
      const x = i * w / n, e = Math.min(x, w - x);
      const y = HEAD + (e < R ? R - Math.sqrt(R * R - (R - e) ** 2) : 0);
      const h = (9 + 2.6 * Math.sin(x / 73 + s) + 1.5 * Math.sin(x / 29 + s * 3) + 8 * Math.exp(-(((x - 40) / 46) ** 2)) + 6 * Math.exp(-(((w - x - 55) / 60) ** 2))) * Math.min(1, Math.sqrt(e / 16));
      top.push(y - h - HEAD);
      up.push(`${x.toFixed(1)} ${(y - h).toFixed(1)}`); down.unshift(`${x.toFixed(1)} ${(y + 2).toFixed(1)}`);
    }
    return { d: `M${up.join('L')}L${down.join('L')}Z`, top };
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
        document.body.appendChild(svg); drifts.set(el, d = { svg, w: 0 });
      }
      if (d.w !== w) {
        const s = shape(el, w); d.w = w; d.top = s.top;
        d.svg.setAttribute('width', w); d.svg.setAttribute('height', HEAD + 40); d.svg.firstChild.setAttribute('d', s.d);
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
  // Перекрашиваются только тёплые цвета стекла, металл цоколя остаётся как в оригинале.
  const tint = shift => !shift ? BULB : BULB.replace(/%23([0-9a-f]{6})/gi, (m, hex) => {
    const [r, g, b] = [0, 2, 4].map(i => parseInt(hex.substr(i, 2), 16) / 255);
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    if (r - b < .12 || g < b - .05 || r < g) return m;
    const l = (max + min) / 2, a = max - min ? (max - min) / 2 : 0, h = 60 * (g - b) / (max - min) + shift;
    const ch = n => { const k = (n + h / 30 + 24) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); };
    return '%23' + ch(0) + ch(8) + ch(4);
  });
  const colors = [[0, '#ffc44d'], [-38, '#ff6a4d'], [90, '#62d67a'], [172, '#62a8ff']].map(([shift, glow]) => [tint(shift), glow]);
  let strung = -1;
  function string() {
    const n = Math.floor(garland.offsetWidth / 48);
    if (n === strung) return; strung = n; garland.textContent = '';
    for (let i = 0; i < n; i++) {
      const b = garland.appendChild(document.createElement('span')); b.className = 'silva-bulb';
      b.style.cssText = `left:${i * 48 + 11}px;--c:${colors[i % 4][1]};--t:${(2.8 + i * .37 % 1.6).toFixed(2)}s;--d:${-(i * .7 % 3.6).toFixed(2)}s`;
      b.appendChild(document.createElement('i'));
      const img = b.appendChild(document.createElement('img')); img.src = colors[i % 4][0]; img.alt = ''; img.draggable = false;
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
  let W, H, flakes, bits = [];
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
  const at = (x, y) => balls.find(b => { const p = pos(b); return (!b.d || b.d.alpha > .5) && Math.hypot(x - p[0], y - p[1]) <= b.r + 8; });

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
      if (d.alpha < .5 || lx < 8 || lx > d.w - 8 || ly < surface(d, lx) - 4 || ly > 4) continue;
      travel += dist;
      if (travel < 34 || now - spawned < 650) return;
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
  function step(b, dt) {
    b.born += dt;
    if (b.held) {
      const k = 1 - Math.exp(-dt * 30), dx = (b.tx - b.X) * k;
      b.X += dx; b.Y += (b.ty - b.Y) * k; b.rot += dx / b.r;
    } else if (b.d) {
      // Карточка исчезла или скрыта: снежок убираем вместе с сугробом.
      if (!b.d.w || !b.d.alpha) return remove(b);
      const dx = b.v * dt;
      b.x += dx; b.rot += dx / b.r; b.v *= Math.exp(-dt * 1.8);
      b.r = Math.min(RMAX, Math.sqrt(b.r * b.r + Math.abs(dx) * .9));
      if (b.x < 2 || b.x > b.d.w - 2) {
        const v = b.v; detach(b); b.vx = Math.sign(v || 1) * Math.max(80, Math.abs(v)); b.vy = 0;
      } else if (Math.abs(b.v) < 6) { b.v = 0; b.idle += dt; if (b.idle > MELT) return remove(b); }
      else b.idle = 0;
    } else {
      b.vy += G * dt; b.X += b.vx * dt; b.Y += b.vy * dt; b.rot += b.vx * dt / b.r;
      // От боковых краёв окна отскакивает, о нижний рассыпается.
      if (b.X < b.r && b.vx < 0 || b.X > W - b.r && b.vx > 0) b.vx *= -.55;
      if (b.Y >= H - b.r) { burst(clamp(b.X, 0, W), b.r); return remove(b); }
    }
    place(b);
  }

  let last = performance.now();
  function frame(ms) {
    const dt = clamp((ms - last) / 1000, .001, .033); last = ms;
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
