// Quién escribe se elige desde que la tríada está completa, aunque todavía no haya nada para escribir.
// Antes: python3 test/mkharness.py
const { chromium } = require('playwright');
const SHOT = n => __dirname + '/capturas/' + n + '.png';
let fallas = 0;
const ok = (n, c, x) => { if (!c) fallas++; console.log((c ? 'OK   ' : 'FALLA') + ' ' + n + (c ? '' : '  → ' + x)); };
(async () => {
  const b = await chromium.launch(), page = await b.newPage({ viewport: { width: 390, height: 844 } });
  page.on('pageerror', e => { fallas++; console.log('PAGEERR', e.message); });
  await page.goto('file://' + __dirname + '/harness.html'); await page.waitForTimeout(500);
  const ev = (f, a) => page.evaluate(f, a), txt = q => ev(q => (document.querySelector(q) || {}).innerText || '', q);
  await ev(() => {
    window.T = {};
    window.login = (k, m) => { __clearWait(); pedirCodigo(m); return (T[k] = entrarConEnlace(__mails[__mails.length - 1].body.match(/acc=([a-f0-9]{40})/)[1]).token); };
    window.t = f => { try { return JSON.stringify(f()) || 'ok'; } catch (e) { return 'ERR: ' + e.message; } };
    login('v', 'v@x.com'); login('w', 'w@x.com'); login('m', 'm@x.com'); anotarTema(T.v, 't1', 'Confianza', 'Todo el planeta');
    window.sumar = (pos, nombre, correo, inv) => putRow_(sheet_(), HEAD, sheet_().getLastRow() + 1, [pos, pos.split('.').length, nombre, correo, inv, 'Aceptada', new Date(), new Date(), 'Algo', 't1', 'Montevideo, Uruguay']);
    sumar('1.2', 'Ana Alves', 'a@x.com', '1'); sumar('1.3', 'Beto Bas', 'b@x.com', '1'); login('a', 'a@x.com');
  });
  const ver = async k => { await ev(k => { TOKEN = T[k]; localStorage.setItem('wm_tok', T[k]); ARBOL = 't1'; PROPIO = false; LAST_STATE = ''; MSEL = null; ESC = null; return load(); }, k); await page.waitForTimeout(500); };
  await ver('a');
  ok('sin tocar nada, los nombres de A1 T1', /A1 T1 · /.test(await txt('#ficha')), await txt('#ficha'));
  ok('quien no es de la semilla lee qué falta', /Falta elegir quién escribe el acuerdo/.test(await txt('#ficha')) && await page.locator('#ficha [data-elige]').count() === 0, await txt('#ficha'));
  // A2 T1 está completa antes de que se logre el primer acuerdo: ya puede elegir
  await ev(() => goUnion('1')); await page.waitForTimeout(600);
  ok('tríada completa: puede elegir antes de su turno', await page.locator('#ficha [data-elige="1"]').count() === 3, await txt('#ficha'));
  await page.click('#ficha [data-elige="1"][data-pos="1.2"]'); await page.waitForTimeout(900);
  ok('queda elegida y no se abre el formulario', await page.locator('#escTxt').count() === 0);
  await ev(() => goUnion('1')); await page.waitForTimeout(600);
  ok('al lado de los nombres: quién escribe y «Cambiar»', /A2 T1 · [^\n]*\s+Falta que se logre el acuerdo de la altura 1\. Después, (Ana escribe|escribes)[^\n]*\s+Cambiar/.test(await txt('#ficha')), await txt('#ficha'));
  await page.screenshot({ path: SHOT('quien-antes') });
  ok('todavía no aparece en Acciones', await ev(() => !/quién escribe|Escribir la propuesta/i.test(JSON.stringify(getState(T.a, '', 't1').acciones.mias))));
  // cuando llega su turno, la elección sigue (la ronda guardada es la del alcance de la tríada)
  ok('queda guardada para la altura que le toca', await ev(() => { escCache_ = null; const e = getState(T.a, '', 't1').escritos; return e.escribe['1'] === '1.2'; }), await ev(() => JSON.stringify(getState(T.a, '', 't1').escritos.escribe)));
  // al tocar el centro, la pantalla se detiene en los nombres
  await ver('v'); await ev(() => { window.scrollTo(0, 0); goUnion(''); }); await page.waitForTimeout(900);
  const p = await ev(() => ({ f: document.querySelector('#ficha').getBoundingClientRect(), c: document.querySelector('.cabeza').getBoundingClientRect().bottom, h: innerHeight }));
  ok('tocar A1 T1 deja los nombres a la vista', p.f.top >= p.c - 2 && p.f.top < p.h - 40, JSON.stringify(p));
  await page.screenshot({ path: SHOT('quien-centro') });
  await ver('a'); await ev(() => { window.scrollTo(0, 0); goUnion('1'); }); await page.waitForTimeout(900);
  { const q = await ev(() => ({ f: document.querySelector('#ficha').getBoundingClientRect().top, c: document.querySelector('.cabeza').getBoundingClientRect().bottom, fin: scrollY + innerHeight >= document.documentElement.scrollHeight - 2 }));
    ok('al tocar una tríada, los nombres quedan arriba', q.f >= q.c - 2 && (q.f - q.c < 30 || q.fin), JSON.stringify(q)); }
  await page.click('#ficha [data-cambq]'); await page.waitForTimeout(300);
  ok('cambiar: los tres nombres y «Cancelar»', await page.locator('#ficha [data-elige]').count() === 3 && await page.locator('#ficha [data-cambno]').count() === 1 && await page.locator('#ficha [data-prmod]').count() === 0, await txt('#ficha'));
  await page.click('#ficha [data-cambno]'); await page.waitForTimeout(300);
  ok('«Cancelar» vuelve sin cambiar', await page.locator('#ficha [data-elige]').count() === 0 && await page.locator('#ficha [data-cambq]').count() === 1, await txt('#ficha'));
  // un corte momentáneo al actualizar no muestra el mensaje rojo; si sigue, sí
  { const cortar = async () => { await ev(() => { window.__call = window.__call || call; call = () => Promise.reject(new Error(SIN_CONEXION)); LAST_STATE = ''; return load(); }); await page.waitForTimeout(100); };
    await ev(() => { document.querySelector('#toastRoot').innerHTML = ''; });
    await cortar(); ok('un corte: sin mensaje rojo', await page.locator('.toast.err').count() === 0);
    await cortar(); await cortar(); ok('si sigue: el mensaje rojo', await page.locator('.toast.err').count() === 1);
    await ev(() => { call = window.__call; LAST_STATE = ''; return load(); }); }
  // al escribir, los aportes vienen cerrados
  await ev(() => { guardarAporte(T.w, 't1', 'Aporte de w', []); elegirEscribe(T.v, 't1', '', '1'); });
  await ver('v'); await ev(() => abrirAcuerdo()); await page.waitForTimeout(600);
  ok('aportes cerrados al escribir', await page.locator('#ayc details.plegado[data-plegado="ap"]:not([open])').count() === 1, await txt('#ayc'));
  await page.click('#ayc details.plegado summary'); await page.waitForTimeout(200); await ev(() => render()); await page.waitForTimeout(200);
  ok('y quedan abiertos si se abren', await page.locator('#ayc details.plegado[open]').count() === 1);
  await ev(() => { escCerrar(); mcard(); });
  await page.click('[data-tab="lista"]'); await page.waitForTimeout(300);
  ok('en la Lista, A1 T1 va al principio de Acuerdos', /^Acuerdos[\s\S]{0,40}A1 T1 · /.test((await txt('#ayc')).trim()), (await txt('#ayc')).slice(0, 120));
  await b.close(); console.log(fallas ? fallas + ' FALLAS' : 'TODO BIEN');
})();
