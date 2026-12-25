// Prueba de «Me sumo al acuerdo»: quién puede, cómo cuenta, el envío solo «sin cambios», el reemplazo por un aporte y la pantalla.
// Antes: python3 test/mkharness.py
const { chromium } = require('playwright');
const SHOT = (n) => __dirname + '/capturas/' + n + '.png';
let fallas = 0;
const ok = (n, c, x) => { if (!c) fallas++; console.log((c ? 'OK   ' : 'FALLA') + ' ' + n + (c ? '' : '  → ' + x)); };
(async () => {
  const b = await chromium.launch();
  const page = await b.newPage({ viewport: { width: 390, height: 900 } });
  page.on('pageerror', e => { fallas++; console.log('PAGEERR', e.message); });
  await page.goto('file://' + __dirname + '/harness.html'); await page.waitForTimeout(500);
  const ev = (f, a) => page.evaluate(f, a);
  await ev(() => {
    window.T = {};
    window.login = (k, m) => { __clearWait(); pedirCodigo(m); return (T[k] = entrarConEnlace(__mails[__mails.length - 1].body.match(/acc=([a-f0-9]{40})/)[1]).token); };
    window.t = f => { try { return JSON.stringify(f()) || 'ok'; } catch (e) { return 'ERR: ' + e.message; } };
    window.st = k => { escCache_ = null; return getState(T[k] || '', '', 't1').escritos; };
    window.sumar = (pos, nombre, correo, inv) => putRow_(sheet_(), HEAD, sheet_().getLastRow() + 1, [pos, pos.split('.').length, nombre, correo, inv, 'Aceptada', new Date(), new Date(), 'Algo', 't1', 'Montevideo, Uruguay', '', '', ''], FORMATS[0]);
    window.nm = () => __mails.length; window.desde = n => __mails.slice(n).map(m => m.to + ' ' + m.subject);
    login('v', 'v@x.com'); login('w', 'w@x.com'); login('m', 'm@x.com'); login('i', 'i3@x.com');
    anotarTema(T.v, 't1', 'Confianza', 'Todo el planeta');
  });
  const t = f => ev('t(() => ' + f + ')');
  const txt = s => ev(q => (document.querySelector(q) || {}).innerText || '', s);
  const ver = async k => { await ev(k => { escCache_ = null; localStorage.setItem('wm_tok', T[k] || ''); }, k); await ev(k => { TOKEN = T[k] || ''; MSEL = null; ESC = null; LAST_STATE = ''; return load(); }, k); await page.waitForTimeout(500); };
  await ev(() => { sumar('1.2', 'Ana Alves', 'a@x.com', '1'); login('a', 'a@x.com'); });
  ok('sin acuerdo hecho no', /acuerdo hecho/.test(await t("sumarseAlAcuerdo(T.a,'t1')")), await t("sumarseAlAcuerdo(T.a,'t1')"));
  await ev(() => { ['v', 'w', 'm'].forEach(k => guardarAporte(T[k], 't1', 'Aporte ' + k, [])); guardarAcuerdo(T.v, 't1', 'La palabra.', [], '', [], ''); ['v', 'w', 'm'].forEach(k => responder(T[k], 't1', 'si', '', st(k).prox && st(k).prox.id)); });
  ok('acuerdo del alcance 1 hecho', await ev(() => st('x').alcance === 1), await t("st('x')"));
  ok('las tres primeras no', /escriben su aporte/.test(await t("sumarseAlAcuerdo(T.v,'t1')")));
  await ev(() => { sumar('1.3', 'Beto Bas', 'b@x.com', '1'); login('b', 'b@x.com'); });
  await ev(() => sumarseAlAcuerdo(T.a, 't1'));
  let e = await ev(() => st('a'));
  ok('queda anotada con su alcance', e.sumadas['1.2'] && e.sumadas['1.2'].alcance === 1 && !e.aportes['1.2'], JSON.stringify(e.sumadas));
  ok('dos veces no duplica', /"igual":true/.test(await t("sumarseAlAcuerdo(T.a,'t1')")));
  ok('falta solo quien no hizo su parte', /estén los tres aportes/.test(await t("guardarPropuesta(T.a,'t1','1','x',[],'','')")));
  await ev(() => sumarseAlAcuerdo(T.b, 't1'));
  ok('alcance 2: con la semilla que aportó no se envía sola', await ev(() => !st('x').propuestas['1']), await t("st('x').propuestas"));
  ok('y ya se puede escribir', !/ERR/.test(await t("guardarPropuesta(T.a,'t1','1','Sumamos esto.',[],'','')")));
  // --- alcance 3: las tres se suman y ninguna aporta
  await ev(() => { [['1.2.2', 'Caro Cruz', 'c@x.com', '1.2', 'c'], ['1.2.3', 'Dani Díaz', 'd@x.com', '1.2', 'd']].forEach(p => { sumar(p[0], p[1], p[2], p[3]); login(p[4], p[2]); sumarseAlAcuerdo(T[p[4]], 't1'); }); });
  ok('antes de su alcance no se envía', await ev(() => !st('x').propuestas['1.2']));
  // acuerdo del alcance 2: propuestas de las tres tríadas, integradas y respondidas
  await ev(() => {
    aceptarPropuesta(T.v, 't1', st('v').propuestas['1'].id); aceptarPropuesta(T.b, 't1', st('b').propuestas['1'].id);
    [['2', 'w', '2'], ['3', 'm', '3']].forEach(x => { [x[0] + '.2', x[0] + '.3'].forEach((pos, i) => { const k = 'p' + pos; sumar(pos, 'Per ' + pos, k + '@x.com', x[0]); login(k, k + '@x.com'); sumarseAlAcuerdo(T[k], 't1'); }); guardarPropuesta(T[x[1]], 't1', x[0], 'De ' + x[0], [], '', ''); ['p' + x[0] + '.2', 'p' + x[0] + '.3'].forEach(k => aceptarPropuesta(T[k], 't1', st(k).propuestas[x[0]].id)); });
    guardarAcuerdo(T.v, 't1', 'La palabra dada.', [], '', ['1', '2', '3'].map(x => st('v').propuestas[x].id), st('v').hecho.id);
    pedirRespuestas(T.v, 't1', st('v').prox.id);
  });
  const n = await ev(() => nm());
  await ev(() => Object.keys(T).forEach(k => { const p = st(k).prox; if (p && p.pide && p.respondo && !p.mia) responder(T[k], 't1', 'si', '', p.id); }));
  e = await ev(() => st('x'));
  ok('acuerdo del alcance 2 hecho', e.alcance === 2 && e.ronda === 3, JSON.stringify({ a: e.alcance, p: e.prox }));
  const pr = e.propuestas['1.2'];
  ok('las tres sumadas: la propuesta se envía sola', pr && pr.estado === 'Lista' && pr.sola && pr.t === 'De acuerdo, sin cambios.' && pr.alcance === 3, JSON.stringify(pr));
  const ms = await ev(x => desde(x), n);
  ok('avisa a la tríada que la recibe', ms.filter(m => /Llegó una propuesta/.test(m)).length === 2, ms.join('|'));
  ok('una sola vez', await ev(() => __book.getSheetByName('Escritos').rows.filter(r => r.indexOf('Propuesta') >= 0 && r.indexOf('1.2') >= 0).length === 1));
  // --- acciones y pantalla
  ok('a quien se sumó no se le pide el aporte', await ev(() => !accionesState_('c@x.com', readAll_(), readTrees_()).mias.some(a => /tu aporte/.test(a.t))));
  await ev(() => { sumar('1.3.2', 'Eva Ese', 'e@x.com', '1.3'); login('e', 'e@x.com'); });
  await ver('e'); const pa = await txt('#ayc');
  ok('aparecen los dos botones', /Escribir mi aporte/.test(pa) && /Me sumo al acuerdo/.test(pa), pa);
  await page.screenshot({ path: SHOT('sum-antes'), fullPage: true });
  await page.click('#ayc [data-sumarme]'); await page.waitForTimeout(700);
  const pd = await txt('#ayc');
  ok('queda dicho y el botón se va', /Te sumaste al acuerdo del alcance 2/.test(pd) && !/Me sumo al acuerdo/.test(pd) && /Escribir mi aporte/.test(pd), pd);
  await page.screenshot({ path: SHOT('sum-despues'), fullPage: true });
  await ver('v'); await ev(() => goMap('1.3.2')); await page.waitForTimeout(600);
  ok('al tocar a la persona', /Se sumó al acuerdo del alcance 2/.test(await txt('#mcard')) && !/Me sumo/.test(await txt('#mcard')), await txt('#mcard'));
  await ev(() => goUnion('1.2')); await page.waitForTimeout(600);
  ok('la propuesta sola se lee como enviada', /Se sumaron Ana, Caro y Dani\. Enviada el/.test(await txt('#mcard')) && /De acuerdo, sin cambios/.test(await txt('#mcard')), await txt('#mcard'));
  await page.screenshot({ path: SHOT('sum-triada'), fullPage: true });
  ok('las tres primeras no ven el botón', await page.locator('[data-sumarme]').count() === 0);
  // --- un aporte posterior la reemplaza
  await ev(() => guardarAporte(T.e, 't1', 'Ahora sí aporto.', []));
  ok('el aporte reemplaza', await ev(() => !st('x').sumadas['1.3.2'] && st('x').aportes['1.3.2'].t === 'Ahora sí aporto.'));
  ok('con el aporte escrito no se puede sumar', /ya está escrito/.test(await t("sumarseAlAcuerdo(T.e,'t1')")));
  await b.close(); console.log(fallas ? fallas + ' FALLAS' : 'TODO BIEN');
})();
