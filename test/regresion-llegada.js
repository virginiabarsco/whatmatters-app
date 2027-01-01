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
  ok('entrada por el botón de acceso', /te convocó a su tríada/.test(t) && /Árbol: Confianza · Todo el planeta/.test(t) && /Tu tríada: A2 T2 · Ana, Carla y tú\n/.test(t) && /Tu posición: A2 T2 P2\.2/.test(t) && /Aceptar/.test(t) && /Ahora no/.test(t), t);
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
  ok('antes del código no se ve la convocatoria', /Te mandamos un correo/.test(t) && /Seguir/.test(t) && !/te convocó/.test(t) && !/Confianza|Bruno/.test(t), t);
  ok('el servidor no la manda sin código', await ev(() => { __clearWait(); const r = pedirCodigo('dos@x.com'); return JSON.stringify(r) === '{"necesitaNombre":true}'; }));
  const code = await ev(() => ultimo().htmlBody.match(/>(\d{6})</)[1]);
  await page.fill('#codeIn', '000000' === code ? '111111' : '000000'); await page.click('#codeForm button[type=submit]'); await espera();
  ok('código equivocado no muestra nada', !/te convocó/.test(await texto()));
  await page.fill('#codeIn', code); await page.click('#codeForm button[type=submit]'); await espera();
  t = await texto();
  ok('con el código se ve la convocatoria', /te convocó a su tríada/.test(t) && /Tu posición: A2 T3 P3\.2/.test(t) && /hacer tu aporte/.test(t) && /Aceptar/.test(t) && await page.locator('#codeIn').count() === 0, t);
  await foto('llegada-codigo', '#app .card');
  await page.click('[data-noac="cod"]'); await page.click('[data-noacsi="cod"]'); await espera();
  ok('«Ahora no» con código', await ev(() => !readAll_(true).some(r => r.correo === 'dos@x.com') && !LOGIN), await texto());
  // aceptar por el camino del código
  await ev(() => { invitar(T.m, 't1', '3.3', 'tres@x.com'); __clearWait(); LOGIN = null; LAST_STATE = ''; VISTA = 'entrar'; return load(); }); await espera();
  await page.fill('#mailIn', 'tres@x.com'); await page.click('#mailForm button[type=submit]'); await espera();
  await page.fill('#codeIn', await ev(() => ultimo().htmlBody.match(/>(\d{6})</)[1])); await page.click('#codeForm button[type=submit]'); await espera();
  await page.fill('#nameIn', 'Persona Tres'); await page.fill('#loQueImportaIn', 'Clima'); await page.fill('#ubCiudad', 'Montevideo'); await page.click('[data-ubbuscar="ciudad"]'); await page.waitForTimeout(500);
  const op = page.locator('#ubCiudadRes button'); if (await op.count()) await op.first().click();
  await page.click('#codeForm button[type=submit]'); await espera();
  ok('aceptar después del código', await ev(() => readAll_(true).filter(r => r.correo === 'tres@x.com')[0].estado) === 'Aceptada', await texto());
  // con la sesión abierta y ya en otro árbol
  await ev(() => { const r = plantarArbol(T.v, 'w@x.com', ''); window.OTRO = r.arbol; INV = ultimo().body.match(/inv=([a-f0-9]{40})/)[1]; TOKEN = T.w; ARBOL = r.arbol; LOGIN = null; ACCN = null; NAV = 'arboles'; LAST_STATE = ''; return load(); }); await espera();
  t = await texto();
  ok('con sesión abierta: mismos datos', /Tu tríada: A1 T1 · .+ y tú · Falta 1 persona/.test(t) && /Este árbol todavía no tiene tema ni lugar/.test(t) && /Ya estás en otro árbol/.test(t) && await page.locator('[data-i="llega"]').count() === 1, t);
  await ev(() => { TOKEN = ''; INV = ''; S.invitacion = null; });
  // 3. semilla sin tema, por el correo de convocatoria
  await ev(() => {
    plantarArbol(T.m, 'sem@x.com', '');
    INV = ultimo().body.match(/inv=([a-f0-9]{40})/)[1]; TOKEN = ''; LOGIN = null; ACCN = null; ACC = ''; LAST_STATE = ''; return load();
  }).catch(e => console.log('aviso semilla:', e.message));
  await espera(); t = await texto();
  ok('semilla: texto sin tema', /Este árbol todavía no tiene tema ni lugar: los acuerdan las tres personas de la semilla\. Después, cada una puede hacer su aporte\./.test(t) && !/sobre el tema/.test(t), t);
  ok('semilla: A1, falta una, sin árbol', /Tu tríada: A1 T1 · .+ y tú · Falta 1 persona/.test(t) && /Tu posición: A1 T1 P2/.test(t), t);
  await page.click('[data-i="llega"]'); t = await texto();
  ok('semilla: la «i» muestra las tres letras', /T identifica la tríada\. Por ejemplo, T1\./.test(t) && /Por ejemplo, P2\./.test(t), t);
  await foto('llegada-semilla', '#app .card');
  // ficha y encabezado
  const debajo = (caja, dato) => page.evaluate(([c, d]) => document.querySelector(d).getBoundingClientRect().bottom <= document.querySelector(c).getBoundingClientRect().top + 1, [caja, dato]);
  await ev(() => { INV = ''; ACCN = null; LOGIN = null; TOKEN = T.w; ARBOL = 't1'; NAV = 'arboles'; TAB = 'mapa'; LAST_STATE = ''; return load(); }); await espera();
  await page.click('[data-i="altura"]'); t = await texto();
  ok('encabezado: Completa o En proceso y su «i»', !/Completo/.test(t) && /La altura mide cuánto crece/.test(t) && /altura máxima/.test(t), t);
  ok('altura: el recuadro va debajo de todos los datos', await debajo('[data-info="altura"]', '.ficha > .ren') && /El total de Posiciones son las Aceptadas/.test(t), t);
  await foto('encabezado', '.ficha');
  await ev(() => { MSEL = { type: 'p', pid: '1' }; mdraw(); mcard(); }); await page.click('[data-i="f-1"]');
  const f = await page.locator('#ficha').innerText();
  ok('ficha con altura y «i»', /A1 T1 P1\s+A2 T1 P1\.1/.test(f) && /Por ejemplo, P1\./.test(f) && /T identifica/.test(f), f);
  ok('ficha: el recuadro va debajo de los códigos', await debajo('[data-info="f-1"]', '#ficha > .codigos'), '');
  await foto('ficha', '#ficha');
  // recordatorio
  ok('texto del recordatorio', await ev(() => revisarRespuestas_.toString().includes('por ahora espera su respuesta. Conviene hablarlo.') && !revisarRespuestas_.toString().includes('con ella o con él')));
  console.log(fallas ? fallas + ' FALLAS' : 'TODO BIEN');
  await b.close();
})();
