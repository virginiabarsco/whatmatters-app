// Prueba de responder, aportar, modificar y borrar: aportes, reservas, propuestas y lo que ve cada persona.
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
    window.nm = () => __mails.length; window.desde = n => __mails.slice(n).map(m => m.to + ' ' + m.subject);
    window.hoja = () => __book.getSheetByName('Escritos').rows.map(r => r.join('|')).join('\n');
    login('v', 'v@x.com'); login('w', 'w@x.com'); login('m', 'm@x.com');
    anotarTema(T.v, 't1', 'Confianza', 'Todo el planeta');
  });
  const t = f => ev('t(() => ' + f + ')');
  const txt = s => ev(q => (document.querySelector(q) || {}).innerText || '', s);
  const ver = async k => { await ev(k => { escCache_ = null; TOKEN = T[k]; localStorage.setItem('wm_tok', T[k]); MSEL = null; ESC = null; CAMBIAR = false; BORRAR = null; LAST_STATE = ''; return load(); }, k); await page.waitForTimeout(500); };
  const clic = async s => { await page.click(s); await page.waitForTimeout(700); };

  await ev(() => { window.sumar = (pos, nombre, correo, inv) => putRow_(sheet_(), HEAD, sheet_().getLastRow() + 1, [pos, pos.split('.').length, nombre, correo, inv, 'Aceptada', new Date(), new Date(), 'Algo', 't1', 'Montevideo, Uruguay']);
    sumar('1.2', 'Ana Alves', 'a@x.com', '1'); });
  // apodo y lugar
  await ev(() => cambiarPerfil(T.v, 'Virginia Barsco', 'Confianza', { ciudad: 'Montevideo, Uruguay', lugar: 'Ituzaingó 1447', lugarNombre: 'Café Brasilero', apodo: 'La Vir' }));
  ok('el apodo y el lugar quedan en la planilla', await ev(() => { const p = readAll_().filter(p => p.correo === 'v@x.com')[0]; return p.apodo === 'La Vir' && p.lugarNombre === 'Café Brasilero' && p.nombre === 'Virginia Barsco'; }));
  ok('guardar solo la ciudad no los borra', await ev(() => { guardarUbicacion(T.v, { ciudad: 'Montevideo, Uruguay' }); const p = readAll_().filter(p => p.correo === 'v@x.com')[0]; return p.apodo === 'La Vir' && p.lugarNombre === 'Café Brasilero'; }));
  await ev(() => cambiarPerfil(T.v, 'Virginia Barsco', 'Confianza', { ciudad: 'Montevideo, Uruguay', lugar: 'Ituzaingó 1447', lugarNombre: 'Café Brasilero', apodo: 'La Vir' }));
  await ver('v');
  ok('arriba, el apodo y sin botón de modo', (await txt('#miPerfil')) === 'La Vir' && await page.locator('.top #modo').count() === 0, await txt('.top'));
  ok('en el árbol, el apodo y la P', /La\u00a0Vir/.test(await ev(() => $('#mfg').textContent)) && /P1/.test(await ev(() => $('#mfg').textContent)), await ev(() => $('#mfg').textContent));
  ok('más árboles en un renglón y sin contador', await page.locator('.ocount').count() === 0);
  await page.screenshot({ path: SHOT('t-arbol') });
  // aportes: historial con fechas
  await ev(() => { guardarAporte(T.v, 't1', 'Primer aporte', []); guardarAporte(T.v, 't1', 'Segundo aporte', []); });
  await ver('v');
  let a = await txt('#ayc');
  ok('aportes: el último y «Ver historial», sin fecha a la vista', /Segundo aporte/.test(a) && !/Primer aporte/.test(a) && /Ver historial/.test(a) && !/Escrito el/.test(await ev(() => $('#ayc .mio').textContent)), a);
  await clic('#verAnt'); a = await txt('#ayc');
  ok('historial: cada uno con su fecha', /Primer aporte/.test(a) && (a.match(/Escrito el/g) || []).length === 2, a);
  // acuerdo: modificar y escribir el nuevo
  await ev(() => guardarAcuerdo(T.v, 't1', 'La palabra.', [], '', [], ''));
  await ver('v'); ok('antes de logrado: Modificar el acuerdo', /Modificar el acuerdo/.test(await txt('#ayc')), await txt('#ayc'));
  await ev(() => { const id = st('w').prox.id; responder(T.w, 't1', 'si', '', id); responder(T.m, 't1', 'si', '', id); login('a', 'a@x.com'); });
  await ver('v'); a = await txt('#ayc');
  ok('logrado: la semilla ve Escribir el nuevo acuerdo', /Escribir el nuevo acuerdo/.test(a), a);
  ok('altura', /Altura:/.test(await txt('.ficha')) && !/lcance/.test(await ev(() => document.body.innerText)), await txt('.ficha'));
  await clic('#ayc [data-faltan]'); a = await txt('#ayc');
  ok('al tocar dice qué propuestas faltan', /Faltan las propuestas de A2 T1, A2 T2 y A2 T3\./.test(a), a);
  await page.screenshot({ path: SHOT('t-acuerdo'), fullPage: true });
  ok('solo para la semilla', (await ver('a'), !/Escribir el nuevo acuerdo/.test(await txt('#ayc'))), await txt('#ayc'));
  // al tocar la posición vacía
  await ver('v'); await ev(() => goMap('1.3')); await page.waitForTimeout(900);
  const pos = await ev(() => ({ f: $('#ficha').getBoundingClientRect().top, c: $('.cabeza').getBoundingClientRect().bottom, t: $('#ficha').innerText }));
  ok('convocar queda arriba, debajo de lo fijo', pos.f >= pos.c - 1 && pos.f - pos.c < 40 && /Por convocar · A2 P1\.3/.test(pos.t), JSON.stringify(pos));
  ok('una posición vacía no se divide al ir a convocar', await ev(() => MHITS.leaves.some(l => l.slot === '1.3') && !MHITS.leaves.some(l => l.slot.indexOf('1.3.') === 0) && !MHITS.unions.some(u => u.b === '1.3')), await ev(() => MHITS.leaves.map(l => l.slot).join()));
  await page.screenshot({ path: SHOT('t-convocar') });
  await ver('v'); a = await txt('#ayc');
  ok('propuestas: un renglón por tríada', /A2 T1 · Tu tríada\s+(Faltan? \d|Propuesta)/.test(a) && /A2 T2 ·/.test(a) && /A2 T3 ·/.test(a) && !/Todavía no escribieron/.test(a) && (a.match(/A2 T1/g) || []).length <= 2, a);
  ok('el título de tus árboles', /Tu árbol/.test(await txt('.mis')), await txt('.mis'));
  ok('las uniones del medio dicen altura y tríada', /A2( T1|T1)/.test(await ev(() => $('#mfg').textContent)), await ev(() => $('#mfg').textContent));
  // el perfil de otra persona
  await ev(() => { guardarAporte(T.a, 't1', 'Lo de Ana', []); });
  await ev(() => { VP = 't1:1.2'; VPD = null; render(); }); await page.waitForTimeout(900); a = await txt('.perfil');
  ok('perfil ajeno: en qué anda en cada árbol', /Altura: .* · Posición: P1\.2/.test(a) && /Tríada: A2 T1 · .*Ana.*Faltan? \d? ?personas?/.test(a) && /Su aporte: «Lo de Ana»/.test(a) && /Ver en el árbol/.test(a), a);
  await page.screenshot({ path: SHOT('t-ajeno'), fullPage: true });
  await clic('.perfil [data-vparbol]'); await page.waitForTimeout(800);
  ok('ver en el árbol va a su posición', await ev(() => !!MSEL && !VP && $('#map').getBoundingClientRect().top < 400), await ev(() => JSON.stringify(MSEL)));
  await ev(() => { MSEL = null; window.scrollTo(0, 0); render(); });
  await clic('#miPerfil'); await page.screenshot({ path: SHOT('t-perfil'), fullPage: true });
  ok('perfil: apodo, lugar y modo', await page.locator('#pApodo').inputValue() === 'La Vir' && await page.locator('#ubLugarNombre').inputValue() === 'Café Brasilero' && await page.locator('#perfilForm #modo').count() === 1);
  await clic('#perfilForm #modo'); await page.screenshot({ path: SHOT('t-oscuro') });
  ok('el modo cambia desde el perfil', await ev(() => !!document.documentElement.getAttribute('data-theme')));
  // convocar en una altura: la tríada propia de la anterior tiene que estar completa (aceptadas)
  await ver('v');
  const lug = () => ev(() => { const l = M.lug['1.1.2'] || {}; return JSON.stringify({ p: !!l.puedoInvitar, b: l.bloqueo || '' }); });
  ok('con la tríada incompleta no se puede convocar más arriba', (await lug()) === JSON.stringify({ p: false, b: 'Se abre cuando tu tríada A2 T1 esté completa.' }), await lug());
  ok('el servidor tampoco deja', /Se abre cuando tu tríada A2 T1/.test(await t("invitar(T.v,'t1','1.1.2','z@x.com')")), await t("invitar(T.v,'t1','1.1.2','z2@x.com')"));
  await ev(() => goMap('1.1.2')); await page.waitForTimeout(900);
  ok('al tocarla dice por qué', /Se abre cuando tu tríada A2 T1 esté completa\./.test(await txt('#ficha')), await txt('#ficha'));
  await page.screenshot({ path: SHOT('t-cerrada') });
  await ev(() => { MSEL = null; sumar('1.3', 'Beto', 'beto@x.com', '1'); }); await ver('v');
  ok('con las otras dos aceptadas, se abre', (await lug()) === JSON.stringify({ p: true, b: '' }), await lug());
  ok('y el servidor deja', !/ERR/.test(await t("invitar(T.v,'t1','1.1.2','z3@x.com')")), 'no dejó');
  console.log(fallas ? fallas + ' FALLAS' : 'TODO BIEN');
  await b.close();
})();
