// AlpStore — movimento leggero: le sezioni compaiono mentre si scorre (come konnectalps.it).
(function () {
  var el = document.querySelectorAll('.ks [data-su]');
  if (!el.length) return;
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.forEach(function (e) { e.classList.add('vista'); });
    return;
  }
  var io = new IntersectionObserver(function (voci) {
    voci.forEach(function (v) { if (v.isIntersecting) { v.target.classList.add('vista'); io.unobserve(v.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  el.forEach(function (e) { io.observe(e); });
})();
// Fisarmonica, vetrina con miniature, filtri, schede-numero e terminale che scrive.
(function () {
  document.querySelectorAll('.ks .fisa').forEach(function (f) {
    var it = f.querySelectorAll('.fi');
    it.forEach(function (x) {
      var apri = function () { it.forEach(function (y) { y.classList.toggle('aperta', y === x); y.setAttribute('aria-expanded', y === x); }); };
      x.addEventListener('click', apri); x.addEventListener('mouseenter', function () { if (matchMedia('(hover:hover)').matches) apri(); });
    });
  });
  document.querySelectorAll('.ks .vetr').forEach(function (v) {
    var D = JSON.parse(v.querySelector('script[type="application/json"]').textContent);
    var img = v.querySelector('.gr-f img'), t = v.querySelector('.txt');
    v.querySelectorAll('.min button').forEach(function (b, i) {
      b.addEventListener('click', function () {
        v.querySelectorAll('.min button').forEach(function (c) { c.setAttribute('aria-pressed', c === b); });
        img.style.opacity = 0;
        setTimeout(function () { img.src = D[i].img; img.alt = D[i].t; t.querySelector('.ov').textContent = D[i].o; t.querySelector('h3').textContent = D[i].t; t.querySelector('p.d').textContent = D[i].d; img.style.opacity = 1; }, 220);
      });
    });
  });
  document.querySelectorAll('.ks [data-filtri]').forEach(function (g) {
    var bs = g.querySelectorAll('.filtri button'), cs = g.querySelectorAll('[data-g]');
    bs.forEach(function (b) {
      b.addEventListener('click', function () {
        bs.forEach(function (c) { c.setAttribute('aria-pressed', c === b); });
        cs.forEach(function (c) { c.hidden = b.dataset.f !== 'tutti' && c.dataset.g.indexOf(b.dataset.f) < 0; });
      });
    });
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (v) { v.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('vista'); io.unobserve(x.target); } }); }, { threshold: .5 });
    document.querySelectorAll('.ks .striscia .sn').forEach(function (s) { io.observe(s); });
    document.querySelectorAll('.ks .term[data-righe]').forEach(function (t) {
      var r = JSON.parse(t.dataset.righe); t.textContent = '';
      var o = new IntersectionObserver(function (v) {
        if (!v[0].isIntersecting) return; o.disconnect();
        var i = 0, scrivi = function () { if (i >= r.length) return; var d = document.createElement('div'); d.innerHTML = r[i++]; t.appendChild(d); setTimeout(scrivi, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 380); };
        scrivi();
      }, { threshold: .4 }); o.observe(t);
    });
  }
})();
// Pagine servizio sul modello konnectalps.it: passi del palco, linguette, giostra con frecce, metodo, parallasse, chiaro→scuro.
(function () {
  var piano = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // gruppi a scelta: [data-scelta] con bottoni e un JSON di contenuti; [data-t="campo"] riceve il testo, img[data-t="img"] la foto
  document.querySelectorAll('.ks [data-scelta]').forEach(function (g) {
    var D = JSON.parse(g.querySelector('script[type="application/json"]').textContent);
    var bs = g.querySelectorAll('[data-scelta-b] button'), cur = 0, timer;
    var mostra = function (i) {
      cur = i;
      bs.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); });
      var el = g.querySelectorAll('[data-t]');
      el.forEach(function (x) { x.style.opacity = 0; });
      setTimeout(function () {
        el.forEach(function (x) {
          var k = x.dataset.t, v = D[i][k]; if (v == null) return;
          if (x.tagName === 'IMG') { if (v === '') { x.style.display = 'none'; return; } x.style.display = ''; x.src = v; x.classList.toggle('ph', /pexels|\/foto\//.test(v)); x.alt = D[i].alt || ''; } else x.innerHTML = v;
          x.style.opacity = 1;
        });
      }, piano ? 0 : 300);
    };
    bs.forEach(function (b, i) { b.addEventListener('click', function () { clearInterval(timer); mostra(i); }); });
    if (g.hasAttribute('data-auto') && !piano) {
      timer = setInterval(function () { mostra((cur + 1) % bs.length); }, 5000);
      g.addEventListener('pointerenter', function () { clearInterval(timer); });
    }
  });
  // giostra con frecce
  document.querySelectorAll('.ks [data-giostra]').forEach(function (w) {
    var tr = w.querySelector('.giostra-n'), p = w.querySelector('.frecce button:first-child'), n = w.querySelector('.frecce button:last-child');
    var passo = function () { var c = tr.querySelector('.gn'); return c ? c.offsetWidth + 16 : 300; };
    var agg = function () { p.disabled = tr.scrollLeft < 8; n.disabled = tr.scrollLeft + tr.clientWidth > tr.scrollWidth - 8; };
    p.addEventListener('click', function () { tr.scrollBy({ left: -passo(), behavior: piano ? 'auto' : 'smooth' }); });
    n.addEventListener('click', function () { tr.scrollBy({ left: passo(), behavior: piano ? 'auto' : 'smooth' }); });
    tr.addEventListener('scroll', agg, { passive: true }); agg();
  });
  // metodo: la scheda attiva cambia da sola finché non ci passi sopra
  document.querySelectorAll('.ks .metodo').forEach(function (m) {
    var c = m.children, i = 0, t; if (!c.length || piano) return;
    c[0].classList.add('on');
    t = setInterval(function () { c[i].classList.remove('on'); i = (i + 1) % c.length; c[i].classList.add('on'); }, 2600);
    m.addEventListener('pointerenter', function () { clearInterval(t); [].forEach.call(c, function (x) { x.classList.remove('on'); }); });
  });
  if (piano) return;
  // parallasse leggera: --p da 0 a 1 mentre l'elemento attraversa lo schermo
  var par = document.querySelectorAll('.ks .palco, .ks .coppia .cr, .ks .allarga');
  var chiari = document.querySelectorAll('.ks .chiaro'), bui = document.querySelectorAll('.ks [data-buio]');
  var giro = function () {
    var h = innerHeight;
    par.forEach(function (e) { var r = e.getBoundingClientRect(); var v = Math.min(1, Math.max(0, (h - r.top) / (h + r.height))); e.style.setProperty('--p', v.toFixed(3)); });
    var dentro = false;
    bui.forEach(function (b) { var r = b.getBoundingClientRect(); if (r.top < h * .55 && r.bottom > h * .45) dentro = true; });
    chiari.forEach(function (c) { c.classList.toggle('buio', dentro); });
  };
  var att = false;
  addEventListener('scroll', function () { if (!att) { att = true; requestAnimationFrame(function () { giro(); att = false; }); } }, { passive: true });
  giro();
})();
// Pannello cifre: i numeri salgono quando il pannello entra nello schermo.
(function () {
  var el = document.querySelectorAll('.ks [data-conta]');
  if (!el.length || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches || /bot|crawl|spider|slurp|inspection|lighthouse|headless/i.test(navigator.userAgent)) return;
  var io = new IntersectionObserver(function (v) {
    v.forEach(function (x) {
      if (!x.isIntersecting) return; io.unobserve(x.target);
      var t = x.target, fine = +t.dataset.conta, t0 = performance.now(), dur = 1200;
      var f = function (now) { var k = Math.max(0, Math.min(1, (now - t0) / dur)); t.textContent = Math.round(fine * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); };
      t.textContent = '0'; requestAnimationFrame(f);
    });
  }, { threshold: .6 });
  el.forEach(function (e) { io.observe(e); });
})();
// Foto della home che cambiano: una casella alla volta, in dissolvenza, solo se la sezione è sullo schermo.
(function () {
  var ul = document.querySelector('.ks .eroe[data-giro]');
  if (!ul || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var pool = JSON.parse(ul.querySelector('script').textContent), li = ul.querySelectorAll('li'), k = 0, visibile = false;
  var mostrati = function () { return [].map.call(li, function (l) { return l.querySelector('img').getAttribute('src'); }); };
  new IntersectionObserver(function (v) { visibile = v[0].isIntersecting; }).observe(ul);
  setInterval(function () {
    if (!visibile || document.hidden) return;
    var ora = mostrati(), cand = pool.filter(function (p) { return ora.indexOf(p.i) < 0; });
    if (!cand.length) return;
    var p = cand[Math.floor(Math.random() * cand.length)], l = li[k], img = l.querySelector('img');
    k = (k + 1) % li.length;
    var pre = new Image();
    pre.onload = function () {
      img.style.transition = 'opacity .5s'; img.style.opacity = 0;
      setTimeout(function () {
        img.src = p.i; img.alt = p.n;
        l.querySelector('.did').textContent = p.n;
        l.querySelector('a.copri').href = '/prodotti/' + p.u + '/'; l.querySelector('a.copri').setAttribute('aria-label', p.n);
        var b = l.querySelector('.bollo');
        if (p.ai && !b) { b = document.createElement('span'); b.className = 'bollo'; b.textContent = 'Λ AI'; l.insertBefore(b, l.children[1]); }
        if (!p.ai && b) b.remove();
        img.style.opacity = 1;
      }, 500);
    };
    pre.src = p.i;
  }, 2600);
})();
