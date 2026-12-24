/* AlpStore, vestito di Natale: luci, neve leggera e invito al film. Si spegne da solo il 7 gennaio 2027.
   Per toglierlo prima: cancellare il caricamento in fondo a docs.js. */
(function () {
  if (window.self !== window.top || window.__natale) return;
  window.__natale = 1;
  var prova = /[?&]natale=1/.test(location.search), oggi = new Date();
  if (!prova && (oggi < new Date(2026, 11, 20) || oggi >= new Date(2027, 0, 7))) return;
  var testa = document.querySelector('header');
  if (!testa) return;
  var fermo = matchMedia('(prefers-reduced-motion: reduce)').matches, NS = 'http://www.w3.org/2000/svg';

  var css = document.createElement('style');
  css.textContent =
    /* il tema chiaro del sito inverte i colori della pagina: qui si invertono di nuovo per tenerli veri */
    'html[data-theme=light] #nt-luci,html[data-theme=light] #nt-inv{filter:invert(1) hue-rotate(180deg)}' +
    '#nt-luci{position:absolute;left:0;right:0;top:100%;height:46px;overflow:hidden;pointer-events:none;z-index:3}' +
    '#nt-luci svg{display:block}' +
    '#nt-luci .l{animation:nt-l 3.6s ease-in-out infinite}' +
    '@keyframes nt-l{0%,100%{opacity:1}50%{opacity:.45}}' +
    '#nt-neve{position:absolute;left:0;top:0;width:100%;pointer-events:none;z-index:2}' +
    'html[data-theme=light] #nt-neve{opacity:.35}' +
    '#nt-inv{position:fixed;z-index:60;left:max(16px,env(safe-area-inset-left,0px));bottom:max(16px,env(safe-area-inset-bottom,0px));display:flex;align-items:center;max-width:calc(100vw - 32px);box-sizing:border-box;background:#111;border:1px solid #363636;border-radius:18px;overflow:hidden;font-family:"KA Sans","DejaVu Sans",Verdana,sans-serif}' +
    '#nt-inv a{display:flex;align-items:center;gap:14px;color:#fff;text-decoration:none;padding:10px 6px 10px 10px}' +
    '#nt-inv img{width:48px;height:64px;object-fit:cover;border-radius:10px;display:block}' +
    '#nt-inv b{display:block;font-size:16px;line-height:1.25}' +
    '#nt-inv span span{display:block;font-size:14px;line-height:1.35;color:#c4dfd8;margin-top:3px}' +
    '#nt-inv button{align-self:stretch;width:44px;border:0;background:none;color:#a0a0a0;font:400 22px/1 sans-serif;cursor:pointer}' +
    '#nt-inv button:hover{color:#fff}#nt-inv a:focus-visible,#nt-inv button:focus-visible{outline:2px solid #c4dfd8;outline-offset:-3px;border-radius:16px}' +
    'html[data-theme=light] .nt-v{filter:invert(1) hue-rotate(180deg)}' +
    '.nt-b{position:absolute;pointer-events:none;left:4px;top:-19px;width:36px;height:30.6px;overflow:visible;transform-origin:30% 90%;animation:nt-b 6s ease-in-out infinite}' +
    '@keyframes nt-b{0%,86%,100%{transform:rotate(0)}90%{transform:rotate(-7deg)}95%{transform:rotate(4deg)}}' +
    '.nt-c{position:absolute;left:5px;right:5px;top:-8px;width:calc(100% - 10px);height:17px;pointer-events:none;overflow:visible}' +
    '#nt-s{position:absolute;left:0;top:96px;width:210px;height:70px;pointer-events:none;z-index:3;transform:translateX(-260px);animation:nt-s 34s linear 1.5s infinite}' +
    '@keyframes nt-s{0%{transform:translate(-260px,46px) rotate(-5deg)}38%,100%{transform:translate(calc(100vw + 40px),-14px) rotate(-5deg)}}' +
    '@media(max-width:700px){#nt-s{width:150px;height:50px;top:84px}}' +
    '@media(prefers-reduced-motion:reduce){#nt-s{display:none}.nt-b{animation:none}}@media print{.nt-b,.nt-c,#nt-s{display:none}}' +
    '@media(prefers-reduced-motion:reduce){#nt-luci .l{animation:none}}@media print{#nt-luci,#nt-neve,#nt-inv{display:none}}';
  document.head.appendChild(css);

  /* luci appese sotto la testata */
  if (getComputedStyle(testa).position === 'static') testa.style.position = 'relative';
  var luci = document.createElement('div'), largo = 0;
  luci.id = 'nt-luci';
  luci.setAttribute('aria-hidden', 'true');
  testa.appendChild(luci);
  function appendi() {
    var w = document.documentElement.clientWidth;
    if (w === largo) return;
    largo = w;
    var n = Math.max(2, Math.round(w / 230)), p = w / n, filo = 'M0 0', punti = '', colori = ['#ffd9a0', '#c4dfd8', '#ffb072', '#ffe9c7'], k = 0;
    for (var i = 0; i < n; i++) {
      var x = i * p, giu = 30 + (i % 2) * 8;
      filo += ' Q' + (x + p / 2).toFixed(1) + ' ' + giu + ' ' + (x + p).toFixed(1) + ' 0';
      for (var j = 1; j < 6; j++) {
        var t = j / 6, cx = (x + p * t).toFixed(1), cy = 2 * t * (1 - t) * giu, c = colori[k++ % 4];
        punti += '<g class="l" style="animation-delay:-' + ((k * 0.73) % 3.6).toFixed(2) + 's"><circle cx="' + cx + '" cy="' + (cy + 7).toFixed(1) + '" r="11" fill="' + c + '" opacity=".16"/><path d="M' + cx + ' ' + (cy + 1).toFixed(1) + 'c4 4 4.5 11 0 13c-4.5-2-4-9 0-13z" fill="' + c + '"/></g>';
      }
    }
    luci.innerHTML = '<svg xmlns="' + NS + '" width="' + w + '" height="46" viewBox="0 0 ' + w + ' 46"><path d="' + filo + '" fill="none" stroke="#3f5a52" stroke-width="1.5"/>' + punti + '</svg>';
  }
  appendi();

  /* berretto sulla Λ del marchio */
  var tondo = testa.querySelector('a[href="/"] > span');
  if (tondo) {
    tondo.style.position = 'relative';
    tondo.insertAdjacentHTML('beforeend', '<svg class="nt-b nt-v" aria-hidden="true" viewBox="0 0 40 34"><path d="M3 24C4 11 12 3 21 4c8 .8 13 7 14.500 15.500l-3.500 1.500C30 15 28 12.500 25.500 11.500c1.500 4 2 8.500 1.500 13z" fill="#d92f3c"/><path d="M3 24C4 11 12 3 21 4c2 .2 3.800 .8 5.400 1.700C17 5 9.500 12 8.500 24z" fill="#ee4b57"/><path d="M25.500 11.500c1.500 4 2 8.500 1.500 13h-4c.8-5 .5-9-1-13.500z" fill="#a81f2b"/><rect x="0" y="21" width="30" height="8.500" rx="4.200" fill="#fff"/><circle cx="34" cy="23" r="5" fill="#fff"/><path d="M4 28c7 1.600 15 1.600 22 0M31.500 26c1.500 1.300 3.500 1.300 5 0" stroke="#cfdad7" stroke-width="1.200" fill="none" stroke-linecap="round"/></svg>');
  }

  /* neve sui pulsanti principali */
  document.querySelectorAll('a').forEach(function (a) {
    if (a.textContent.trim().indexOf('Progetta la tua soluzione') !== 0 || a.closest('footer')) return;
    if (getComputedStyle(a).position === 'static') a.style.position = 'relative';
    a.insertAdjacentHTML('beforeend', '<svg class="nt-c nt-v" aria-hidden="true" viewBox="0 0 240 17" preserveAspectRatio="none"><path d="M2 10C1 4 9 2 16 4c8-5 24-5 34-1 12-4 30-3 40 0 14-4 32-3 44 0 12-4 28-3 38 0 12-4 30-3 42 1 9-3 24-2 24 5 0 6-6 6-9 3-3 5-10 5-13 0-6 3-12 3-18 0-3 6-12 6-15 0-10 3-22 3-32 0-3 4-9 4-12 0-12 3-24 3-36 1-3 6-13 6-16 0-10 2-20 2-30-1-3 5-11 5-14 0-8 3-16 3-22 0-5 4-13 4-19-2z" fill="#fff"/></svg>');
  });

  /* la slitta attraversa il cielo con la scia menta */
  if (!fermo) {
    var renna = function (x) { return '<g transform="translate(' + x + ' 0)"><path d="M0 34c-1-4 3-6 8-6l12-1c3 0 4-3 6-6l3-5c1-2 3-3 5-2l5 3c1 1 0 3-2 3l-4 0-3 8c-1 4-3 7-6 8l-1 0 6 6 7 1-.5 1.600-8-.6-8-6.500-8 0-5 5 1 7-1.800.3-2-8 4-6c-3-1-5-1-6.500-1.800zM33 14c-3-3-3-7-1-10M32.500 8l-5-3M34.500 14c1-4 4-6 8-7M38 9.500l1-5"/></g>'; };
    document.body.insertAdjacentHTML('beforeend', '<div id="nt-s" class="nt-v" aria-hidden="true"><svg viewBox="0 0 250 84" width="100%" height="100%" style="overflow:visible"><defs><linearGradient id="nt-g"><stop offset="0" stop-color="#c4dfd8" stop-opacity="0"/><stop offset="1" stop-color="#c4dfd8"/></linearGradient></defs><path d="M-190 78C-110 78-20 74 60 60M-190 70C-110 70-20 66 40 56" stroke="url(#nt-g)" stroke-width="2.500" fill="none"/><g fill="#e9f3f0" stroke="#e9f3f0" stroke-width="1.600" stroke-linejoin="round" stroke-linecap="round">' + renna(150) + renna(200) + '<path d="M22 26c8 0 9 6 12 14l30 1c6 0 7-7 13-8-2 8-3 17-11 20l-32 1C24 54 20 40 16 32c-1-4 2-6 6-6z"/><path d="M20 62h54c7 0 10-4 9-9M36 54v8M62 53v9" fill="none" stroke-width="2.200"/><path d="M80 38C105 40 130 34 152 30M80 42c40 4 90-2 122-12" fill="none" stroke-width="1"/><circle cx="36" cy="30" r="9"/><circle cx="29" cy="24" r="6"/></g><path d="M50 41c-1-9 2-15 8-16 7 0 10 6 10 16z" fill="#e2414d"/><circle cx="60" cy="20" r="5" fill="#ffe1c9"/><path d="M54 19c0-7 5-9 9-7-5 0-9 3-13 8-2-4 0-1 4-1zM55 18l11-1c0-4-3-6-6-6s-5 3-5 7z" fill="#e2414d"/><path d="M55 23c1 6 9 6 10 0z" fill="#fff"/></svg></div>');
    var cielo = document.getElementById('nt-s');
    if (getComputedStyle(document.body).position === 'static') document.body.style.position = 'relative';
    var riga = document.createElement('div');
    riga.id = 'nt-cielo'; riga.style.cssText = 'position:absolute;left:0;right:0;top:0;height:260px;overflow:hidden;pointer-events:none;z-index:3';
    document.body.appendChild(riga); riga.appendChild(cielo);
  }

  /* neve solo sulla prima schermata, ferma quando non si vede */
  if (!fermo) {
    var tela = document.createElement('canvas'), d = tela.getContext('2d'), f = [], vivo = false, vista = true, W, H, ultimo = 0;
    tela.id = 'nt-neve';
    tela.setAttribute('aria-hidden', 'true');
    if (getComputedStyle(document.body).position === 'static') document.body.style.position = 'relative';
    document.body.appendChild(tela);
    var misura = function () {
      W = document.documentElement.clientWidth; H = Math.min(innerHeight, 900);
      tela.width = W; tela.height = H; tela.style.height = H + 'px';
      var n = Math.min(70, Math.round(W / 14));
      f = [];
      for (var i = 0; i < n; i++) f.push({ x: Math.random() * W, y: Math.random() * H, r: 0.7 + Math.random() * 1.9, v: 14 + Math.random() * 26, o: Math.random() * 6.3 });
    };
    var passo = function (t) {
      if (!vivo) return;
      requestAnimationFrame(passo);
      if (t - ultimo < 33) return;
      var dt = Math.min(0.1, (t - ultimo) / 1000);
      ultimo = t;
      d.clearRect(0, 0, W, H);
      d.fillStyle = '#fff';
      f.forEach(function (s) {
        s.y += s.v * dt; s.x += Math.sin(t / 1600 + s.o) * 9 * dt;
        if (s.y > H + 4) { s.y = -4; s.x = Math.random() * W; }
        d.globalAlpha = 0.75 * Math.min(1, (H - s.y) / 160 + 0.02);
        if (d.globalAlpha > 0) { d.beginPath(); d.arc(s.x, s.y, s.r, 0, 6.3); d.fill(); }
      });
    };
    var regola = function () {
      var ora = vista && !document.hidden;
      if (ora && !vivo) { vivo = true; requestAnimationFrame(passo); } else if (!ora) vivo = false;
    };
    misura();
    if ('IntersectionObserver' in window) new IntersectionObserver(function (v) { vista = v[0].isIntersecting; regola(); }).observe(tela);
    document.addEventListener('visibilitychange', regola);
    regola();
  }
  var attesa;
  addEventListener('resize', function () { clearTimeout(attesa); attesa = setTimeout(function () { var p = largo; appendi(); if (p !== largo && misura) misura(); }, 200); });

  /* invito al film */
  var visto = false;
  try { visto = localStorage.getItem('nt-inv') === '1'; } catch (e) {}
  if (visto && !prova) return;
  var inv = document.createElement('aside');
  inv.id = 'nt-inv';
  inv.setAttribute('aria-label', 'Auguri di Natale');
  inv.innerHTML = '<a href="/natale/"><img src="/natale/miniatura.jpg" alt="" width="48" height="64"><span><b>Buon Natale da AlpStore</b><span>Guarda il film, 38 secondi</span></span></a><button type="button" aria-label="Chiudi">×</button>';
  inv.querySelector('button').onclick = function () { inv.remove(); try { localStorage.setItem('nt-inv', '1'); } catch (e) {} };
  document.body.appendChild(inv);
})();
