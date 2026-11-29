(function(){
'use strict';
var REPO='matviikuzmenko-cloud/silva-quieta';
var API='https://api.github.com/repos/'+REPO+'/releases';
var I18N={
 ru:{
  nav_apps:'Приложения',nav_first:'Первый запуск',
  h1_a:'Silva —',h1_b:'Экосистема лёгких нативных утилит для macOS',
  lead:'Три бесплатные утилиты на чистом Swift. Быстрые, тихие и без лишнего в строке меню.',
  cta_apps:'Выбрать приложение',cta_discord:'Сообщество в Discord',
  badge_total:'скачиваний всех релизов',downloads:'скачиваний',dl:'Скачать .dmg',more:'Подробнее →',
  quieta_desc:'Живые 4K-обои, интерактивный режим Terra (живые острова вокруг иконок рабочего стола с реакцией на курсор), 2.5D-параллакс, расписание сцен и синхронизация экрана блокировки (Lock Screen).',
  memo_desc:'Мгновенная история буфера обмена по горячей клавише (⌥V / ⌘⇧V): хранит текст, ссылки, код, скриншоты и файлы из Finder с автовставкой и закреплением.',
  arca_desc:'Умный компаньон для Finder (⌥A): настоящее вырезание и перенос файлов, автосортировка папок в 1 клик, быстрое создание документов и просмотр ZIP без распаковки.',
  gk_title:'Как открыть приложение при первом запуске (Gatekeeper)',
  gk_intro:'Приложения Silva не продаются через App Store, поэтому при первом запуске macOS попросит подтвердить открытие. Это делается один раз.',
  gk_a:'<b>Правый клик</b> по приложению в «Программах» → <b>Открыть</b> → снова <b>Открыть</b> в диалоге.',
  gk_or:'или',
  gk_b:'<b>Системные настройки</b> → <b>Конфиденциальность и безопасность</b> → прокрутите вниз и нажмите <b>«Всё равно открыть»</b>.',
  made:'Сделано с любовью к тишине.'
 },
 en:{
  nav_apps:'Apps',nav_first:'First launch',
  h1_a:'Silva —',h1_b:'an ecosystem of lightweight native utilities for macOS',
  lead:'Three free utilities written in pure Swift. Fast, quiet, and nothing extra in your menu bar.',
  cta_apps:'Choose an app',cta_discord:'Join Discord',
  badge_total:'downloads across all releases',downloads:'downloads',dl:'Download .dmg',more:'Learn more →',
  quieta_desc:'Live 4K wallpapers, interactive Terra mode (living islands around your desktop icons that react to the cursor), 2.5D parallax, scene scheduling and Lock Screen sync.',
  memo_desc:'Instant clipboard history on a hotkey (⌥V / ⌘⇧V): keeps text, links, code, screenshots and Finder files, with auto-paste and pinning.',
  arca_desc:'A smart companion for Finder (⌥A): true cut and move for files, one-click folder auto-sorting, quick new documents, and ZIP preview without extracting.',
  gk_title:'How to open the app on first launch (Gatekeeper)',
  gk_intro:'Silva apps are not distributed via the App Store, so macOS asks you to confirm the first launch. You only do this once.',
  gk_a:'<b>Right-click</b> the app in Applications → <b>Open</b> → click <b>Open</b> again in the dialog.',
  gk_or:'or',
  gk_b:'<b>System Settings</b> → <b>Privacy &amp; Security</b> → scroll down and click <b>“Open Anyway”</b>.',
  made:'Made with a love for quiet.'
 }
};

var lang=document.documentElement.lang;
function applyLang(l){
  lang=l;document.documentElement.lang=l;
  try{localStorage.setItem('silva-lang',l)}catch(e){}
  var d=I18N[l];
  document.querySelectorAll('[data-i18n]').forEach(function(el){el.textContent=d[el.dataset.i18n]});
  document.querySelectorAll('[data-i18n-html]').forEach(function(el){el.innerHTML=d[el.dataset.i18nHtml]});
  document.querySelectorAll('.seg button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.lang===l))});
  document.title=l==='ru'?'Silva — экосистема лёгких нативных утилит для macOS':'Silva — an ecosystem of lightweight native macOS utilities';
  renderCounts();
}
document.querySelectorAll('.seg button').forEach(function(b){b.addEventListener('click',function(){applyLang(b.dataset.lang)})});

/* ---------- downloads ---------- */
var stats=null; // {total, assets:{name:count}}
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var shown={};
function fmt(n){return new Intl.NumberFormat(lang==='ru'?'ru-RU':'en-US').format(n)}
function animate(el,to){
  var from=shown[el.dataset.count]||0;shown[el.dataset.count]=to;
  if(reduce||from===to){el.textContent=fmt(to);return}
  var t0=performance.now(),dur=900;
  (function step(t){var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);
    el.textContent=fmt(Math.round(from+(to-from)*e));if(p<1)requestAnimationFrame(step)})(t0);
}
function renderCounts(){
  if(!stats)return;
  document.querySelectorAll('[data-count]').forEach(function(el){
    var k=el.dataset.count,v=k==='total'?stats.total:stats.assets[k];
    if(typeof v==='number'){
      if(shown[k]===v)el.textContent=fmt(v);else animate(el,v);
    }else el.textContent='0';
  });
}
function compute(releases){
  var s={total:0,assets:{}};
  releases.forEach(function(r){(r.assets||[]).forEach(function(a){
    s.total+=a.download_count||0;
    s.assets[a.name]=(s.assets[a.name]||0)+(a.download_count||0);
  })});
  return s;
}
function load(){
  var KEY='silva-stats-v1',cached=null;
  try{cached=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
  if(cached&&cached.s){stats=cached.s;renderCounts();if(Date.now()-cached.t<10*60*1000)return}
  var all=[];
  (function page(n){
    fetch(API+'?per_page=100&page='+n,{headers:{Accept:'application/vnd.github+json'}})
      .then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
      .then(function(j){
        all=all.concat(j);
        if(j.length===100&&n<10)return page(n+1);
        stats=compute(all);renderCounts();
        try{localStorage.setItem(KEY,JSON.stringify({t:Date.now(),s:stats}))}catch(e){}
      })
      .catch(function(){/* keep cached or dashes */});
  })(1);
}

/* ---------- reveal ---------- */
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12}):null;
document.querySelectorAll('.reveal').forEach(function(el,i){
  if(io){el.style.transitionDelay=(i%3)*70+'ms';io.observe(el)}else el.classList.add('in');
});
document.getElementById('year').textContent=new Date().getFullYear();
applyLang(lang);
load();
})();
