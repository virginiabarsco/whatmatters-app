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
  // --- aportes: varios, modificar y borrar
  await ev(() => ['v', 'w', 'm'].forEach(k => guardarAporte(T[k], 't1', 'Aporte uno de ' + k, [])));
  await ev(() => guardarAporte(T.v, 't1', 'Aporte dos de v', []));
  let e = await ev(() => st('w'));
  ok('quedan los dos, el nuevo arriba', e.aportes['1'].lista.length === 2 && e.aportes['1'].lista[0].t === 'Aporte dos de v' && e.aportes['1'].t === 'Aporte dos de v', JSON.stringify(e.aportes['1']));
  await ev(() => guardarAporte(T.v, 't1', 'Aporte uno cambiado', [], st('v').aportes['1'].lista[1].id));
  e = await ev(() => st('w'));
  ok('se modifica y queda dicho', e.aportes['1'].lista[1].t === 'Aporte uno cambiado' && !!e.aportes['1'].lista[1].modificado);
  ok('el texto anterior no queda', !/Aporte uno de v/.test(await ev(() => hoja())));
  ok('no se modifica uno ajeno', /No encontramos/.test(await t("guardarAporte(T.w,'t1','x',[],st('w').aportes['1'].id)")));
  await ev(() => borrarAporte(T.v, 't1', st('v').aportes['1'].lista[0].id));
  e = await ev(() => st('w'));
  ok('borrado: queda la constancia sin el texto', !!e.aportes['1'].lista[0].borrado && !e.aportes['1'].lista[0].t && e.aportes['1'].t === 'Aporte uno cambiado' && !/Aporte dos de v/.test(await ev(() => hoja())), JSON.stringify(e.aportes['1']));
  ok('sin historial de versiones', await ev(() => verEscrito('t1', st('w').aportes['1'].id).length === 1));
  await ev(() => borrarAporte(T.m, 't1', st('m').aportes['3'].id));
  ok('si borra el único, vuelve a faltar', await ev(() => st('x').aportes['3'].quitado));
  await ev(() => guardarAporte(T.m, 't1', 'De nuevo', []));
  // --- primer acuerdo: quien escribió, quien responde
  await ev(() => guardarAcuerdo(T.w, 't1', 'La palabra.', [], '', [], ''));
  await ver('w'); let a = await txt('#ayc');
  ok('quien escribió: sin responder, con Modificar', /Escribiste el acuerdo el/.test(a) && /Faltan las respuestas de/.test(a) && !/Respondieron/.test(a) && !/Respondiste/.test(a) && await page.locator('#ayc [data-resp]').count() === 0 && await page.locator('#ayc [data-acmod]').innerText() === 'Modificar', a);
  await ver('v'); a = await txt('#ayc');
  ok('quien responde: cuatro botones y, por ser de la semilla, Modificar', /Falta[n]? tu respuesta y la de/.test(a) && await page.locator('#ayc .resp4 button').allInnerTexts().then(l => l.join('|')) === 'De acuerdo|Aportar|Sigo, con una reserva|Tomo otro camino' && await page.locator('#ayc [data-acmod]').count() === 1, a);
  await page.screenshot({ path: SHOT('resp-cuatro'), fullPage: true });
  const n = await ev(() => nm());
  await clic('#ayc .resp4 [data-aportar]');
  ok('Aportar abre uno nuevo', await page.inputValue('#escTxt') === '' && /La palabra\./.test(await txt('#mcard')));
  await page.fill('#escTxt', 'Sumo los plazos'); await clic('#escForm button[type=submit]');
  ok('avisa a quien escribió', (await ev(x => desde(x), n)).join() === 'w@x.com Virginia Barsco sumó un aporte · «Confianza»' || /^w@x\.com .*sumó un aporte/.test((await ev(x => desde(x), n)).join()), (await ev(x => desde(x), n)).join());
  ok('aportar no es responder', await ev(() => st('v').prox.mia === '' && st('v').aportes['1'].lista.length === 3));
  await ver('v'); await clic('#ayc .resp4 [data-resp="si"]'); a = await txt('#ayc');
  ok('después de responder', /Respondiste que estás de acuerdo\./.test(a) && /Cambiar mi respuesta/.test(a) && await page.locator('#ayc .resp4').count() === 0 && await page.locator('#ayc [data-aportar]').count() >= 1, a);
  await clic('#ayc [data-cambiar]'); ok('cambiar la respuesta trae los botones', await page.locator('#ayc .resp4 button').count() === 4);
  // --- reserva
  await clic('#ayc .resp4 [data-resp="reserva"]');
  ok('el formulario de la reserva', /Tu reserva/.test(await txt('#mcard')) && /¿Qué convendría tener en cuenta más adelante\?/.test(await txt('#mcard')) && !/a la vista/.test(await txt('#mcard')), await txt('#mcard'));
  await page.fill('#escTxt', 'Los plazos'); await clic('#escForm button[type=submit]');
  await ev(() => responder(T.m, 't1', 'si', '', st('m').prox.id));
  e = await ev(() => st('x'));
  ok('acuerdo hecho con una reserva', e.hecho && e.hecho.si === 2 && e.hecho.reservas === 1, JSON.stringify(e.hecho));
  await ver('v'); a = await txt('#ayc');
  ok('Reservas y otros caminos, con Modificar y Borrar', /Reservas y otros caminos/.test(a) && !/Objeciones/.test(a) && await page.locator('[data-resmod]').count() === 1, a);
  await clic('[data-resmod]'); ok('modificar trae el texto', await page.inputValue('#escTxt') === 'Los plazos'); await page.fill('#escTxt', 'Los plazos de cada encuentro'); await clic('#escForm button[type=submit]');
  e = await ev(() => st('v')); ok('reserva modificada', e.reservas.length === 1 && e.reservas[0].t === 'Los plazos de cada encuentro' && !!e.reservas[0].modificada && e.hecho.reservas === 1, JSON.stringify(e.reservas));
  await ver('v'); await clic('.lista.obj [data-borrar]');
  ok('avisa antes de borrar', /Al borrar tu reserva, pasás a estar de acuerdo\./.test(await txt('.lista.obj')));
  await page.screenshot({ path: SHOT('resp-reserva'), fullPage: true });
  await clic('[data-resbok]'); e = await ev(() => st('v')); a = await txt('#ayc');
  ok('borrar la reserva es estar de acuerdo', e.hecho.si === 3 && e.hecho.reservas === 0 && !!e.reservas[0].borrada && !/Los plazos de cada/.test(await ev(() => hoja())) && /logrado el [^\n]*(\n|$)/.test(a) && !/con reservas|de acuerdo ·/.test(a) && /Reserva borrada el/.test(a), JSON.stringify(e.hecho) + a);
  // --- varias reservas
  ok('después de hecho se suman reservas', (await ev(() => { responder(T.v, 't1', 'reserva', 'Primera', ''); responder(T.v, 't1', 'reserva', 'Segunda', ''); return st('v').reservas.filter(r => r.mio && !r.borrada).map(r => r.t).join(); })) === 'Segunda,Primera');
  await ver('v'); await clic('.lista.obj [data-borrar]'); ok('si quedan otras, no habla de estar de acuerdo', /¿Borrar esta reserva\?/.test(await txt('.lista.obj')));
  await clic('[data-resbok]'); ok('borra solo esa', await ev(() => st('v').reservas.filter(r => r.mio && !r.borrada).length === 1));
  await ev(() => borrarReserva(T.v, 't1', st('v').reservas.filter(r => r.mio && !r.borrada)[0].id));
  // mientras se juntan las respuestas
  await ev(() => { const x = readEsc_('t1').filter(e => e.tipo === 'Acuerdo' && e.estado === 'Hecho')[0]; appendEsc_({ arbol: 't1', tipo: 'Acuerdo', clave: 'semilla', nombre: 'Mercedes', correo: 'w@x.com', texto: 'Nueva versión.', enlaces: [], estado: 'En respuesta', alc: 2, v: x.v + 1, datos: { pedido: Date.now() } }); escCache_ = null; });
  await ev(() => { responder(T.v, 't1', 'reserva', 'Matiz uno', st('v').prox.id); });
  await ev(() => { responder(T.v, 't1', 'reserva', 'Matiz dos', st('v').prox.id); });
  ok('quedan las dos mientras se responde', await ev(() => st('v').prox.mia === 'reserva' && st('v').reservas.filter(r => r.mio && !r.borrada).length === 2), await ev(() => JSON.stringify(st('v').reservas)));
  await ver('v'); a = await txt('#ayc');
  ok('dice reservas y deja sumar otra', /seguís, con reservas\./.test(a) && await page.locator('.lista.obj [data-resp="reserva"]').count() === 1, a);
  await clic('.lista.obj [data-resp="reserva"]'); ok('la nueva empieza vacía', await page.inputValue('#escTxt') === ''); await page.fill('#escTxt', 'Matiz tres'); await clic('#escForm button[type=submit]');
  ok('tres reservas', await ev(() => st('v').reservas.filter(r => r.mio && !r.borrada).length === 3));
  await ver('v'); await clic('#ayc [data-cambiar]'); await clic('#ayc .resp4 [data-resp="si"]'); a = await txt('#ayc');
  ok('avisa antes de pasar a de acuerdo', /Al pasar a estar de acuerdo, se borran tus reservas\./.test(a) && await ev(() => st('v').prox.mia === 'reserva'), a);
  await page.screenshot({ path: SHOT('resp-varias'), fullPage: true });
  await clic('#ayc [data-resp="si"][data-conf]');
  ok('de acuerdo borra las reservas y queda la constancia', await ev(() => st('v').prox.mia === 'si' && !st('v').reservas.some(r => r.mio && !r.borrada) && !/Matiz/.test(hoja())), await ev(() => JSON.stringify(st('v').prox)));
  // --- aportes en la ficha
  await ver('v'); await ev(() => { MSEL = { type: 'p', pid: M.me }; mdraw(); mcard(); }); await page.waitForTimeout(300); a = await txt('#mcard');
  ok('ficha propia: todos, con fecha, y borrar', /Aportes de Virginia/.test(a) && /Borrado el/.test(a) && a.indexOf('Sumo los plazos') < a.indexOf('Aporte uno cambiado') && await page.locator('#mcard [data-apmod]').count() === 2 && !/versiones/.test(a), a);
  await page.screenshot({ path: SHOT('resp-ficha'), fullPage: true });
  await clic('#mcard [data-borrar]'); await clic('[data-apbok]'); ok('borrar desde la pantalla', await ev(() => st('v').aportes['1'].lista.filter(x => x.borrado).length === 2));
  await ver('w'); await ev(() => goMap('1')); await page.waitForTimeout(600);
  ok('ficha ajena sin botones de cambio', await page.locator('#mcard [data-apmod], #mcard [data-borrar], #mcard [data-aportar]').count() === 0, await txt('#mcard'));
  // --- propuestas de tríada
  await ev(() => { putRow_(sheet_(), HEAD, sheet_().getLastRow() + 1, ['1.2', 2, 'Ana Alves', 'a@x.com', '1', 'Aceptada', new Date(), new Date(), 'Algo', 't1', 'Montevideo, Uruguay', '', '', ''], FORMATS[0]); putRow_(sheet_(), HEAD, sheet_().getLastRow() + 1, ['1.3', 2, 'Beto Bas', 'b@x.com', '1', 'Aceptada', new Date(), new Date(), 'Algo', 't1', 'Montevideo, Uruguay', '', '', ''], FORMATS[0]); login('a', 'a@x.com'); login('b', 'b@x.com'); guardarAporte(T.a, 't1', 'De Ana', []); guardarAporte(T.b, 't1', 'De Beto', []); guardarPropuesta(T.a, 't1', '1', 'Propuesta de Ana', [], '', ''); });
  ok('la modifica cualquiera de la tríada', /"igual":false/.test(await t("guardarPropuesta(T.b,'t1','1','Otra',[],'',st('b').propuestas['1'].id)")));
  await ver('a'); await ev(() => goUnion('1')); await page.waitForTimeout(600);
  ok('propuesta enviada: Modificar o Mantener el acuerdo, sin aceptar', await page.locator('#mcard [data-prmod]').count() === 1 && await page.locator('#mcard [data-mantener]').count() === 1 && /Escrita por Beto/.test(await txt('#mcard')) && !/Aceptar|Retirar/.test(await txt('#mcard')), await txt('#mcard'));
  await clic('#mcard [data-mantener]'); await ev(() => goUnion('1')); await page.waitForTimeout(600);
  ok('mantener: queda enviada con un toque', await ev(() => st('x').propuestas['1'].mantiene && st('x').propuestas['1'].estado === 'Lista') && /Mantener el acuerdo\./.test(await txt('#mcard')) && await page.locator('#mcard [data-mantener]').count() === 0, await txt('#mcard'));
  await page.screenshot({ path: SHOT('resp-mantener'), fullPage: true });
  await clic('#mcard [data-prmod]'); ok('al modificarla empieza vacía', await page.inputValue('#escTxt') === '');
  await b.close(); console.log(fallas ? fallas + ' FALLAS' : 'TODO BIEN');
})();
