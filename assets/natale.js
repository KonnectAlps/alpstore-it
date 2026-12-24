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
