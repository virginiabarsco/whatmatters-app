// Prueba de la versión de afuera (docs/prueba) contra el simulador, a través de doPost.
// Antes: python3 test/mkharness.py && python3 web/construir.py
const { chromium } = require('playwright');
const fs = require('fs');
const BASE = 'https://virginiabarsco.github.io/whatmatters-app/prueba/';
const SHOT = (n) => __dirname + '/capturas/' + n + '.png';
let fallas = 0;
const ok = (nombre, cond, extra) => { if (!cond) fallas++; console.log((cond ? 'OK   ' : 'FALLA') + ' ' + nombre + (cond ? '' : '  → ' + extra)); };
(async () => {
  const b = await chromium.launch();
  const servidor = await b.newPage();
  servidor.on('pageerror', e => { fallas++; console.log('PAGEERR servidor', e.message); });
  await servidor.goto('file://' + __dirname + '/harness.html'); await servidor.waitForTimeout(500);
  await servidor.evaluate(() => { window.ContentService = { MimeType: { JSON: 'json' }, createTextOutput: t => ({ setMimeType: () => t }) }; });
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  let demora = 1500, caido = false;
  await ctx.route('https://script.google.com/**', async (r) => {
    await new Promise(s => setTimeout(s, demora));
    if (caido) return r.abort();
    const body = await servidor.evaluate(c => { __clearWait && __clearWait(); return doPost({ postData: { contents: c } }); }, r.request().postData());
    r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body });
  });
  await ctx.route(BASE + '**', r => r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: fs.readFileSync(__dirname + '/../docs/prueba/index.html', 'utf8') }));
  await ctx.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  const abrir = async (url) => { const p = await ctx.newPage(); p.on('pageerror', e => { fallas++; console.log('PAGEERR', e.message); }); await p.goto(url); return p; };
  const texto = p => p.evaluate(() => document.querySelector('#app').innerText);
  const correo = () => servidor.evaluate(() => __mails[__mails.length - 1]);

  let p = await abrir(BASE); await p.waitForTimeout(300);
  ok('la portada aparece antes de que lleguen los datos', /Ver cómo funciona/.test(await texto(p)), await texto(p));
  await p.screenshot({ path: SHOT('web-portada') });
  await p.click('[data-ir="juego"]'); await p.waitForTimeout(50);
  ok('un botón tocado antes de los datos muestra la carga', /Cargando…/.test(await texto(p)), await texto(p));
  await p.screenshot({ path: SHOT('web-carga') });
  await p.waitForTimeout(2500);
  ok('y al llegar los datos abre esa pantalla', /proceso de redacción/.test(await texto(p)), await texto(p));
  demora = 50;
  await p.goto(BASE); await p.waitForTimeout(600);
  await p.click('[data-ir="entrar"]'); await p.fill('#mailIn', 'v@x.com'); await p.click('#mailForm button[type="submit"]'); await p.waitForTimeout(800);
  let m = await correo();
  ok('el correo para entrar lleva a la página nueva', m.body.includes(BASE + '?acc='), m.body);
  const enlace = m.body.match(/https:\S*\?acc=[a-f0-9]{40}\S*/)[0];
  let q = await abrir(enlace); await q.waitForTimeout(800);
  ok('el enlace del correo abre la app nueva', /posición 1|Tu nombre|Mi perfil/i.test(await texto(q)), await texto(q));
  await q.screenshot({ path: SHOT('web-enlace') });
  ok('la clave de acceso no queda en la dirección', !/acc=/.test(q.url()), q.url());

  // Convocatoria: la clave se borra de la barra y al recargar sigue ahí.
  await servidor.evaluate(() => { var t = issueToken_('v@x.com'); plantarArbol(t, 'n@x.com', 'o@x.com'); });
  m = await correo();
  const conv = m.body.match(/https:\S*\?inv=[a-f0-9]{40}/) ? m.body.match(/https:\S*\?inv=[a-f0-9]{40}/)[0].replace(/^.*\?/, BASE + '?') : '';
  let n = await abrir(conv); await n.evaluate(() => localStorage.clear()); await n.goto(conv); await n.waitForTimeout(800);
  ok('se ve la convocatoria y la dirección queda limpia', /te convocó/.test(await texto(n)) && !/inv=/.test(n.url()), n.url() + ' ' + await texto(n));
  await n.reload(); await n.waitForTimeout(800);
  ok('al recargar sigue la convocatoria', /te convocó/.test(await texto(n)), await texto(n));

  // Fuera de la lista no cambia la dirección; sin "web" (recordatorios, app de Google) sigue la de Google.
  const dirs = await servidor.evaluate(() => ['prueba', '', 'otra', '__proto__', 'constructor'].map(w => { doPost({ postData: { contents: JSON.stringify({ fn: 'getState', args: ['', '', ''], web: w }) } }); return appUrl_(); }));
  ok('solo "prueba" cambia los enlaces', dirs[0] === BASE && dirs.slice(1).every(u => u.startsWith('https://script.google.com/')), dirs.join(' '));

  caido = true; await ctx.clearCookies();
  let c = await abrir(BASE + '?inv=' + 'a'.repeat(40)); await c.waitForTimeout(800);
  ok('sin conexión se ve el aviso', /No se pudo conectar/.test(await texto(c)), await texto(c));
  await b.close();
  console.log(fallas ? fallas + ' fallas' : 'Sin fallas');
})();
