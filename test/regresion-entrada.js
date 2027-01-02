// Pantalla de entrada (apodo, hasta tres temas) y planilla con nombres nuevos. Antes: python3 test/mkharness.py
const { chromium } = require('playwright');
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
    login('v', 'v@x.com'); login('w', 'w@x.com'); login('m', 'm@x.com');
    anotarTema(T.v, 't1', 'Confianza', 'Todo el planeta');
    invitar(T.w, 't1', '2.2', 'nueva@x.com');
    window.correo = __mails[__mails.length - 1].body;
    INV = correo.match(/inv=([a-f0-9]{40})/)[1]; TOKEN = ''; LOGIN = null; ACCN = null; LAST_STATE = ''; return load();
  });
  await page.waitForTimeout(800);
  ok('el correo dice la altura y la posición', /en la posición A2 T2 P2\.2\./.test(await ev(() => correo)), await ev(() => correo));
  const card = await page.locator('#acceptForm').innerText();
  ok('la pantalla pide apodo y un tema', /Apodo/.test(card) && /Agregar otro tema/.test(card) && /de uno a tres/.test(card) && /Una vez adentro/.test(card) && !/resto de la red/.test(card), card);
  ok('Aceptar y Ahora no van juntos', await page.locator('#acceptForm .convo button').count() === 2);
  await page.setViewportSize({ width: 390, height: 1100 }); await page.locator('#acceptForm').screenshot({ path: __dirname + '/capturas/entrada.png' });
  await page.fill('#nameIn', 'Persona Nueva'); await page.fill('#apodoIn', 'Nue'); await page.fill('#loQueImportaIn', 'Clima');
  await page.click('[data-mastema]'); await page.fill('.temain[aria-label="Tema 2"]', 'Barrio');
  await page.click('[data-mastema]');
  ok('con tres temas se va el botón', !(await page.locator('[data-mastema]').isVisible()));
  await page.fill('#ubCiudad', 'Montevideo'); await page.click('[data-ubbuscar="ciudad"]'); await page.waitForTimeout(500);
  const op = page.locator('#ubCiudadRes button'); if (await op.count()) await op.first().click();
  await page.click('#acceptForm button[type=submit]'); await page.waitForTimeout(1200);
  const p = await ev(() => { const x = readAll_().filter(r => r.correo === 'nueva@x.com')[0]; return [x.estado, x.apodo, x.loQueImporta]; });
  ok('queda aceptada con apodo y dos temas', p[0] === 'Aceptada' && p[1] === 'Nue' && p[2] === 'Clima · Barrio', JSON.stringify(p));
  // --- planilla con los nombres nuevos y sin las cuatro columnas
  const r = await ev(() => {
    const S = __book.getSheetByName('Personas'), A = __book.getSheetByName('Árboles');
    const ren = (s, a, b) => { const j = s.rows[0].indexOf(a); if (j >= 0) s.rows[0][j] = b; };
    ren(S, 'Alcance de entrada', 'Altura de entrada'); ren(S, 'Un lugar que te guste', 'Un posible punto de encuentro');
    const antes = JSON.stringify(readTrees_().map(t => [t.id, t.tema, t.acordado]));
    const cambiar = (s) => { const j = s.rows[0].indexOf('Árbol'); for (let i = 1; i < s.rows.length; i++) s.rows[i][j] = String(s.rows[i][j]).replace(/^t(\d+)$/, 'Árbol $1'); };
    ['Personas','Árboles','Escritos','Novedades','Quieren sumarse'].map(n => __book.getSheetByName(n)).filter(Boolean).forEach(s => { if (s.rows.length && s.rows[0].indexOf('Árbol') >= 0) cambiar(s); });
    ['Propuesta: tema', 'Propuesta: lugar', 'Propuso (posición)', 'De acuerdo (posiciones)'].forEach(h => { const j = A.rows[0].indexOf(h); A.rows.forEach(f => f.splice(j, 1)); });
    resetCols_(); escCache_ = null; novCache_ = null;
    const despues = JSON.stringify(readTrees_().map(t => [t.id, t.tema, t.acordado]));
    invitar(T.m, 't1', '3.2', 'otra@x.com');
    const fila = S.rows[S.rows.length - 1];
    guardarAporte(T.v, 't1', 'Un aporte', []);
    const E = __book.getSheetByName('Escritos'), st = getState(T.v, '', 't1');
    return { igual: antes === despues, fila: fila[S.rows[0].indexOf('Árbol')], altura: fila[S.rows[0].indexOf('Altura de entrada')],
      esc: E.rows[E.rows.length - 1][E.rows[0].indexOf('Árbol')], arbol: st.arbol && (st.arbol.id || st.arbol), gente: readAll_().filter(x => x.arbol === 't1').length };
  });
  ok('se leen igual los árboles', r.igual, JSON.stringify(r));
  ok('lo nuevo se escribe como «Árbol 1»', r.fila === 'Árbol 1' && r.esc === 'Árbol 1' && String(r.altura) === '2' && r.gente >= 5, JSON.stringify(r));
  console.log(fallas ? fallas + ' FALLAS' : 'TODO BIEN');
  await b.close();
})();
