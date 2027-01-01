// Prueba del acuerdo vivo: aportes, primer acuerdo, propuestas, próxima versión, respuestas, reservas, otros caminos, posiciones sin respuesta y pantalla.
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
    window.pausa = () => { const f = Date.now(); while (Date.now() - f < 5); };
    window.sumar = (pos, nombre, correo, inv) => putRow_(sheet_(), HEAD, sheet_().getLastRow() + 1, [pos, pos.split('.').length, nombre, correo, inv, 'Aceptada', new Date(), new Date(), 'Algo', 't1', 'Montevideo, Uruguay', '', '', ''], FORMATS[0]);
    window.nm = () => __mails.length; window.desde = n => __mails.slice(n).map(m => m.to + ' ' + m.subject);
    login('v', 'v@x.com'); login('w', 'w@x.com'); login('m', 'm@x.com'); login('i', 'i3@x.com');
  });
  const t = f => ev('t(() => ' + f + ')');
  ok('sin tema no se escribe', /tenga tema/.test(await t("guardarAporte(T.v,'t1','Hola',[])")));
  await ev(() => anotarTema(T.v, 't1', 'Confianza', 'Todo el planeta'));
  ok('sin sesión no se escribe', /ERR/.test(await t("guardarAporte('','t1','Hola',[])")));
  ok('vacío no', /Falta el texto/.test(await t("guardarAporte(T.v,'t1','  \\n ',[])")));
  ok('enlace peligroso no', /no parece/.test(await t("guardarAporte(T.v,'t1','x',[{titulo:'a',url:'javascript:alert(1)'}])")));
  ok('demasiado largo avisa y no recorta', /demasiado largo/.test(await t("guardarAporte(T.v,'t1','x'.repeat(45001),[])")));
  let n = await ev(() => nm());
  await ev(() => { guardarAporte(T.v, 't1', '=Quiero <b>más</b>\n\nconfianza ' + 'larga '.repeat(150), [{ titulo: 'Un video', url: 'youtube.com/abc' }]); guardarAporte(T.w, 't1', 'Que nos encontremos.', []); guardarAporte(T.m, 't1', 'Que se cumpla lo que se dice.', []); });
  ok('los primeros aportes no mandan correos', await ev(() => nm()) === n);
  ok('una fórmula se guarda como texto', (await ev(() => __book.getSheetByName('Escritos').rows[1][8]))[0] === '\u200B');
  let e = await ev(() => st('x'));
  ok('quien no entró lee, sin correos', e.aportes['1'].t[0] === '=' && !/@x\.com/.test(JSON.stringify(e)) && e.aportes['1'].enlaces[0].url === 'https://youtube.com/abc', JSON.stringify(e).slice(0, 300));
  ok('texto completo a pedido', e.aportes['1'].mas && await ev(() => verEscrito('t1', st('x').aportes['1'].id)[0].texto.length > 900));
  // --- la convocatoria va un alcance por delante
  ok('sin acuerdo, alcance 2 se puede', !/ERR/.test(await t("invitar(T.v,'t1','1.2','nueva@x.com')")));
  ok('sin acuerdo, alcance 3 no', /acuerdo de la altura 1/.test(await t("invitar(T.i,'t1','2.3.2','z@x.com')")), await t("invitar(T.i,'t1','2.3.2','z@x.com')"));
  await ev(() => cancelarInvitacion(T.v, 't1', '1.2'));
  // --- primer acuerdo
  ok('lo escriben las tres primeras', /tres primeras/.test(await t("guardarAcuerdo(T.i,'t1','x',[],'',[],'')")));
  ok('propuesta antes del acuerdo no', /todas las respuestas al acuerdo\./.test(await t("guardarPropuesta(T.w,'t1','2','x',[],'','')")));
  n = await ev(() => nm());
  await ev(() => guardarAcuerdo(T.v, 't1', 'Primero, la palabra.', [], '', [], ''));
  let ms = await ev(x => desde(x), n);
  ok('avisa a las otras dos', ms.length === 2 && !/v@x/.test(ms.join()), ms.join('|'));
  ok('choque de versiones', /Mientras tanto/.test(await t("guardarAcuerdo(T.v,'t1','Otro',[],'',[],'')")));
  ok('quien escribió no se cuenta ni deja reserva', await ev(() => st('v').prox.mio && st('v').prox.total === 2 && st('w').prox.faltan.length === 2) && /se puede modificar/.test(await t("responder(T.v,'t1','reserva','x',st('v').prox.id)")));
  await ev(() => guardarAcuerdo(T.v, 't1', 'Primero, la palabra dada.', [], '', [], st('v').prox.id));
  ok('al cambiar el texto se responde de nuevo', await ev(() => st('v').prox.faltan.map(f => f.pos).join() === '2,3'), JSON.stringify(await ev(() => st('v').prox.faltan)));
  ok('cualquiera de las tres cambia el acuerdo y se responde de nuevo', await ev(() => { guardarAcuerdo(T.w, 't1', 'De otra.', [], '', [], st('w').prox.id); const f = st('v').prox.faltan.map(f => f.pos).join(); guardarAcuerdo(T.v, 't1', 'Primero, la palabra dada.', [], '', [], st('v').prox.id); return f; }) === '1,3');
  ok('responder un texto viejo no', /Mientras tanto/.test(await t("responder(T.w,'t1','si','','viejo')")));
  ok('alcance 2 no responde el del alcance 1', /Por ahora no hay/.test(await t("responder(T.i,'t1','si','',st('i').prox.id)")));
  ok('responde una: falta', /"hecho":false/.test(await t("responder(T.w,'t1','si','',st('w').prox.id)")));
  ok('una reserva no frena', /"hecho":true/.test(await t("responder(T.m,'t1','reserva','Falta hablar de plazos.',st('m').prox.id)")));
  e = await ev(() => st('x'));
  ok('acuerdo del alcance 1 hecho', e.hecho && e.alcance === 1 && e.hecho.si === 2 && e.hecho.reservas === 1 && !e.prox && e.reservas.length === 1 && e.reservas[0].nombre === 'Bruno Díaz', JSON.stringify(e));
  ok('con el acuerdo se abre el alcance 3 y no el 4', await ev(() => { const tr = treeById_(readTrees_(), 't1'), p = peopleOf_(readAll_(), 't1'); return motivoAlcance_(tr, p, 3) === '' && /altura 2/.test(motivoAlcance_(tr, p, 4)); }));
  // --- con el acuerdo logrado, los aportes que se escribieron para él no se modifican
  ok('un aporte de un acuerdo logrado no se modifica', /ya se logró: no se modifica[\s\S]*altura 2/.test(await t("guardarAporte(T.m,'t1','Que se cumpla.',[],st('m').aportes['3'].id)")) && await ev(() => st('x').aportes['3'].alt === 1 && !st('x').aportes['3'].cambio));
  // --- alcance 2
  ok('tríada incompleta espera', /completa/.test(await t("guardarPropuesta(T.w,'t1','2','x',[],'','')")));
  await ev(() => { [['1.2', 'Mercedes Sosa', 'a@x.com', '1'], ['1.3', 'Primi Paz', 'b@x.com', '1'], ['2.2', 'Amanda Ríos', 'c@x.com', '2'], ['3.2', 'Iris Sur', 'd@x.com', '3'], ['3.3', 'Albert Mar', 'e@x.com', '3']].forEach(p => { sumar(p[0], p[1], p[2], p[3]); login(p[2][0], p[2]); }); });
  await ev(() => { 'abcde'.split('').concat('i').forEach(k => guardarAporte(T[k], 't1', 'Aporte de ' + k, [])); });
  ok('solo la tríada la escribe', /personas de la tríada/.test(await t("guardarPropuesta(T.c,'t1','1','x',[],'','')")));
  n = await ev(() => nm());
  await ev(() => guardarPropuesta(T.a, 't1', '1', 'Sumar encuentros por mes.', [], 'esto no va', ''));
  ms = await ev(x => desde(x), n);
  ok('queda enviada: avisa a su tríada y a la semilla, una vez a cada una', ms.length === 4 && ms.filter(m => /escribió la propuesta de su tríada/.test(m)).length === 2 && ms.filter(m => /Llegó una propuesta/.test(m)).length === 2 && await ev(() => st('x').propuestas['1'].estado) === 'Lista', ms.join('|'));
  n = await ev(() => nm()); await ev(() => guardarPropuesta(T.b, 't1', '1', 'Sumar un encuentro por mes.', [], '', st('b').propuestas['1'].id)); ms = await ev(x => desde(x), n);
  ok('la cambia otra de la tríada y solo se entera su tríada', ms.length === 2 && ms.every(m => /cambió la propuesta/.test(m)), ms.join('|'));
  ok('en el alcance más nuevo no hay "no se integró"', await ev(() => st('x').propuestas['1'].noInt === ''));
  ok('sin las tres propuestas no se escribe el nuevo acuerdo', /cuando lleguen las tres propuestas/.test(await t("guardarAcuerdo(T.w,'t1','Borrador',[],'',[st('w').propuestas['1'].id],st('w').hecho.id)")));
  ok('solo la base lo escribe', /tres primeras personas/.test(await t("guardarAcuerdo(T.a,'t1','x',[],'',[],st('a').hecho.id)")));
  await ev(() => responder(T.e, 't1', 'reserva', 'Que no sea siempre de noche.', ''));
  await ev(() => { [['2', 'c', ['w', 'i']], ['3', 'd', ['m', 'e']]].forEach(x => { guardarPropuesta(T[x[1]], 't1', x[0], 'Propuesta ' + x[0], [], '', ''); }); });
  // --- pantalla de la base, con dos propuestas por integrar
  const ver = async k => { await ev(k => { TOKEN = T[k] || ''; ARBOL = 't1'; PROPIO = false; LAST_STATE = ''; MSEL = null; ESC = null; if (!k) VISTA = 'red'; return load(); }, k); await page.waitForTimeout(250); };
  const txt = s => ev(q => document.querySelector(q) ? document.querySelector(q).innerText : '', s);
  await ver('m'); ok('los aportes quedan con su acuerdo, y para el que sigue se empieza de cero', await page.locator('#ayc .acuerdo.hecho .apac:not([open])').count() === 1 && /Acuerdo logrado de la altura 1/.test(await txt('#ayc')) && await ev(() => { const h = miAporteHtml(); return /Tu aporte para el acuerdo de la altura 2/.test(h) && /Escribir mi aporte/.test(h) && !/Que se cumpla/.test(h); }), await txt('#ayc'));
  await page.click('#ayc .apac summary'); { const ap = await txt('#ayc .apac'); ok('se leen al tocar, sin botones', /Que se cumpla lo que se dice\./.test(ap) && await page.locator('#ayc .apac button:has-text("Modificar"), #ayc .apac button:has-text("Borrar")').count() === 0, ap); }
  await ev(() => goMap('3')); await page.waitForTimeout(600); ok('en la ficha dice para qué acuerdo es y se puede borrar, no modificar', /Para el acuerdo de la altura 1/.test(await txt('#mcard')) && await page.locator('#mcard [data-borrar]').count() >= 1 && await page.locator('#mcard [data-apmod]').count() === 0, await txt('#mcard'));
  await ver('v');
  const orden = await ev(() => ['.tabs', '#map', '.mlegend', '#ayc'].map(q => document.querySelector(q).getBoundingClientRect().top));
  ok('orden: pestañas, dibujo, leyenda, Aportes y Acuerdos', orden.every((y, i) => !i || y > orden[i - 1]), orden.join());
  ok('nada nuevo entre el tema y las pestañas', await page.locator('.escri').count() === 0);
  const pan = await txt('#ayc');
  const pista = await ev(() => document.querySelector('#mcard [data-info="ayc"]').textContent);
  ok('panel', /Aportes y Acuerdos/.test(pan) && !/Al tocar a una persona/.test(pan) && /Al tocar a una persona en el fractal se lee su aporte\. Al tocar el triángulo del centro/.test(pista) && /Acuerdo logrado de la altura 1\n/.test(pan) && /Propuestas para el acuerdo de la altura 2/.test(pan) && /A2 T1 · Tu tríada\s+Sumar un encuentro por mes\./.test(pan) && /Propuesta 2/.test(pan) && /Propuesta 3/.test(pan) && /Escribir el acuerdo de la altura 2/.test(pan) && !/Todavía no escribieron|de 3 tríadas|Sumar la|Cada tríada conversa|logrado el|Tu aporte/.test(pan), pan);
  await page.click('#ayc [data-i="ayc"]'); ok('la «i» del título abre cómo se lee', /Al tocar a una persona/.test(await txt('#ayc')));
  await page.click('#ayc [data-i="ayc"]');
  ok('sin los textos que se sacaron', !/cualquiera que vea|brevedad|compartidos|te gustaría que pase/i.test(await ev(() => document.body.innerText)));
  ok('uniones encendidas: centro y tres tríadas', await page.locator('.luz').count() === 4, await page.locator('.luz').count());
  await page.screenshot({ path: SHOT('esc-panel'), fullPage: true });
  await page.click('#ayc [data-acmod]'); await page.waitForTimeout(600);
  ok('al escribirlo: las tres propuestas, reservas y no se sumó, sin casillas', /Sumar un encuentro/.test(await txt('#ayc')) && /Propuesta 2/.test(await txt('#ayc')) && /Reservas para tener/.test(await txt('#ayc')) && await page.locator('[data-integra], #escForm input[type=checkbox]').count() === 0 && await page.locator('#escNoInt').count() === 1);
  ok('primero el recuadro y abajo «Para tener en cuenta»', await ev(() => { const f = document.querySelector('#escForm'), p = document.querySelector('#ayc .paratener'); return !!p && !!(f.compareDocumentPosition(p) & Node.DOCUMENT_POSITION_FOLLOWING) && /Para tener en cuenta/.test(p.innerText); }));
  await page.screenshot({ path: SHOT('esc-proxima'), fullPage: true });
  await page.fill('#escTxt', 'La palabra dada, con un encuentro por mes, de día.'); await page.fill('#escNoInt', 'El horario fijo: se conversa en cada grupo.');
  ok('el botón dice a cuántas pregunta', await page.locator('#escForm button[type=submit]').innerText() === 'Guardar y preguntar a las 9 personas');
  await ev(() => render()); ok('el borrador no se pierde', /de día/.test(await ev(() => document.querySelector('#escTxt').value)));
  n = await ev(() => nm()); await page.click('#escForm button[type=submit]'); await page.waitForTimeout(400);
  ok('las tres quedan sumadas y se pregunta a las otras ocho', await ev(() => ['1', '2', '3'].map(k => st('x').propuestas[k].estado).join()) === 'Integrada,Integrada,Integrada' && (await ev(x => desde(x), n)).length === 8, (await ev(x => desde(x), n)).join('|'));
  e = await ev(() => st('x'));
  ok('el nuevo acuerdo espera y el anterior sigue', e.hecho.t === 'Primero, la palabra dada.' && e.prox.pide && /horario/.test(e.prox.noInt), JSON.stringify(e.prox));
  ok('integrada ya no cambia', /ya se sumó\. Se puede conversar con Virginia, Ana y Bruno para cambiar el acuerdo/.test(await t("guardarPropuesta(T.a,'t1','1','x',[],'',st('a').propuestas['1'].id)")));
  // --- respuestas desde la pantalla
  await ver('a'); ok('le toca responder', /Falta tu respuesta\./.test(await txt('#ayc')) && /Respuestas que faltan[\s\S]*y 2 más/.test(await txt('#ayc')) && await page.locator('[data-resp]').count() === 3, await txt('#ayc'));
  await page.screenshot({ path: SHOT('esc-responder'), fullPage: true });
  await page.click('[data-resp="si"]'); await page.waitForTimeout(250);
  ok('respondió', /estás de acuerdo/.test(await txt('#ayc')));
  await ver('b'); await page.click('[data-resp="reserva"]'); await page.waitForTimeout(500); await page.fill('#escTxt', 'Sumaría a las escuelas.'); await page.click('#escForm button[type=submit]'); await page.waitForTimeout(250);
  ok('reserva guardada', /con una reserva/.test(await txt('#ayc')) && /escuelas/.test(await ev(() => document.querySelector('.obj').textContent)), await txt('#ayc'));
  await ev(() => { 'wmi'.split('').forEach(k => responder(T[k], 't1', 'si', '', st(k).prox.id)); });
  // --- cambiar el acuerdo mientras no está logrado
  await ver('w'); await page.click('#ayc [data-acmod]'); await page.waitForTimeout(500);
  ok('avisa cuántas tendrían que responder de nuevo', /Ya respondieron 4 personas\. Si el acuerdo cambia, van a tener que responder de nuevo\./.test(await txt('#ayc')), await txt('#ayc')); await page.screenshot({ path: SHOT('esc-cambiar'), fullPage: true });
  n = await ev(() => nm()); await page.fill('#escTxt', 'La palabra dada, con un encuentro por mes, de día y al aire libre.'); await page.click('#escForm button[type=submit]'); await page.waitForTimeout(400);
  ok('se pregunta de nuevo a las ocho', (await ev(x => desde(x), n)).filter(m => /cambió el acuerdo/.test(m)).length === 8 && await ev(() => st('w').prox.mio && st('w').prox.faltan.length === 8), JSON.stringify(await ev(x => desde(x), n)));
  await ev(() => { guardarAcuerdo(T.v, 't1', 'La palabra dada, con un encuentro por mes, de día.', [], '', [], st('v').prox.id); 'awmi'.split('').forEach(k => responder(T[k], 't1', 'si', '', st(k).prox.id)); responder(T.b, 't1', 'reserva', 'Sumaría a las escuelas.', st('b').prox.id); });
  // --- tomar otro camino: un solo paso, sin avisos previos
  await ver('c'); n = await ev(() => nm()); await page.click('[data-resp="camino"]'); await page.waitForTimeout(500);
  const cam = await txt('#ayc');
  ok('pantalla: dos opciones, motivo opcional y sin correos ni fork', /Tomar otro camino[\s\S]*Irme de este árbol[\s\S]*queda libre[\s\S]*Plantar otro árbol con el mismo tema[\s\S]*Opcional[\s\S]*Confirmar/.test(cam) && !/fork|Me quedo|@/i.test(cam) && await page.locator('#camForm input[type=email]').count() === 0, cam);
  await page.click('#camForm input[value=plantar]'); ok('plantar: el botón dice Continuar', await page.locator('#camOk').innerText() === 'Continuar');
  await page.screenshot({ path: SHOT('esc-camino'), fullPage: true });
  await page.fill('#escTxt', 'Quiero empezar por los barrios.'); await page.click('#camOk'); await page.waitForTimeout(400);
  const pl = await ev(() => document.querySelector('#plantForm') ? document.querySelector('#plantForm').innerText : '');
  ok('lleva a plantar, con el mismo tema y Seguir también marcado', /Con el mismo tema: Confianza/.test(pl) && /Seguir también en Confianza/.test(pl) && await page.isChecked('#camSeguir'), pl);
  ok('todavía no cambió nada', (await ev(x => desde(x), n)).length === 0 && await ev(() => st('x').caminos.length === 0));
  await page.screenshot({ path: SHOT('esc-plantar'), fullPage: true });
  ok('sin correos no sale', /dos personas/.test(await t("tomarOtroCamino(T.c,'t1','',true,'','',false)")));
  await page.uncheck('#camSeguir'); await page.fill('#pl2', 'p@x.com'); await page.fill('#pl3', 'q@x.com'); await page.click('#plantForm button[type=submit]'); await page.waitForTimeout(600);
  ms = await ev(x => desde(x), n);
  const fk = await ev(() => { const s = getState(T.c, '', ''); return { n: s.arboles.filter(a => !a.ajeno).map(a => a.id).join(), tema: s.arbol.tema, ac: s.arbol.acordado, f: st('x').caminos[0], mails: desde(0).filter(m => /^[pq]@x/.test(m)).length }; });
  ok('sigue con su sesión en el árbol nuevo, mismo tema por acordar y enlazado', fk.n && fk.n !== 't1' && fk.tema === 'Confianza' && !fk.ac && fk.f.fork === fk.n && fk.f.ido && fk.mails === 2, JSON.stringify(fk));
  ok('su tríada se entera', ms.filter(m => /ya no está en el árbol/.test(m)).length === 2, ms.join('|'));
  // plantar otro árbol y seguir también en este: nada cambia acá salvo que queda enlazado
  const sq = await ev(() => { const antes = peopleOf_(readAll_(), 't1').length, falta = st('x').prox.faltan.length, m = nm(); const r = tomarOtroCamino(T.a, 't1', '', true, 'r@x.com', 's@x.com', true); return { r: r, antes: antes, despues: peopleOf_(readAll_(), 't1').length, falta: falta, falta2: st('x').prox.faltan.length, avisos: desde(m).filter(x => /ya no está/.test(x)).length, cam: st('x').caminos.filter(c => c.fork === r.arbol).length, sigue: !!st('a').yo }; });
  ok('plantar y seguir: sigue en el árbol, su respuesta sigue faltando y no se avisa salida', sq.r.arbol && sq.despues === sq.antes && sq.falta === sq.falta2 && sq.avisos === 0 && sq.cam === 1 && sq.r.errores.length === 0, JSON.stringify(sq));
  await ver('a'); ok('en Otros caminos: Plantó otro árbol, y conserva su respuesta', /Plantó otro árbol/.test(await ev(() => document.querySelector('#ayc').textContent)) && /Respondiste que estás de acuerdo/.test(await txt('#ayc')), await txt('#ayc'));
  // --- quien no responde
  ok('antes de los 3 días no se libera', /3 días/.test(await t("liberarPosicion(T.m,'t1','3.2')")));
  await ev(() => { const s = __book.getSheetByName('Escritos'); s.rows.forEach(r => { if (r[10] === 'En respuesta') { const d = JSON.parse(r[13]); d.pedido -= 4 * 864e5; r[13] = JSON.stringify(d); } }); escCache_ = null; });
  n = await ev(() => nm()); await ev(() => { revisarRespuestas_(); revisarRespuestas_(); });
  ms = await ev(x => desde(x), n);
  ok('a los 3 días avisa a la tríada, una vez por persona', ms.length === 4 && ms.every(x => /todavía no respondió/.test(x)), ms.join('|'));
  ok('ese aviso lleva a la página principal', await ev(() => __mails[__mails.length - 1].body.includes('https://whatmatters.pro/?acc=')) && await ev(() => WEB_) === '');
  await ver('m'); { const a = await txt('#ayc'), una = (a.match(/Respuestas que faltan/g) || []).length;
    ok('lo ve su tríada, en un solo lugar y dentro del acuerdo', /Proponer liberar la posición/.test(a) && una === 1 && !/Falta(n)? la/.test(a) && await page.locator('#ayc .acuerdo [data-libq]').count() >= 1, a); }
  ok('acuerdos anteriores: cerrados, en su recuadro y sin historial dentro del nuevo', await page.locator('#ayc .antes details:not([open])').count() === 1 && await page.locator('#ayc .acuerdo [data-hist]').count() === 0, await txt('#ayc'));
  await page.click('#ayc .antes summary'); await page.waitForTimeout(400);
  { const an = await txt('#ayc .antes'); ok('solo los logrados', /Acuerdo de la altura 1\s*Logrado el [^\n]+\s*Primero, la palabra dada\./.test(an) && !/De otra|Versión/.test(an), an); }
  await page.click('#ayc .antes summary'); await page.waitForTimeout(200);
  await page.click('#ayc [data-i="falta"]'); ok('una sola «i», con todo', /Conviene hablarlo\. Si pasan 3 días[\s\S]*3 días más para responder/.test(await txt('#ayc [data-info="falta"]')) && await page.locator('#ayc [data-i^="lib"]').count() === 0);
  await page.click('#ayc [data-libq="3.2"]'); ok('pregunta antes de proponer', /¿Proponer liberar su posición\?\s*Sí, proponer\s*No/.test(await txt('#ayc')), await txt('#ayc'));
  if (process.env.FOTOS) await page.screenshot({ path: process.env.FOTOS + '/liberar.png', fullPage: true });
  await page.click('#ayc [data-libq=""]'); ok('No no hace nada', !/¿Proponer liberar/.test(await txt('#ayc')) && await ev(() => st('m').liberar.every(l => !l.estado)));
  await ev(() => { MSEL = { type: 'p', pid: '3.2' }; mdraw(); mcard(); }); ok('también en la ficha', /Falta la respuesta de/.test(await txt('#mcard')) && await page.locator('#mcard [data-libq]').count() === 1, await txt('#mcard'));
  await ev(() => { MSEL = null; mdraw(); mcard(); });
  ok('ajena a la tríada no', /otras dos personas/.test(await t("liberarPosicion(T.w,'t1','3.2')")));
  await ev(() => liberarPosicion(T.m, 't1', '3.2')); await ver('e'); await page.click('#ayc [data-libq="3.2"]');
  ok('la segunda persona también confirma antes', /propone liberar su posición[\s\S]*¿Liberar su posición\? Recibe un correo y tiene 3 días más[\s\S]*Sí, estoy de acuerdo\s*No/.test(await txt('#ayc')) && await ev(() => st('m').liberar.every(l => l.estado !== 'Avisada')), await txt('#ayc')); await page.click('#ayc [data-libq=""]');
  ok('una propone, la otra confirma', /"avisada":false/.test(await t("liberarPosicion(T.m,'t1','3.2')")) && /"avisada":false/.test(await t("liberarPosicion(T.m,'t1','3.2')")) && /"avisada":true/.test(await t("liberarPosicion(T.e,'t1','3.2')")));
  await ver('d'); const lib = await txt('#ayc');
  ok('para conservar la posición hay que responder', /Para conservar tu posición hace falta responder/.test(lib) && await page.locator('#sigoBtn').count() === 0 && await page.locator('[data-resp="si"]').count() === 1, lib);
  await ev(() => guardarAporte(T.d, 't1', 'Otra cosa', [])); ok('otra actividad no cancela el aviso', await ev(() => !!st('d').miLugar));
  await ev(() => { responder(T.d, 't1', 'camino', 'Lo pienso.', st('d').prox.id); responder(T.d, 't1', 'quedo', '', st('d').prox.id); }); ok('responder sí lo cancela', await ev(() => !st('d').miLugar && !st('m').liberar.some(l => l.estado)));
  await ev(() => { liberarPosicion(T.m, 't1', '3.2'); liberarPosicion(T.e, 't1', '3.2'); responder(T.e, 't1', 'si', '', st('e').prox.id); revisarRespuestas_(); });
  ok('dentro del plazo no sale', await ev(() => !!index_(peopleOf_(readAll_(), 't1'))['3.2']));
  await ev(() => { __book.getSheetByName('Escritos').rows.forEach(r => { if (r[10] === 'Avisada') r[12] = new Date(Date.now() - 4 * 864e5); }); escCache_ = null; revisarRespuestas_(); });
  e = await ev(() => st('x'));
  ok('al vencer el plazo se libera y el acuerdo del alcance 2 queda hecho', await ev(() => !index_(peopleOf_(readAll_(), 't1'))['3.2']) && e.alcance === 2 && e.ronda === 3 && e.hecho.t === 'La palabra dada, con un encuentro por mes, de día.' && e.hecho.reservas === 1 && e.idos.length === 2, JSON.stringify({ a: e.alcance, h: e.hecho, p: e.prox }));
  // --- alcance 3: una tríada intermedia reúne tres propuestas
  await ev(() => { [['1.1.2', 'Uno', 'f@x.com', '1'], ['1.1.3', 'Dos', 'g@x.com', '1'], ['1.2.2', 'Tres', 'h@x.com', '1.2'], ['1.2.3', 'Cuatro', 'j@x.com', '1.2'], ['1.3.2', 'Cinco', 'k@x.com', '1.3'], ['1.3.3', 'Seis', 'l@x.com', '1.3']].forEach(p => { sumar(p[0], p[1], p[2], p[3]); login(p[2][0], p[2]); guardarAporte(T[p[2][0]], 't1', 'Aporte ' + p[1], []); }); });
  ok('la intermedia espera las tres', /tres propuestas/.test(await t("guardarPropuesta(T.v,'t1','1','x',[],'',''  )")), await t("guardarPropuesta(T.v,'t1','1','x',[],'','')"));
  await ev(() => { [['1.1', 'v', 'fg'], ['1.2', 'a', 'hj'], ['1.3', 'b', 'kl']].forEach(x => { guardarPropuesta(T[x[1]], 't1', x[0], 'De ' + x[0], [], '', ''); }); });
  await ver('v'); ok('sus tríadas y la de reunir', /A2 T1 · Tu tríada\s+Propuesta por escribir/.test(await txt('#ayc')) && !/Todavía no escribieron/.test(await txt('#ayc')) && /Llegaron a tu tríada A2 T1:\s+A3 T1 · /.test(await txt('#ayc')) && /Reunir las tres propuestas que llegaron/.test(await txt('#ayc')), await txt('#ayc'));
  await ev(() => goUnion('1')); await page.waitForTimeout(700);
  ok('la unión muestra las tres propuestas recibidas', /De 1\.1/.test(await txt('#mcard')) && /De 1\.3/.test(await txt('#mcard')) && /Reunir las propuestas/.test(await txt('#mcard')), await txt('#mcard'));
  await page.screenshot({ path: SHOT('esc-union'), fullPage: true });
  await page.click('[data-prmod="1"]'); await page.waitForTimeout(500); ok('reunir pide qué no se integró', await page.locator('#escNoInt').count() === 1);
  await page.fill('#escTxt', 'Reunida'); await page.fill('#escNoInt', 'Lo de Seis: no entra en el tema.'); await page.click('#escForm button[type=submit]'); await page.waitForTimeout(250);
  ok('llega a la base', await ev(() => st('x').propuestas['1'].estado === 'Lista' && st('x').propuestas['1'].alcance === 3 && /Seis/.test(st('x').propuestas['1'].noInt)));
  ok('las tres reunidas ya no cambian solas', /ya se sumó/.test(await t("guardarPropuesta(T.f,'t1','1.1','x',[],'',st('f').propuestas['1.1'].id)")));
  // --- convocar, debajo de la leyenda
  await ver('w'); await ev(() => goMap('2.2')); await page.waitForTimeout(600);
  const po = await ev(() => ['#map', '.mlegend', '#ficha form.inv', '#ayc'].map(q => document.querySelector(q) ? document.querySelector(q).getBoundingClientRect().top : -1e6));
  ok('la leyenda va pegada al árbol, y después convocar y Aportes y Acuerdos', po.every((y, i) => !i || y > po[i - 1]) && /[Ee]l acuerdo/.test(await txt('#mcard')), po.join());
  await page.screenshot({ path: SHOT('esc-convocar'), fullPage: true });
  await ev(() => goMap(M.me)); await page.waitForTimeout(500); ok('Irme solo en la ficha propia', await page.locator('#ficha #irmeSi').count() === 1); await page.screenshot({ path: SHOT('esc-propia'), fullPage: true });
  // --- tocar los centros
  await ver('v'); const fr = await txt('#mcard');
  ok('frase con tríadas de alcance 2', /se lee el acuerdo del árbol\. Al tocar el triángulo que une a tres personas \(tríada\)/.test(await ev(() => document.querySelector('#mcard [data-info="ayc"]').textContent)) && !/Al tocar/.test(fr), fr);
  await ev(() => goUnion('')); await page.waitForTimeout(500);
  ok('centro del árbol: va directo a la sección', await ev(() => !MSEL && !document.querySelector('#aycVolver')) && /La palabra dada, con un encuentro/.test(await txt('#mcard')));
  await page.screenshot({ path: SHOT('esc-centro'), fullPage: true });
  await ev(() => { MSEL = { type: 't', b: '1' }; mdraw(); mcard(); }); await page.waitForTimeout(200);
  const tri = await txt('#mcard'), fi = await txt('#ficha'); ok('otra tríada: la propuesta sola, y la ficha sin Completa ni recuadros', tri.indexOf('Propuesta para enriquecer') >= 0 && !/Aporte de/.test(tri) && !/Completa|cuelgan/.test(fi) && await page.locator('#ficha .chipt').count() === 0, fi + tri);
  await page.screenshot({ path: SHOT('esc-triada'), fullPage: true });
  // --- salir, volver, quitar, visitante, lista
  await ev(() => { responder(T.l, 't1', 'camino', 'No es lo mío.', ''); responder(T.l, 't1', 'quedo', '', ''); }); ok('quedarse retira el otro camino', await ev(() => !st('l').miCamino && st('x').caminos.length === 2));
  ok('quitar un aporte: solo administradora', /administradora/.test(await t("quitarAporte(T.w,'t1',st('w').aportes['3'].id)")));
  await ver('v'); await ev(() => goMap('3')); await page.waitForTimeout(600); ok('ficha de persona con volver', /Ver el acuerdo del árbol/.test(await txt('#mcard')) && !/← Volver/.test(await txt('#mcard')) && /Propuesta de su tríada/.test(await txt('#mcard')) && await page.locator('#mcard [data-qap]').count() === 1, await txt('#mcard'));
  await page.click('#aycVolver'); ok('volver', /cuerdo (logrado )?de la altura/.test(await txt('#mcard')));
  await page.click('[data-tab="lista"]'); await page.waitForTimeout(200); ok('también en Lista', /Propuestas para el acuerdo de la altura/.test(await txt('#ayc')));
  await page.click('[data-lp="1"] >> nth=0').catch(async () => { await page.click('[data-lp] >> nth=0'); }); await page.waitForTimeout(400);
  const li = await txt('#mcard'); ok('en la Lista se lee ahí mismo, con la propuesta de la tríada', await ev(() => TAB === 'lista') && /Aporte/.test(li) && /Propuesta de (tu|su) tríada/.test(li) && /Ver en el fractal/.test(li) && /Ver el acuerdo del árbol/.test(li), li);
  await page.screenshot({ path: SHOT('esc-lista'), fullPage: true });
  await page.click('#mcard [data-gomap]'); await page.waitForTimeout(500); ok('Ver en el fractal lleva al fractal', await ev(() => TAB === 'mapa' && !!MSEL && MSEL.type === 'p'));
  await page.click('#aycVolver'); await page.waitForTimeout(200);
  const mio = await txt('#mcard'); ok('con la propuesta de la tríada ya escrita, Tu aporte no está en la sección', !/Tus? aportes?\n/.test(mio) && !/\d de acuerdo/.test(mio), mio);
  await ev(() => goMap(M.me)); await page.waitForTimeout(500);
  ok('en la ficha propia: lo logrado se lee y se borra, y se ofrece escribir para lo que sigue', await page.locator('#mcard [data-apmod]').count() === 0 && await page.locator('#mcard [data-borrar]').count() >= 1 && /Escribir mi aporte para el acuerdo de la altura \d/.test(await txt('#mcard')) && !/Sumar otro aporte/.test(await txt('#mcard')), await txt('#mcard'));
  await ver(''); ok('quien no entró lo lee sin botones', /Acuerdo logrado de la altura/.test(await txt('#ayc')) && await page.locator('#ayc [data-resp], #ayc [data-acmod], #apEscribir').count() === 0, await txt('#ayc'));
  await page.click('#ayc .antes summary'); await page.waitForTimeout(400); ok('acuerdos anteriores, también sin entrar', /Acuerdo de la altura 1/.test(await txt('#ayc .antes')) && /Primero, la palabra dada/.test(await txt('#ayc .antes')), await txt('#ayc'));
  // --- los borradores no chocan y otro árbol empieza vacío
  ok('otro árbol, nada escrito', await ev(() => { const o = readTrees_().filter(x => x.id !== 't1')[0]; const s = getState('', '', o.id).escritos; return !s.hecho && !Object.keys(s.aportes).length; }));
  await b.close(); console.log(fallas ? fallas + ' FALLAS' : 'TODO BIEN');
})();
