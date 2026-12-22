// Al tocar un árbol la tarjeta se marca enseguida, y una respuesta vieja que llega tarde no devuelve al árbol anterior.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' }), page = await b.newPage(), errs = [];
  page.on('pageerror', e => errs.push(String(e)));
  await page.goto('file://' + __dirname + '/harness.html'); await page.waitForTimeout(800);
  const r = await page.evaluate(async () => {
    const w = ms => new Promise(r => setTimeout(r, ms));
    __clearWait(); pedirCodigo('v@x.com'); var m = __mails[__mails.length - 1];
    TOKEN = entrarConEnlace(m.body.match(/acc=([a-f0-9]{40})/)[1]).token; ARBOL = 't1'; LAST_STATE = '';
    plantarArbol(TOKEN, 'p2@x.com', 'p3@x.com'); await load(); await w(300);
    var real = call, q = []; window.call = function () { var a = arguments; return new Promise((ok, ko) => q.push({ si: () => real.apply(null, a).then(ok, ko), no: () => ko(new Error('sin red')) })); };
    var o = { arboles: S.arboles.length }, clic = id => { var c = document.querySelector('[data-tree="' + id + '"]'); c.click(); return c; };
    var otro = S.arboles.filter(t => t.id !== 't1')[0].id;
    load(); var c = clic(otro); o.senal = c.classList.contains('cur') && /Abriendo/.test(c.textContent) && document.querySelectorAll('.tcard.cur').length === 1;
    q[1].si(); await w(200); o.abre = S.arbol.id === otro; q[0].si(); await w(200); o.seQueda = S.arbol.id === otro && ARBOL === otro;
    q = []; clic('t1'); q[0].no(); await w(200); o.falla = ARBOL === otro && !document.querySelector('.abriendo') && document.querySelector('.tcard.cur').dataset.tree === otro;
    return o;
  });
  console.log(r); const bien = r.arboles > 1 && r.senal && r.abre && r.seQueda && r.falla && !errs.length;
  console.log(bien ? 'TODO BIEN' : 'FALLA', errs); await b.close(); process.exit(bien ? 0 : 1);
})();
