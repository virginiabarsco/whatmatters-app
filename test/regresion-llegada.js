// Quien llega convocada (tres entradas), «Ahora no», los botones «i» y los dos correos. Antes: python3 test/mkharness.py
const { chromium } = require('playwright');
let fallas = 0;
const ok = (n, c, x) => { if (!c) fallas++; console.log((c ? 'OK   ' : 'FALLA') + ' ' + n + (c ? '' : '  → ' + x)); };
(async () => {
  require('fs').mkdirSync(__dirname + '/capturas', { recursive: true });
  const b = await chromium.launch();
  const page = await b.newPage({ viewport: { width: 390, height: 900 } });
  page.on('pageerror', e => { fallas++; console.log('PAGEERR', e.message); });
  await page.goto('file://' + __dirname + '/harness.html'); await page.waitForTimeout(500);
  const ev = (f, a) => page.evaluate(f, a);
  const espera = () => page.waitForTimeout(1200);
  const texto = () => page.locator('#app').innerText();
  const foto = (n, s) => page.locator(s).first().screenshot({ path: __dirname + '/capturas/' + n + '.png' });
  await ev(() => {
    window.T = {};
    window.ultimo = () => __mails[__mails.length - 1];
    window.login = (k, m) => { __clearWait(); pedirCodigo(m); return (T[k] = entrarConEnlace(ultimo().body.match(/acc=([a-f0-9]{40})/)[1]).token); };
    login('v', 'v@x.com'); login('w', 'w@x.com'); login('m', 'm@x.com');
    anotarTema(T.v, 't1', 'Confianza', 'Todo el planeta');
    invitar(T.w, 't1', '2.2', 'uno@x.com'); invitar(T.m, 't1', '3.2', 'dos@x.com');
  });
  // 1. «Tu acceso», con el botón del correo
  const c1 = await ev(() => { __clearWait(); pedirCodigo('uno@x.com'); window.ACCK = ultimo().body.match(/acc=([a-f0-9]{40})/)[1]; return ultimo().htmlBody; });
  ok('correo de acceso nuevo', /te convocó a su tríada del árbol «Confianza»\. Con este botón puedes ver la convocatoria\./.test(c1) && />Ver la convocatoria</.test(c1) && !/ocupas tu posición/.test(c1), c1);
  await ev(() => { INV = ''; TOKEN = ''; LOGIN = null; ACC = ACCK; ACCN = entrarConEnlace(ACCK); LAST_STATE = ''; return load(); }); await espera();
  let t = await texto();
  ok('entrada por el botón de acceso', /te convocó a su tríada/.test(t) && /Árbol: Confianza · Todo el planeta/.test(t) && /Tu tríada: A2 T2 · Ana, Carla y tú\n/.test(t) && /Tu posición: A2 P2\.2/.test(t) && /Aceptar/.test(t) && /Ahora no/.test(t), t);
  await page.click('[data-i="llega"]'); t = await texto();
  ok('la «i» explica tríada y códigos', /Una tríada son tres personas/.test(t) && /Por ejemplo, A2\./.test(t) && /Por ejemplo, T2\./.test(t) && /Por ejemplo, P2\.2\./.test(t), t);
  await foto('llegada-acceso', '#app .card');
  ok('no se ofrece pedir sumarse', await page.locator('#sumarSi').count() === 0, await texto());
  await page.click('[data-noac="acc"]'); await page.click('[data-noacsi="acc"]'); await espera();
  ok('«Ahora no» desde el botón de acceso', await ev(() => !readAll_(true).some(r => r.correo === 'uno@x.com') && !ACCN), await texto());
  // 2. «Tu acceso», con el código
  await ev(() => { __clearWait(); LAST_STATE = ''; VISTA = 'entrar'; return load(); }); await espera();
  await page.fill('#mailIn', 'dos@x.com'); await page.click('#mailForm button[type=submit]'); await espera();
  t = await texto();
  ok('entrada por código', /Tu posición: A2 P3\.2/.test(t) && /Ver la convocatoria/.test(t) && /Aceptar/.test(t), t);
  await foto('llegada-codigo', '#app .card');
  await page.click('[data-noac="cod"]');
  ok('sin código no deja rechazar', await page.locator('[data-noacsi]').count() === 0);
  const code = await ev(() => ultimo().htmlBody.match(/>(\d{6})</)[1]);
  await page.fill('#codeIn', code); await page.click('[data-noac="cod"]');
  ok('el código se conserva al confirmar', await page.inputValue('#codeIn') === code);
  await page.click('[data-noacsi="cod"]'); await espera();
  ok('«Ahora no» con código', await ev(() => !readAll_(true).some(r => r.correo === 'dos@x.com') && !LOGIN), await texto());
  // 3. semilla sin tema, por el correo de convocatoria
  await ev(() => {
    plantarArbol(T.v, 'sem@x.com', '');
    INV = ultimo().body.match(/inv=([a-f0-9]{40})/)[1]; TOKEN = ''; LOGIN = null; ACCN = null; ACC = ''; LAST_STATE = ''; return load();
  }).catch(e => console.log('aviso semilla:', e.message));
  await espera(); t = await texto();
  ok('semilla: A1, falta una, sin árbol', /Tu tríada: A1 · .+ y tú · Falta 1 persona/.test(t) && /Tu posición: A1 P2/.test(t), t);
  await page.click('[data-i="llega"]'); t = await texto();
  ok('semilla: sin renglón de T', !/T identifica/.test(t) && /Por ejemplo, P2\./.test(t), t);
  await foto('llegada-semilla', '#app .card');
  // ficha y encabezado
  await ev(() => { INV = ''; ACCN = null; LOGIN = null; TOKEN = T.w; ARBOL = 't1'; NAV = 'arboles'; TAB = 'mapa'; LAST_STATE = ''; return load(); }); await espera();
  await page.click('[data-i="altura"]'); t = await texto();
  ok('encabezado: Completa o En proceso y su «i»', !/Completo/.test(t) && /La altura mide cuánto creció/.test(t) && /altura máxima/.test(t), t);
  await foto('encabezado', '.ficha');
  await ev(() => { MSEL = { type: 'p', pid: '1' }; mdraw(); mcard(); }); await page.click('[data-i="f-1"]');
  const f = await page.locator('#ficha').innerText();
  ok('ficha con altura y «i»', /Está en A1 P1 · A2 P1\.1/.test(f) && /Por ejemplo, P1\./.test(f) && !/T identifica/.test(f), f);
  await foto('ficha', '#ficha');
  // recordatorio
  ok('texto del recordatorio', await ev(() => revisarRespuestas_.toString().includes('por ahora espera su respuesta. Conviene hablarlo.') && !revisarRespuestas_.toString().includes('con ella o con él')));
  console.log(fallas ? fallas + ' FALLAS' : 'TODO BIEN');
  await b.close();
})();
