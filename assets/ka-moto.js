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
