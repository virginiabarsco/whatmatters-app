// Prueba de las pestañas Acciones y Novedades, las preferencias de correo y el resumen diario. Antes: python3 test/mkharness.py
const { chromium } = require('playwright');
const SHOT = (n) => __dirname + '/capturas/' + n + '.png';
let fallas = 0;
const ok = (n, c, x) => { if (!c) fallas++; console.log((c ? 'OK   ' : 'FALLA') + ' ' + n + (c ? '' : '  → ' + x)); };
(async () => {
  const b = await chromium.launch();
  const page = await b.newPage({ viewport: { width: 390, height: 844 } });
  page.on('pageerror', e => { fallas++; console.log('PAGEERR', e.message); });
  await page.goto('file://' + __dirname + '/harness.html'); await page.waitForTimeout(500);
  const ev = (f, a) => page.evaluate(f, a), txt = q => ev(q => (document.querySelector(q) || {}).innerText || '', q);
  await ev(() => {
    window.T = {};
    window.login = (k, m) => { __clearWait(); pedirCodigo(m); return (T[k] = entrarConEnlace(__mails[__mails.length - 1].body.match(/acc=([a-f0-9]{40})/)[1]).token); };
    window.st = k => getState(T[k], '', '');
    window.mias = k => st(k).acciones.mias.map(x => x.titulo + ': ' + x.t); window.esp = k => st(k).acciones.espera.map(x => x.quienes.join('+') + ': ' + x.t); window.nov = k => st(k).novedades.map(x => x.nombre + ' ' + x.que);
    login('v', 'v@x.com'); login('w', 'w@x.com'); login('m', 'm@x.com'); login('i', 'i3@x.com');
  });
  const J = async (f, k) => JSON.stringify(await ev(([f, k]) => window[f](k), [f, k]));
  ok('sin tema: lo anota la posición 1 y nadie más', /Anotar el tema/.test(await J('mias', 'v')) && !/tema/.test(await J('mias', 'w')), await J('mias', 'v'));
  ok('sin tema no se piden aportes', !/aporte/i.test(await J('mias', 'w') + await J('esp', 'v')));
  await ev(() => anotarTema(T.v, 't1', 'Confianza', 'Todo el planeta'));
  ok('te toca tu aporte', /Escribir tu aporte/.test(await J('mias', 'v')), await J('mias', 'v'));
  ok('se espera a las de tus tríadas, en plural', /Ana Torres\+Bruno Díaz: Sus aportes/.test(await J('esp', 'v')) && !/Carla/.test(await J('esp', 'v')), await J('esp', 'v'));
  ok('Ana espera también a Carla', /Carla Ruiz/.test(await J('esp', 'w')), await J('esp', 'w'));
  ok('sin correos de otras personas en el estado', await ev(() => !/[wm]@x\.com/.test(JSON.stringify(st('v').acciones) + JSON.stringify(st('v').novedades))));
  ok('quien no entró no recibe nada de esto', await ev(() => { const s = getState('', '', 't1'); return s.acciones === null && s.novedades === null && s.correos === null; }));
  // solicitudes: le toca a quien coordina y su tríada lo ve
  await ev(() => { __clearWait(); pedirSumarme('', 't1', 'Nora', 'nora@x.com', 'Clima', ''); confirmarPedido(readPedidos_().filter(q => q.correo === 'nora@x.com')[0].clave); });
  ok('solicitud: le toca a quien coordina y no se repite en lo que espera', /Responder a la solicitud de Nora/.test(await J('mias', 'v')) && !/Nora/.test(await J('esp', 'v')), await J('mias', 'v'));
  ok('solicitud: su tríada ve de quién depende', /Virginia Barsco: Responder a la solicitud de Nora/.test(await J('esp', 'w')) && !/Nora/.test(await J('mias', 'w')), await J('esp', 'w'));
  ok('solicitud: quien no está en esa tríada no la ve', !/Nora/.test(await J('esp', 'i')), await J('esp', 'i'));
  await ev(() => setPedido_(readPedidos_().filter(q => q.correo === 'nora@x.com')[0], { estado: 'Convocada' }));
  await ev(() => ['v', 'w', 'm'].forEach(k => guardarAporte(T[k], 't1', 'Aporte ' + k, [])));
  ok('las tres pueden escribir el acuerdo', /Escribir el primer acuerdo/.test(await J('mias', 'v')) && /Escribir el primer acuerdo/.test(await J('mias', 'm')) && !/acuerdo/.test(await J('mias', 'i')));
  ok('novedades: las de la tríada y no la propia', /Ana Torres escribió su aporte/.test(await J('nov', 'v')) && !/Virginia Barsco escribió/.test(await J('nov', 'v')), await J('nov', 'v'));
  ok('Carla ve lo de su tríada y no lo de Bruno', /Ana Torres escribió/.test(await J('nov', 'i')) && !/Bruno Díaz escribió/.test(await J('nov', 'i')), await J('nov', 'i'));
  let n = await ev(() => __mails.length);
  await ev(() => { guardarCorreos(T.m, false, true); guardarAcuerdo(T.v, 't1', 'Primer texto', [], '', [], ''); });
  ok('quien no quiere avisos no los recibe', await ev(n => __mails.slice(n).map(m => m.to).join(), n) === 'w@x.com' && /Mi perfil/.test(await ev(() => __mails[__mails.length - 1].htmlBody)));
  ok('igual lo ve en Acciones', /Responder al primer acuerdo/.test(await J('mias', 'm')) && /Ana Torres\+Bruno Díaz: Sus respuestas al acuerdo/.test(await J('esp', 'v')), await J('esp', 'v'));
  ok('el acuerdo es novedad para todo el árbol', /Virginia Barsco escribió el primer acuerdo/.test(await J('nov', 'i')));
  await ev(() => { __clearWait(); pedirCodigo('m@x.com'); }); ok('el correo para entrar llega siempre', await ev(() => __mails[__mails.length - 1].to) === 'm@x.com');
  await ev(() => { responder(T.w, 't1', 'si', '', getState(T.w, '', 't1').escritos.prox.id); responder(T.m, 't1', 'reserva', 'Plazos', getState(T.m, '', 't1').escritos.prox.id); });
  ok('acuerdo hecho', /El acuerdo del alcance 1 está hecho/.test(await J('nov', 'i')) && /dejó una reserva/.test(await J('nov', 'i')));
  ok('ahora toca convocar el alcance 2', /Convocar a 2 personas/.test(await J('mias', 'v')) && /posición 2\.2/.test(await J('mias', 'w')), await J('mias', 'v') + await J('mias', 'w'));
  await ev(() => invitar(T.w, 't1', '2.2', 'nueva@x.com'));
  ok('se espera la respuesta a la convocatoria, solo para quien convocó', /nueva@x\.com: Su respuesta a la convocatoria/.test(await J('esp', 'w')) && !/nueva@/.test(await J('esp', 'v')));
  // resumen diario
  n = await ev(() => __mails.length); await ev(() => { guardarCorreos(T.w, true, false); resumenDiario_(); });
  let rs = await ev(n => __mails.slice(n).map(m => ({ to: m.to, s: m.subject, h: m.htmlBody })), n);
  ok('un resumen por persona, menos quien no lo quiere', rs.map(r => r.to).sort().join() === 'i3@x.com,m@x.com,v@x.com' && rs.every(r => /Novedades/.test(r.s) && /whatmatters\.pro\/prueba\/\?acc=/.test(r.h) && /Confianza/.test(r.h)), JSON.stringify(rs.map(r => r.to)));
  n = await ev(() => __mails.length); await ev(() => resumenDiario_()); ok('sin nada nuevo no sale', await ev(() => __mails.length) === n);
  await ev(() => { const f = Date.now(); while (Date.now() - f < 5); guardarAporte(T.w, 't1', 'Otro aporte', []); marcarVistas(T.v); resumenDiario_(); });
  ok('lo ya visto en la app no va al resumen', await ev(n => !__mails.slice(n).some(m => m.to === 'v@x.com') && __mails.slice(n).some(m => m.to === 'm@x.com'), n));
  // pantalla
  await ev(() => { const p = 'pref_v@x.com', d = JSON.parse(__props[p]); d.visto = 0; __props[p] = JSON.stringify(d); localStorage.clear(); TOKEN = T.v; ARBOL = 't1'; PROPIO = false; LAST_STATE = ''; return load(); }); await page.waitForTimeout(300);
  ok('tres pestañas al mismo nivel, con números', /Tus árboles[\s\S]*Acciones \d+[\s\S]*Novedades \d+/.test(await txt('.nav')), await txt('.nav'));
  ok('entran en el celular', await ev(() => { const r = document.querySelector('.nav').getBoundingClientRect(); return r.right <= 390 && r.height < 60 && document.documentElement.scrollWidth <= 390; }));
  ok('Tus árboles: solo el nombre', (await ev(() => document.querySelector('.mis .tcard').innerText.trim())) === 'Confianza', await txt('.mis .tcard'));
  ok('árboles de la red: nombre y lugar', await ev(() => { const d = document.createElement('div'); d.innerHTML = tcardHtml({ id: 'z', titulo: 'Agua', lugar: 'Salto, Uruguay', ajeno: true, personas: 4 }, false); return d.textContent === 'AguaSalto, Uruguay'; }) && !(await ev(() => /están a la vista: al tocar/.test(document.body.innerHTML + todosArboles()))));
  await page.screenshot({ path: SHOT('nav-arboles') });
  await ev(() => window.scrollTo(0, 900)); await page.waitForTimeout(150);
  ok('quedan fijas al bajar y se pueden tocar', await ev(() => { const r = document.querySelector('.nav').getBoundingClientRect(), e = document.elementFromPoint(r.left + 20, r.top + 20); return window.scrollY > 500 && r.top >= 0 && r.top < 12 && !!e.closest('.nav'); }), await ev(() => window.scrollY + ' ' + document.querySelector('.nav').getBoundingClientRect().top));
  await page.screenshot({ path: SHOT('nav-fijas') });
  await page.click('[data-nav="acciones"]'); await page.waitForTimeout(150);
  ok('Acciones muestra solo la lista', /Lo que te toca/.test(await txt('#app')) && !(await page.$('#map')) && !(await page.$('#ayc')));
  await page.screenshot({ path: SHOT('nav-acciones') });
  await page.click('.paso >> nth=0'); await page.waitForTimeout(700); ok('lleva al lugar: convocar', await page.locator('#ficha form.inv').count() === 1, await txt('#ficha'));
  await page.click('[data-nav="novedades"]'); await page.waitForTimeout(150);
  ok('Novedades destaca lo nuevo y el número se va', await page.locator('.nueva').count() > 0 && !/Novedades \d/.test(await txt('.nav')), await txt('.nav'));
  await page.screenshot({ path: SHOT('nav-novedades') });
  await ev(() => { LAST_STATE = ''; return load(); }); await page.waitForTimeout(200); ok('sigue destacado mientras se mira', await page.locator('.nueva').count() > 0);
  await page.click('[data-nav="acciones"]'); await page.click('[data-nav="novedades"]'); await page.waitForTimeout(100); ok('al volver ya no', await page.locator('.nueva').count() === 0);
  await page.click('.paso:has-text("primer acuerdo"), .paso:has-text("acuerdo del alcance")'); await page.waitForTimeout(600); ok('una novedad del acuerdo lleva a la sección', await ev(() => NAV) === 'arboles' && /El acuerdo/.test(await txt('#ayc')) && await ev(() => document.querySelector('#ayc').getBoundingClientRect().top >= document.querySelector('.nav').getBoundingClientRect().bottom - 1 || window.scrollY === 0), await ev(() => document.querySelector('#ayc').getBoundingClientRect().top + ' ' + document.querySelector('.nav').getBoundingClientRect().bottom));
  await page.click('[data-perfil]'); await page.waitForTimeout(150); ok('Mi perfil: dos opciones de correo', await page.locator('[data-correo]:checked').count() === 2);
  await page.uncheck('[data-correo="r"]'); await page.waitForTimeout(200); ok('se guarda al tocar', await ev(() => { const p = pref_('v@x.com'); return p.a && !p.r; })); await page.screenshot({ path: SHOT('nav-perfil'), fullPage: true });
  // carla escribe desde Acciones
  await ev(() => { TOKEN = T.i; LAST_STATE = ''; PERFIL = false; NAV = 'acciones'; return load(); }); await page.waitForTimeout(250); await page.click('.paso:has-text("Escribir tu aporte")'); await page.waitForTimeout(500);
  ok('escribir tu aporte abre el formulario', await page.locator('#escTxt').count() === 1);
  // salir: novedad para la tríada; árbol que desaparece no deja novedades
  await ev(() => irseDelArbol(T.i, 't1')); ok('al irse alguien, su tríada se entera sin correo', /Carla Ruiz ya no está en el árbol\. La posición 2\.3 vuelve a Por convocar/.test(await J('nov', 'w')) && !/Carla/.test(await J('nov', 'm')), await J('nov', 'w'));
  await b.close(); console.log(fallas ? fallas + ' FALLAS' : 'TODO BIEN');
})();
