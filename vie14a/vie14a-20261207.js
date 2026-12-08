(function(){var run=function(){
(function () {
var root = document.documentElement;
root.classList.add('js');
var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (calm) root.classList.add('is-calm');
var b = document.querySelector('.qac');
var v = b && document.getElementById(b.dataset.video);
function setBtn(p) { b.textContent = p ? '播放影片' : '暫停影片'; b.setAttribute('aria-pressed', p ? 'true' : 'false'); }
if (v && v.dataset.vimeo) {
if (calm) b.hidden = true;
var heroPaused = false;
b.addEventListener('click', function () {
var fr = v.querySelector('iframe'); heroPaused = !heroPaused;
if (fr) fr.contentWindow.postMessage(JSON.stringify({ method: heroPaused ? 'pause' : 'play' }), '*');
setBtn(heroPaused);
});
} else if (v) {
if (calm) { v.removeAttribute('autoplay'); v.pause(); setBtn(true); }
b.addEventListener('click', function () { if (v.paused) { v.play(); setBtn(false); } else { v.pause(); setBtn(true); } });
}
document.querySelectorAll('[data-tabs]').forEach(function (rail, r) {
var list = rail.querySelector('[role=tablist]');
var panels = rail.querySelectorAll('.qf');
panels.forEach(function (p, i) {
var t = document.createElement('button');
t.type = 'button'; t.className = 'qag'; t.setAttribute('role', 'tab');
t.id = 'vh-tab-' + r + '-' + i; p.id = 'vh-panel-' + r + '-' + i;
t.setAttribute('aria-controls', p.id); p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', t.id);
t.textContent = p.dataset.name;
t.addEventListener('click', function () { pick(i); });
t.addEventListener('keydown', function (e) {
var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
if (n === null) return; e.preventDefault(); n = (n + panels.length) % panels.length; pick(n); list.children[n].focus();
});
list.appendChild(t);
});
function pick(n) {
panels.forEach(function (p, i) {
var on = i === n, t = list.children[i];
t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1;
p.setAttribute('aria-hidden', on ? 'false' : 'true');
});
}
pick(0);
});
var f = document.querySelector('.qau');
if (f) f.addEventListener('click', function () {
var box = document.createElement('div');
box.className = 'qb'; box.style.aspectRatio = '16 / 9';
var vid;
if (f.dataset.vimeoFilm) {
vid = document.createElement('iframe');
vid.src = 'https://player.vimeo.com/video/' + f.dataset.vimeoFilm + '?autoplay=1&dnt=1&title=0&byline=0&portrait=0';
vid.allow = 'autoplay; fullscreen; picture-in-picture'; vid.allowFullscreen = true; vid.title = '行程影片';
vid.style.cssText = 'display:block;width:100%;height:100%;border:0';
} else {
vid = document.createElement('video');
vid.src = f.dataset.film; vid.controls = true; vid.autoplay = true; vid.playsInline = true;
vid.setAttribute('aria-label', '行程影片');
}
box.appendChild(vid); f.replaceWith(box); vid.focus();
});
var notes = document.querySelectorAll('.qm a');
var secs = [].map.call(notes, function (n) { return document.getElementById(n.dataset.sec); });
var head = document.querySelector('.qbn');
var xs = [].map.call(notes, function (n) { return parseFloat(n.style.getPropertyValue('--x')) / 100; });
function markStaff() {
var mid = innerHeight * 0.35, on = -1;
secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < mid) on = i; });
if (head) {
if (on < 0 || !secs[on]) head.classList.remove('is-live');
else {
var b0 = secs[on].getBoundingClientRect();
var t1 = secs[on + 1] ? secs[on + 1].getBoundingClientRect().top : b0.bottom;
var f = Math.min(1, Math.max(0, (mid - b0.top) / Math.max(1, t1 - b0.top)));
var x1 = on + 1 < xs.length ? xs[on + 1] : 0.99;
head.style.transform = 'translateX(' + ((xs[on] + f * (x1 - xs[on])) * head.parentNode.offsetWidth).toFixed(1) + 'px)';
head.classList.add('is-live');
}
}
notes.forEach(function (n, i) {
n.classList.toggle('is-on', i === on);
n.classList.toggle('is-past', i < on);
if (i === on) n.setAttribute('aria-current', 'location'); else n.removeAttribute('aria-current');
});
}
var prints = document.querySelectorAll('.qa, .qah figure, .qo figure');
if (!calm && 'IntersectionObserver' in window) {
root.classList.add('is-rise');
var io = new IntersectionObserver(function (es) {
es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
}, { rootMargin: '0px 0px -8% 0px' });
prints.forEach(function (p) { io.observe(p); });
}
var stage = document.querySelector('.qz');
var mats = document.querySelectorAll('.qb:not(.qbz) > img');
var details = document.querySelectorAll('.qd');
var ticking = false;
var seals = [].slice.call(document.querySelectorAll('.qp img'));
function prepPrint() {
document.querySelectorAll('.vh details').forEach(function (d) { d.open = true; });
document.querySelectorAll('.vh img[loading]').forEach(function (i) { i.loading = 'eager'; });
}
if (document.getElementById('travel-print') || /[?&]action=print/.test(location.search)) prepPrint();
addEventListener('beforeprint', prepPrint);
var hangs = [].slice.call(document.querySelectorAll('.qe'));
function bleed() {
hangs.forEach(function (h) { var l = h.getBoundingClientRect().left; h.style.setProperty('--bleed', Math.max(0, Math.round(l)) + 'px'); });
}
if (hangs.length) { bleed(); addEventListener('resize', bleed); addEventListener('load', bleed); }
if (calm) document.querySelectorAll('video.qcr').forEach(function (v) { v.removeAttribute('autoplay'); v.pause(); });
function frame() {
ticking = false;
var vh = innerHeight;
if (stage && !calm) {
var r = stage.getBoundingClientRect();
var p = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
stage.style.setProperty('--p', p.toFixed(3));
}
if (!calm) mats.forEach(function (img) {
var b = img.parentNode.getBoundingClientRect();
if (b.bottom < -50 || b.top > vh + 50) return;
var k = ((b.top + b.height / 2) - vh / 2) / vh;
img.style.transform = 'translate3d(0,' + (k * -7).toFixed(2) + '%,0) scale(1.14)';
});
if (!calm) details.forEach(function (d) {
var b = d.parentNode.getBoundingClientRect();
if (b.bottom < -80 || b.top > vh + 80) return;
var k = ((b.top + b.height / 2) - vh / 2) / vh;
d.style.transform = 'translate3d(0,' + (k * -40).toFixed(1) + 'px,0)';
});
if (!calm) seals.forEach(function (d) {
var b = d.getBoundingClientRect();
if (b.bottom < -80 || b.top > vh + 80) return;
var k = ((b.top + b.height / 2) - vh / 2) / vh;
d.style.transform = 'rotate(' + (k * -24).toFixed(1) + 'deg) scale(1.08)';
});
markStaff();
}
var bar = document.querySelector('.qaj');
function setBar() { if (bar) root.style.setProperty('--bar-h', bar.offsetHeight + 'px'); }
setBar(); addEventListener('resize', setBar);
function setVw() { root.style.setProperty('--vw', document.documentElement.clientWidth + 'px'); }
setVw(); addEventListener('resize', setVw);
var vr = document.querySelector('.vh ') || document.body, siteTop = -1;
function probeTop() {
var t = 0, el = null, els = document.elementsFromPoint ? document.elementsFromPoint(6, 4) : [document.elementFromPoint(6, 4)];
for (var i = 0; i < els.length; i++) { if (els[i] && !vr.contains(els[i]) && !(window.__vq && window.__vq.contains(els[i]))) { el = els[i]; break; } }
if (el) {
while (el && el !== document.body && el !== document.documentElement) {
var ps = getComputedStyle(el).position;
if (ps == 'fixed' || ps == 'sticky') t = Math.max(t, Math.round(el.getBoundingClientRect().bottom));
el = el.parentElement;
}
}
if (t > innerHeight / 3) t = 0;
if (matchMedia('(max-width: 820px)').matches && t < siteTop) return;
if (t !== siteTop) { siteTop = t; root.style.setProperty('--site-top', t + 'px'); }
}
var pt = 0;
probeTop(); addEventListener('load', probeTop); addEventListener('resize', probeTop);
addEventListener('scroll', function () { if (!pt) pt = requestAnimationFrame(function () { pt = 0; probeTop(); }); }, { passive: true });
var TEL = [['台北', '02-7741-5198', '+886277415198'], ['台中', '04-3509-3955', '+886435093955'], ['高雄', '07-9735-398', '+88679735398']];
var qk = document.createElement('nav');
qk.className = 'qn'; qk.setAttribute('aria-label', '快速聯絡與工具');
qk.innerHTML = '<button type="button" class="qbo" aria-label="聯絡我們與快速工具" aria-expanded="false">聯絡</button>'
+ '<a class="qcp" href="https://lin.ee/VmT3y1Bv" target="_blank" rel="noopener noreferrer" aria-label="用 LINE 諮詢">LINE</a>'
+ TEL.map(function (t) { return '<a href="tel:' + t[2] + '" aria-label="撥打' + t[0] + ' ' + t[1] + '">' + t[0] + '</a>'; }).join('')
+ '<button type="button" data-q="s" aria-label="分享此頁">分享</button><a href="/TRAVEL/favourites.html">最愛</a><a href="/TRAVEL/planning.html">客製</a>'
+ '<button type="button" data-q="u" aria-label="回到頂部">頂部</button>';
vr.appendChild(qk); window.__vq = qk;
var qt = qk.querySelector('.qbo'), qm, hv = matchMedia('(hover:hover) and (pointer:fine)');
function qo(o) { qk.classList.toggle('is-open', o); qt.setAttribute('aria-expanded', o ? 'true' : 'false'); }
qt.addEventListener('click', function () { qo(hv.matches || !qk.classList.contains('is-open')); });
qk.addEventListener('mouseenter', function () { if (hv.matches) { clearTimeout(qm); qo(true); } });
qk.addEventListener('mouseleave', function () { if (hv.matches) qm = setTimeout(function () { qo(false); }, 350); });
document.addEventListener('click', function (e) { if (!qk.contains(e.target)) qo(false); });
document.addEventListener('keydown', function (e) { if (e.key == 'Escape') qo(false); });
qk.querySelector('[data-q="s"]').addEventListener('click', function () {
qo(false); var u = location.href;
if (navigator.share) navigator.share({ title: document.title, url: u }).catch(function () {});
else { if (navigator.clipboard) navigator.clipboard.writeText(u); prompt('此頁連結', u); }
});
qk.querySelector('[data-q="u"]').addEventListener('click', function () { qo(false); scrollTo({ top: 0, behavior: 'smooth' }); });
function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
frame();
})();
;
(function () {
var el = document.getElementById('vh-map'); if (!el) return;
var stops = [["維也納",48.2082,16.3738,"/data/images/202612/VIE14A/vie14a-route-01.jpg"],["新錫德爾湖",47.948,16.844,"/data/images/202612/VIE14A/vie14a-route-02.jpg"],["格拉茨",47.0707,15.4395,"/data/images/202612/VIE14A/vie14a-route-03.jpg"],["克拉根福",46.6247,14.3053,"/data/images/202612/VIE14A/vie14a-route-04.jpg"],["薩爾斯堡",47.8095,13.055,"/data/images/202612/VIE14A/vie14a-route-05.jpg"],["哈萊因鹽礦",47.6672,13.103,"/data/images/202612/VIE14A/vie14a-route-06.jpg"],["哈修塔特",47.5622,13.6493,"/data/images/202612/VIE14A/vie14a-route-07.jpg"],["克魯姆洛夫",48.8127,14.3175,"/data/images/202612/VIE14A/vie14a-route-08.jpg"],["皮爾森",49.7384,13.3736,"/data/images/202612/VIE14A/vie14a-route-09.jpg"],["瑪麗亞溫泉市",49.9646,12.7012,"/data/images/202612/VIE14A/vie14a-route-10.jpg"],["卡羅維瓦利",50.2319,12.872,"/data/images/202612/VIE14A/vie14a-route-11.jpg"],["布拉格",50.087,14.4208,"/data/images/202612/VIE14A/vie14a-route-12.jpg"],["庫特納霍拉",49.9481,15.2682,"/data/images/202612/VIE14A/vie14a-route-13.jpg"],["萊德尼采",48.8018,16.8054,"/data/images/202612/VIE14A/vie14a-route-14.jpg"],["杜恩斯坦",48.3953,15.5197,"/data/images/202612/VIE14A/vie14a-route-15.jpg"]];
var map, markers = [];
function css(v) { return getComputedStyle(document.documentElement).getPropertyValue(v).trim(); }
function boot() {
var L = window.L; if (!L || map) return;
map = L.map(el, { zoomSnap: 0.25, scrollWheelZoom: false, dragging: !L.Browser.mobile, tap: !L.Browser.mobile });
map.attributionControl.setPrefix(false);
var esri = function () { return L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', { maxZoom: 18, className: 'qch', attribution: '地圖 &copy; Esri 與資料提供者、<a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> 貢獻者' }); };
var tiles, bad = 0;
if (location.protocol === 'file:') { tiles = esri().addTo(map); }
else {
tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, className: 'qch', attribution: '地圖資料 &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> 貢獻者' }).addTo(map);
tiles.on('tileerror', function () { if (++bad === 3) { map.removeLayer(tiles); tiles = esri().addTo(map); } });
}
var line = stops.map(function (s) { return [s[1], s[2]]; }); line.push(line[0]);
L.polyline(line, { className: 'qcm', weight: 4, opacity: 0.9, dashArray: '1 9', lineCap: 'round' }).addTo(map);
stops.forEach(function (s, i) {
var icon = L.divIcon({ className: 'qba' + (i === 0 ? ' is-home' : ''), iconSize: [52, 52], iconAnchor: [26, 26], popupAnchor: [0, -26],
html: '<span class="qbh" style="background-image:url(' + s[3] + ')"></span><b>' + (i + 1) + '</b>' });
var m = L.marker([s[1], s[2]], { icon: icon, title: (i + 1) + ' ' + s[0], keyboard: true, riseOnHover: true }).addTo(map);
m.bindTooltip((i + 1) + '　' + s[0], { direction: 'top', offset: [0, -28] });
m.bindPopup('<img class="qcg" src="' + s[3] + '" alt=""><b class="qcl">' + (i + 1) + '　' + s[0] + (i === 0 ? '（出發與返程）' : '') + '</b>');
markers.push(m);
});
var fit = function () { map.invalidateSize(); map.fitBounds(L.latLngBounds(line), { padding: [40, 40] }); };
fit(); setTimeout(fit, 300);
map.on('click', function () { map.scrollWheelZoom.enable(); });
el.addEventListener('mouseleave', function () { map.scrollWheelZoom.disable(); });
}
document.querySelectorAll('.qr button').forEach(function (b) {
b.addEventListener('click', function () {
if (!map) return; var i = +b.dataset.stop, s = stops[i];
map.flyTo([s[1], s[2]], 11, { duration: 0.8 }); markers[i].openPopup();
el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
});
});
function load() {
if (window.L) return boot();
var c = document.createElement('link'); c.rel = 'stylesheet'; c.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'; document.head.appendChild(c);
var j = document.createElement('script'); j.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'; j.onload = boot; document.head.appendChild(j);
}
if ('IntersectionObserver' in window) {
var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); load(); } }, { rootMargin: '600px 0px' });
io.observe(el);
} else load();
})();
;
(function () {
var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var boxes = [].slice.call(document.querySelectorAll('.qaf[data-vimeo]'));
if (calm || !boxes.length) return;
function mount(box) {
if (box.querySelector('iframe')) return;
var f = document.createElement('iframe');
f.src = 'https://player.vimeo.com/video/' + box.dataset.vimeo + '?background=1&autoplay=1&loop=1&muted=1&dnt=1';
f.title = box.dataset.title || '影片'; f.allow = 'autoplay; fullscreen; picture-in-picture'; f.setAttribute('tabindex', '-1');
box.appendChild(f);
}
window.addEventListener('message', function (e) {
if (!/vimeo\.com$/.test(new URL(e.origin).hostname)) return;
var d = e.data; if (typeof d === 'string') { try { d = JSON.parse(d); } catch (x) { return; } }
boxes.forEach(function (box) {
var f = box.querySelector('iframe'); if (!f || f.contentWindow !== e.source) return;
if (d.event === 'ready') f.contentWindow.postMessage(JSON.stringify({ method: 'addEventListener', value: 'play' }), '*');
if (d.event === 'play' || d.event === 'playProgress') box.classList.add('is-playing');
});
});
if ('IntersectionObserver' in window) {
var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { mount(en.target); io.unobserve(en.target); } }); }, { rootMargin: '400px 0px' });
boxes.forEach(function (b) { io.observe(b); });
} else boxes.forEach(mount);
})();
};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();})();