// Atrás y adelante (versión de afuera, docs/prueba), y la ficha, la leyenda y el acuerdo en el centro del árbol.
// Antes: python3 test/mkharness.py && python3 web/construir.py
const { chromium } = require('playwright');
const fs = require('fs');
const BASE = 'https://whatmatters.pro/prueba/';
let fallas = 0;
const ok = (nombre, cond, extra) => { if (!cond) fallas++; console.log((cond ? 'OK   ' : 'FALLA') + ' ' + nombre + (cond ? '' : '  → ' + extra)); };
(async () => {
  const b = await chromium.launch();
  const servidor = await b.newPage();
  servidor.on('pageerror', e => { fallas++; console.log('PAGEERR servidor', e.message); });
  await servidor.goto('file://' + __dirname + '/harness.html'); await servidor.waitForTimeout(500);
  const token = await servidor.evaluate(() => {
    window.ContentService = { MimeType: { JSON: 'json' }, createTextOutput: t => ({ setMimeType: () => t }) };
    return issueToken_('v@x.com');
  });
  const ctx = await b.newContext({ viewport: { width: 1100, height: 700 } });
  await ctx.route('https://script.google.com/**', async (r) => {
    await new Promise(s => setTimeout(s, 60));
    const body = await servidor.evaluate(c => { __clearWait && __clearWait(); return doPost({ postData: { contents: c } }); }, r.request().postData());
    r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body });
  });
  await ctx.route(BASE + '**', r => r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: fs.readFileSync(__dirname + '/../docs/prueba/index.html', 'utf8') }));
  await ctx.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  const p = await ctx.newPage(); p.on('pageerror', e => { fallas++; console.log('PAGEERR', e.message); });
  const esperar = () => p.waitForTimeout(450);
  const lugar = () => p.evaluate(() => { const l = lugarAhora(); return JSON.stringify(l) + ' i' + history.state.i; });
  const L = () => p.evaluate(() => lugarAhora());
  const atras = async () => { await p.evaluate(() => history.back()); await esperar(); };
  const adelante = async () => { await p.evaluate(() => history.forward()); await esperar(); };

  // Quien no entró
  await p.goto(BASE); await esperar();
  await p.click('[data-ir="juego"]'); await esperar();
  await p.click('[data-ir="red"]').catch(() => {}); await esperar();
  await atras(); ok('visita: atrás vuelve', ['inicio', 'juego'].includes((await L()).v), await lugar());
  await p.evaluate(() => irA('entrar')); await esperar(); await atras();
  ok('visita: de entrar, atrás vuelve', (await L()).v !== 'entrar', await lugar());

  // Con sesión
  await p.evaluate(t => localStorage.setItem('wm_red_token', t), token);
  await p.goto('about:blank'); await p.goto(BASE); await esperar();
  const i0 = await p.evaluate(() => history.state.i), a0 = (await L()).a;
  ok('al abrir no se suma ningún paso', i0 === 0, i0);
  await p.click('[data-nav="acciones"]'); await esperar();
  await p.click('[data-nav="novedades"]'); await esperar();
  await atras(); ok('atrás: Novedades → Acciones', (await L()).n === 'acciones', await lugar());
  await atras(); ok('atrás: Acciones → Tus árboles', (await L()).n === 'arboles', await lugar());
  await adelante(); await adelante(); ok('adelante dos veces: Novedades', (await L()).n === 'novedades', await lugar());
  await atras(); await atras();

  await p.click('[data-tab="lista"]'); await esperar(); await atras();
  ok('atrás: Lista → Árbol', (await L()).t === 'mapa' && await p.locator('#msvg').count() === 1, await lugar());
  await p.click('[data-perfil]'); await esperar(); ok('abre Mi perfil', !!(await L()).p, await lugar());
  await atras(); ok('atrás cierra Mi perfil', !(await L()).p && !await p.locator('#perfilForm').count(), await lugar());
  await p.click('[data-perfil]'); await esperar(); await p.click('#perfilCerrar'); await esperar();
  ok('cerrar Mi perfil no deja un paso de más', (await p.evaluate(() => history.state.i)) === 0, await lugar());

  // Tocar a varias personas: un solo paso
  const tocar = async q => { const c = await p.evaluate(q => { const l = q.t === 'p' ? MHITS.leaves.find(x => x.pid === q.k) : MHITS.unions.find(x => x.b === q.k); return [0, 1].map(i => l.pts.reduce((s, z) => s + z[i], 0) / 3); }, q); await p.evaluate(c => mtap(c[0], c[1]), c); await esperar(); };
  const pids = await p.evaluate(() => MHITS.leaves.map(x => x.pid).filter((x, i, a) => a.indexOf(x) === i && M.people[x]));
  await tocar({ t: 'p', k: pids[0] }); await tocar({ t: 'p', k: pids[1] }); await tocar({ t: 'p', k: pids[0] });
  ok('tocar tres veces suma un paso', (await p.evaluate(() => history.state.i)) === 1, await lugar());
  await atras(); ok('atrás: nadie elegido', !(await L()).s, await lugar());
  await adelante(); ok('adelante: vuelve lo elegido', (await L()).s && (await L()).s.pid === pids[0], await lugar());
  await tocar({ t: 'p', k: pids[0] }); ok('volver a tocar lo suelta y no suma pasos', !(await L()).s && (await p.evaluate(() => history.state.i)) === 0, await lugar());

  // Otro árbol
  const otro = await p.evaluate(a => { const t = S.arboles.filter(t => t.id !== a)[0]; return t && t.id; }, a0) || await (async () => {
    await servidor.evaluate(t => plantarArbol(t, 'n9@x.com', 'o9@x.com'), token); await p.evaluate(() => { LAST_STATE = ''; return load(); }); await esperar();
    return p.evaluate(a => S.arboles.filter(t => t.id !== a)[0].id, a0); })();
  await tocar({ t: 'p', k: pids[1] });
  await p.evaluate(id => switchTree(id), otro); await esperar();
  ok('abre el otro árbol', (await L()).a === otro, await lugar());
  await atras(); ok('atrás: el árbol anterior con la persona elegida', (await L()).a === a0 && (await L()).s && (await L()).s.pid === pids[1], await lugar());
  // Perfil de otra persona
  await p.click('#ficha [data-vp]'); await esperar(); ok('abre el perfil', !!(await L()).q && await p.locator('#vpVolver').count() === 1, await lugar());
  await p.waitForTimeout(500);
  await atras(); ok('atrás: del perfil al árbol', !(await L()).q && await p.locator('#msvg').count() === 1 && (await L()).s.pid === pids[1], await lugar());
  await adelante(); ok('adelante: el perfil', (await L()).q === pids[1] && await p.locator('#vpVolver').count() === 1, await lugar());
  await p.evaluate(id => switchTree(id), otro); await esperar(); await atras(); await p.waitForTimeout(500);
  ok('de otro árbol, atrás vuelve al perfil', (await L()).a === a0 && (await L()).q === pids[1] && await p.locator('#vpVolver').count() === 1, await lugar());
  await p.click('#vpVolver'); await esperar(); ok('Volver al árbol', !(await L()).q && await p.locator('#msvg').count() === 1, await lugar());
  await p.evaluate(id => switchTree(id), otro); await esperar(); await atras(); // deja adelante el otro árbol, como sigue la prueba
  await adelante(); ok('adelante: el otro árbol', (await L()).a === otro, await lugar());
  await p.evaluate(() => { history.back(); setTimeout(() => history.back(), 20); }); await p.waitForTimeout(900);
  ok('dos veces atrás, seguidas', (await L()).a === a0 && !(await L()).s, await lugar());
  await p.evaluate(a => irLugar(a, 't:'), otro); await esperar(); await atras();
  ok('ir desde una acción a otro árbol es un solo paso', (await L()).a === a0, await lugar());

  // Escribir se cierra con «atrás», sin salir de la app y sin perder lo escrito
  {
    const antes = await p.evaluate(() => history.state.i);
    await p.evaluate(() => { escAbrir('aporte', '', null, ''); }); await esperar();
    await p.fill('#escTxt', 'borrador que no se pierde'); await atras();
    ok('atrás cierra lo que se estaba escribiendo', await p.locator('#escForm').count() === 0 && (await p.evaluate(() => history.state.i)) === antes, await lugar());
    await p.evaluate(() => { escAbrir('aporte', '', null, ''); }); await esperar();
    ok('lo escrito queda como borrador', await p.inputValue('#escTxt') === 'borrador que no se pierde');
    await p.click('#escNo'); await esperar();
    ok('«Cancelar» no deja un paso de más', (await p.evaluate(() => history.state.i)) === antes, await lugar());
    await p.evaluate(() => { CAMBQ = ''; mcard(); }); await esperar(); await atras();
    ok('atrás cierra la elección de quién escribe', await p.evaluate(() => CAMBQ === null) && (await p.evaluate(() => history.state.i)) === antes, await lugar());
  }

  // Pantalla: orden, textos
  const orden = await p.evaluate(() => { const y = q => document.querySelector(q).compareDocumentPosition.bind(document.querySelector(q)); return !!(y('#map')(document.querySelector('.mlegend')) & 4) && !!(y('.mlegend')(document.querySelector('#ficha')) & 4) && !!(y('#ficha')(document.querySelector('#ayc')) & 4); });
  ok('orden: árbol, leyenda, datos, Aportes y Acuerdos', orden, '');
  ok('ficha del árbol', /Altura: A\d+( y A\d+)?( Completa| En proceso)[\s\S]*Personas: \d+ de \d+/.test(await p.evaluate(() => document.querySelector('.ficha').innerText)), await p.evaluate(() => document.querySelector('.ficha').innerText));
  const fichas = await p.evaluate(() => { const g = S.arbol, r = []; [[2, 2, 9], [1, 1, 3], [1, 2, 4], [0, 1, 2], [1, 3, 14]].forEach(x => { S.arbol = Object.assign({}, g, { completo: x[0], enProceso: x[1], personas: x[2] }); const d = document.createElement('div'); d.innerHTML = subtituloHtml(); r.push(d.textContent); }); S.arbol = g; return r; });
  console.log(fichas.join('\n'));
  ok('ficha: los cinco casos', /A2 Completa.*9 de 9/.test(fichas[0]) && /A1 Completa.*3 de 3/.test(fichas[1]) && /Altura: A2 En proceso.*4 de 9/.test(fichas[2]) && /A1 En proceso.*2 de 3/.test(fichas[3]) && /A2 y A3 En proceso.*14 de 27/.test(fichas[4]) && [12, 3, 12, 3, 39].every((n, i) => new RegExp('Posiciones: \\d+ de ' + n + '(\\D|$)').test(fichas[i])), '');
  await tocar({ t: 'u', k: '' });
  const ac = await p.evaluate(() => document.querySelector('#mcard').innerText);
  console.log('--- centro:\n' + ac); ok('centro: el acuerdo, sin aportes', !(await p.evaluate(() => S.arbol.acordado)) || (/El acuerdo del árbol/.test(ac) && !/Aporte de/.test(ac)), ac);
  await p.evaluate(() => { MSEL = null; mdraw(); mcard(); }); await esperar();

  // Salir: atrás no muestra pantallas de adentro
  await p.click('[data-nav="acciones"]'); await esperar(); await p.click('[data-nav="arboles"]'); await esperar();
  await p.click('#logout'); await p.waitForTimeout(600); await atras(); await esperar();
  const t = await p.evaluate(() => document.querySelector('#app').innerText);
  ok('después de salir, atrás no muestra lo de adentro', !(await L()).u && !/Mi perfil|Novedades/.test(t), t.slice(0, 200));
  await b.close();
  console.log(fallas ? fallas + ' fallas' : 'Sin fallas');
})();
