(() => {
  'use strict';

  const THEME_COOKIE = 'silva_theme';
  const THEME_KEY = 'sq-theme';
  const root = document.documentElement;

  function readCookie(name) {
    const match = document.cookie.split('; ').find((item) => item.startsWith(name + '='));
    return match ? decodeURIComponent(match.slice(name.length + 1)) : '';
  }

  function writeThemeCookie(theme) {
    if (theme !== 'dark' && theme !== 'light') return;
    const domain = location.hostname.endsWith('.silvaquieta.com')
      || location.hostname === 'silvaquieta.com'
      ? '; domain=.silvaquieta.com'
      : '';
    document.cookie = THEME_COOKIE + '=' + theme + domain + '; path=/; max-age=31536000; SameSite=Lax';
  }

  function applyTheme(theme, persist) {
    if (theme !== 'dark' && theme !== 'light') return;
    root.dataset.theme = theme;
    if (document.body) document.body.dataset.theme = theme;
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    if (persist !== false) writeThemeCookie(theme);
  }

  function readTheme() {
    const cookieTheme = readCookie(THEME_COOKIE);
    if (cookieTheme === 'dark' || cookieTheme === 'light') return cookieTheme;
    try {
      const localTheme = localStorage.getItem(THEME_KEY);
      if (localTheme === 'dark' || localTheme === 'light') return localTheme;
    } catch (e) {}
    return matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  window.SilvaThemeSync = {
    get: readTheme,
    set: (theme) => applyTheme(theme, true),
    apply: (theme) => applyTheme(theme, true)
  };

  applyTheme(readTheme(), true);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => applyTheme(readTheme(), false), { once: true });
  } else {
    applyTheme(readTheme(), false);
  }

  new MutationObserver(() => {
    const theme = root.dataset.theme;
    if (theme === 'dark' || theme === 'light') {
      if (document.body) document.body.dataset.theme = theme;
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
      writeThemeCookie(theme);
    }
  }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  addEventListener('storage', (event) => {
    if (event.key === THEME_KEY && (event.newValue === 'dark' || event.newValue === 'light')) {
      applyTheme(event.newValue, true);
    }
  });

  let lastCookieTheme = readCookie(THEME_COOKIE);
  setInterval(() => {
    const cookieTheme = readCookie(THEME_COOKIE);
    if (cookieTheme && cookieTheme !== lastCookieTheme && (cookieTheme === 'dark' || cookieTheme === 'light')) {
      lastCookieTheme = cookieTheme;
      applyTheme(cookieTheme, false);
    } else if (cookieTheme) {
      lastCookieTheme = cookieTheme;
    }
  }, 300);

  if (window.__silvaIntro) return;
  window.__silvaIntro = true;

  const navigation = performance.getEntriesByType('navigation')[0];
  const isReload = navigation && navigation.type === 'reload';
  let referrerInside = false;
  try {
    referrerInside = !!document.referrer
      && new URL(document.referrer).hostname.toLowerCase().endsWith('.silvaquieta.com')
      || !!document.referrer
      && new URL(document.referrer).hostname.toLowerCase() === 'silvaquieta.com';
  } catch (e) {}

  if (!isReload && referrerInside) return;

  const css = `
#silva-intro{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;overflow:hidden;background:rgba(8,12,18,.96);-webkit-backdrop-filter:blur(24px);backdrop-filter:blur(24px);cursor:pointer;color:#fff;animation:si-screen-in .45s ease-out forwards}
#silva-intro::before{content:"";position:absolute;width:min(58vw,680px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(255,218,148,.19) 0,rgba(62,173,129,.14) 32%,rgba(35,109,82,.06) 52%,transparent 72%);filter:blur(10px);opacity:0;animation:si-glow 1.65s ease-out .15s forwards,si-pulse 1.8s ease-in-out 1.1s infinite}
#silva-intro .si-stage{position:relative;display:flex;align-items:center;justify-content:center;gap:22px;transform:translateZ(0)}
#silva-intro svg{display:block;width:58px;height:84px;max-width:none;overflow:visible;filter:drop-shadow(0 10px 18px rgba(0,0,0,.22))}
#silva-intro .si-tree{fill:#fff;fill-opacity:0;stroke:#fff;stroke-width:7;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;animation:si-draw 1.05s cubic-bezier(.22,1,.36,1) forwards,si-fill .42s ease .82s forwards}
#silva-intro .si-hat{opacity:0;transform-box:fill-box;transform-origin:45% 100%;animation:si-hat .58s cubic-bezier(.34,1.56,.64,1) 1.08s forwards}
#silva-intro .si-word{display:flex;font:600 54px/1 -apple-system,BlinkMacSystemFont,'SF Pro Display',Inter,sans-serif;letter-spacing:-.035em;white-space:nowrap;text-shadow:0 2px 18px rgba(255,255,255,.12)}
#silva-intro .si-word b{display:inline-block;opacity:0;filter:blur(8px);transform:translateX(-6px);animation:si-letter .5s cubic-bezier(.22,1,.36,1) forwards}
@keyframes si-glow{0%{opacity:0;transform:scale(.72)}100%{opacity:1;transform:scale(1)}}
@keyframes si-pulse{0%,100%{transform:scale(1);opacity:.82}50%{transform:scale(1.07);opacity:1}}
@keyframes si-draw{to{stroke-dashoffset:0}}
@keyframes si-fill{to{fill-opacity:1}}
@keyframes si-hat{0%{opacity:0;transform:translateY(-44px) rotate(-18deg) scale(.55)}58%{opacity:1;transform:translateY(3px) rotate(2deg) scale(1.04)}78%{transform:translateY(-2px) rotate(-1deg) scale(.99)}100%{opacity:1;transform:none}}
@keyframes si-letter{to{opacity:1;filter:blur(0);transform:translateX(0)}}
@keyframes si-screen-in{from{opacity:0}to{opacity:1}}
@keyframes si-out{to{opacity:0;transform:scale(1.03)}}
@media (max-width:520px){#silva-intro .si-stage{gap:14px}#silva-intro svg{width:48px;height:70px}#silva-intro .si-word{font-size:44px}}
@media (prefers-reduced-motion:reduce){
#silva-intro::before{animation:none;opacity:.7}
#silva-intro .si-hat{animation:none;opacity:1}
#silva-intro .si-tree{animation:none;stroke-dashoffset:0;fill-opacity:1}
#silva-intro .si-word b{animation:none;opacity:1;filter:none;transform:none}
}`;

  const style = document.createElement('style');
  style.textContent = css;
  const overlay = document.createElement('div');
  overlay.id = 'silva-intro';
  overlay.setAttribute('aria-hidden', 'true');
  const letters = [...'Silva'].map((c, i) =>
    `<b style="animation-delay:${(1.02 + i * 0.06).toFixed(2)}s">${c}</b>`
  ).join('');
  overlay.innerHTML =
    '<div class="si-stage"><svg viewBox="0 0 385 562.25">' +
    '<path class="si-tree" pathLength="1" d="M309.50 418.00 283.25 376.00 282.25 375.75 241.00 408.50 228.75 417.50 228.50 418.50 309.25 418.50ZM193.00 0.00 191.75 0.50 164.25 45.25 69.75 195.25 70.00 196.25 115.75 196.00 116.50 197.25 30.50 331.75 30.75 332.25 79.25 332.25 79.75 333.50 0.00 459.25 0.25 460.00 26.75 459.75 36.25 458.25 51.25 453.00 70.00 443.00 139.75 400.00 195.50 363.25 233.00 336.75 273.50 305.50 273.50 304.75 200.50 264.75 193.25 261.00 192.00 261.00 96.50 312.75 94.50 313.50 65.50 313.50 65.00 312.75 191.75 115.25 192.75 115.00 193.75 116.00 227.25 168.50 228.75 168.25 243.25 159.50 194.25 81.50 192.25 79.50 130.50 175.75 128.75 177.50 104.75 177.50 104.00 177.00 107.25 170.75 175.00 64.00 191.50 37.25 193.00 36.50 281.25 177.00 280.50 177.50 255.25 177.50 252.25 178.75 194.50 213.50 169.50 227.25 169.25 226.50 193.00 190.50 207.50 180.75 207.25 179.00 203.25 173.75 192.50 156.75 191.75 157.00 126.75 257.75 114.25 278.25 126.75 272.00 188.00 238.25 193.00 236.50 195.75 237.25 254.50 270.00 271.00 278.50 230.25 214.25 230.25 213.50 232.75 211.50 248.75 202.00 253.50 208.25 265.75 228.25 275.50 242.75 319.25 311.75 319.50 313.00 319.00 313.50 299.75 313.75 295.25 314.75 289.50 317.75 242.50 355.00 219.25 372.50 191.75 395.00 181.50 405.25 171.75 418.00 165.50 429.25 161.75 438.25 158.50 449.00 156.50 460.75 155.75 472.50 156.00 562.25 228.75 562.00 229.00 464.25 229.75 462.00 232.25 460.00 384.50 460.00 385.00 459.50 305.00 333.25 305.50 332.25 354.00 332.25 354.00 331.25 268.25 197.00 269.25 196.00 315.00 196.25 315.25 195.50 221.25 46.00ZM288.75 343.25 350.50 439.75 350.50 440.75 350.00 441.25 231.00 441.25 227.75 441.75 222.25 443.75 218.25 446.50 214.75 450.25 211.75 455.75 210.50 460.75 210.25 543.00 209.00 543.75 175.25 543.50 174.50 542.75 174.75 466.75 176.25 456.00 178.25 448.25 181.25 440.25 185.25 432.00 191.25 422.75 196.50 416.50 209.75 404.00 288.00 343.00ZM238.50 307.50 238.50 308.50 233.75 312.75 209.75 330.50 149.25 371.50 148.25 370.50 155.25 328.25 122.25 345.75 119.75 348.25 75.50 417.00 68.00 422.50 54.75 430.50 38.75 438.50 35.50 439.00 40.25 430.50 104.50 330.00 106.50 328.25 192.00 282.25 193.50 282.50Z"/>' +
    '<g transform="rotate(13 193 55)"><g class="si-hat"><path fill="#d92d32" d="M128 58C138 0 165-62 208-72C248-80 290-46 300 8C274-14 252-18 236-12C248 10 255 36 258 58Z"/><path fill="#a81f27" d="M236-12C252-18 274-14 300 8C270-6 256-2 246 10Z"/><rect x="112" y="42" width="162" height="42" rx="21" fill="#fff"/><circle cx="303" cy="17" r="27" fill="#fff"/></g></g></svg>' +
    '<span class="si-word">' + letters + '</span></div>';

  let doneTimer = 0;
  const done = () => {
    if (!overlay.isConnected) return;
    clearTimeout(doneTimer);
    overlay.removeEventListener('animationend', onAnimationEnd);
    overlay.remove();
    style.remove();
    document.removeEventListener('keydown', done);
  };
  const onAnimationEnd = (event) => {
    if (event.animationName === 'si-out') done();
  };

  overlay.addEventListener('click', done);
  overlay.addEventListener('animationend', onAnimationEnd);
  document.addEventListener('keydown', done);
  document.head.appendChild(style);
  document.documentElement.appendChild(overlay);

  const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 980 : 2400;
  doneTimer = setTimeout(() => {
    overlay.style.animation = 'si-out .45s cubic-bezier(.22,1,.36,1) forwards';
  }, duration - 450);
  setTimeout(done, duration);
})();
