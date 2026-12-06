// AlpStore — comparsa allo scorrimento per le pagine interne (anteprima della nuova grafica).
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  var el = document.querySelectorAll('main section h2, main section > div > div, main article, main [style*="border-radius: 16px"]');
  var io = new IntersectionObserver(function (v) {
    v.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('vista'); io.unobserve(x.target); } });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
  el.forEach(function (e) {
    var r = e.getBoundingClientRect();
    if (r.top < innerHeight) return; // quello già visibile resta fermo
    e.classList.add('ka-su'); io.observe(e);
  });
})();
