(function () {
  var ins = document.querySelectorAll('#calc input'), righe = document.querySelectorAll('.cc-r'), COL = __COL__;
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, shown = 0, raf = 0;
  function fmt(n) { return n < 10 ? n.toFixed(1).replace('.', ',') : Math.round(n).toLocaleString('it-IT') }
  function tween(to) {
    var t = document.getElementById('tot'), t2 = document.getElementById('tot2'); cancelAnimationFrame(raf);
    if (rm || Math.abs(to - shown) < 0.005) { shown = to; t.textContent = t2.textContent = fmt(to); return }
    var from = shown, t0 = performance.now();
    (function f(now) { var k = Math.min(1, (now - t0) / 450), e = 1 - Math.pow(1 - k, 3), v = k < 1 ? from + (to - from) * e : to; t.textContent = t2.textContent = fmt(v); shown = v; if (k < 1) raf = requestAnimationFrame(f) })(t0)
  }
  function up() {
    var gb = 0, n = 0, big = 0, parts = [];
    ins.forEach(function (i) { var q = Math.max(0, Math.min(999, parseInt(i.value) || 0)); var g = parseFloat(i.dataset.gb); gb += q * g; n += q; if (g >= 5) big += q; parts.push([q * g, q]) });
    tween(gb); document.getElementById('lin').textContent = document.getElementById('lin2').textContent = n + (n == 1 ? ' apparato' : ' apparati');
    var s = 'Inserisci i tuoi apparati per vedere la soluzione consigliata.';
    if (n > 0) { if (big == 0) s = 'Ti basta <b>Alps IoT</b>: pochi dati, linee economiche, tutto in rete privata.'; else if (gb > 1000) s = 'Oltre 1 TB al mese: servono più linee 5G o un <b>progetto dedicato</b>, ti chiamiamo noi.'; else { var t = gb <= 300 ? '300 GB' : gb <= 500 ? '500 GB' : '1 TB'; s = 'Per questo traffico basta una linea <b>5G ' + t + '</b>, come linea principale o di backup' + (n > big ? ', e i sensori su <b>Alps IoT</b>.' : '.') } }
    document.getElementById('sug').innerHTML = s;
    var leg = '', html = '';
    parts.forEach(function (p, ix) {
      var w = gb > 0 ? p[0] / gb * 100 : 0; righe[ix].classList.toggle('on', p[1] > 0); righe[ix].querySelector('.bar b').style.width = w + '%';
      if (p[1] > 0) { html += '<i style="--c:' + COL[ix] + ';width:' + w + '%"></i>'; leg += '<span style="--c:' + COL[ix] + '">' + ins[ix].getAttribute('aria-label').split(' (')[0] + ' · ' + fmt(p[0]) + ' GB</span>' }
    });
    document.getElementById('comp').innerHTML = html; document.getElementById('leg').innerHTML = leg;
    document.getElementById('fill').style.width = Math.min(100, gb / 10) + '%'
  }
  ins.forEach(function (i) { i.addEventListener('input', up) });
  document.querySelectorAll('.qty button').forEach(function (b) { b.addEventListener('click', function () { var i = b.parentNode.querySelector('input'), v = Math.max(0, Math.min(999, (parseInt(i.value) || 0) + parseInt(b.dataset.d))); i.value = v; up() }) });
  document.getElementById('azz').addEventListener('click', function () { ins.forEach(function (i) { i.value = 0 }); up() });
  up()
})();
