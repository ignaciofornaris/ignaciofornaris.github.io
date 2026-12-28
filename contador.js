// Estadísticas de visitas con GoatCounter (sin cookies). Panel: https://ignaciofornaris.goatcounter.com
(() => {
  if (location.hostname !== 'ignaciofornaris.github.io') return;
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = 'https://ignaciofornaris.goatcounter.com/count';
  document.head.append(s);

  const slug = h => (h.match(/([\w-]+)\.(?:html|pdf)$/) || [])[1];
  const tipo = u => /\.pdf$/.test(u.pathname) ? 'PDF' : /ssrn\.com$/.test(u.hostname) ? 'SSRN' : /dialnet/.test(u.hostname) ? 'Dialnet'
    : /unibo\.it$/.test(u.hostname) ? 'Repositorio' : /curia\.europa/.test(u.hostname) ? 'TJUE'
    : /blog/.test(u.hostname) ? 'Blog' : 'Revista o editorial';
  document.addEventListener('click', e => {
    const el = e.target.closest('a,button'), p = el && el.closest('.pub');
    if (!el || !window.goatcounter || !goatcounter.count) return;
    const obra = p ? slug(p.querySelector('b a').getAttribute('href')) || p.id : el.closest('.go') && slug(location.pathname);
    if (!obra) return;
    let que;
    if (el.dataset.c) que = 'Cita copiada';
    else if (el.dataset.x) { if (el.getAttribute('aria-expanded') === 'true') return; que = 'Resumen'; }
    else if (/\.html$/.test(el.pathname)) return; // las fichas ya se cuentan como página
    else que = tipo(el);
    goatcounter.count({path: que + ': ' + obra, title: que + ': ' + obra, event: true});
  }, true);
})();
