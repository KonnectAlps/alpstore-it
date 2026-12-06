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
