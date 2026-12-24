// El tema lo anota la posición 1 cuando están las tres, lo puede corregir siempre y las otras dos reciben un correo.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' }), page = await b.newPage(), errs = []; let mal = 0;
  const ok = (n, c, x) => { console.log(c ? 'OK   ' : 'FALLA', n, c ? '' : x); if (!c) mal++; };
  page.on('pageerror', e => errs.push(String(e)));
  await page.goto('file://' + __dirname + '/harness.html'); await page.waitForTimeout(800);
  const ev = (f, a) => page.evaluate(f, a), w = ms => page.waitForTimeout(ms);
  await ev(() => { window.T = {}; window.login = m => { __clearWait(); pedirCodigo(m); return T[m] = entrarConEnlace(__mails[__mails.length - 1].body.match(/acc=([a-f0-9]{40})/)[1]).token; };
    window.t = f => { try { f(); return ''; } catch (e) { return e.message; } }; ['v@x.com', 'w@x.com', 'm@x.com'].forEach(login);
    window.ver = (m, id) => { TOKEN = T[m]; lsSet('wm_red_token', TOKEN); ARBOL = id || 't1'; LAST_STATE = ''; PROP = false; return load(); }; });
  ok('la posición 2 no lo anota', /posición 1/.test(await ev(() => t(() => anotarTema(T['w@x.com'], 't1', 'A', 'B')))));
  await ev(() => ver('w@x.com')); await w(300);
  const c2 = await ev(() => document.querySelector('.card.tema').innerText + '|' + !!$('#temaForm')); ok('la 2 ve quién lo anota, sin campos', /los anota P1: Virginia/.test(c2) && /false$/.test(c2), c2);
  await ev(() => plantarArbol(T['v@x.com'], 'p2@x.com', 'p3@x.com')); const t2 = await ev(() => getState(T['v@x.com'], '', '').arboles.filter(a => a.id !== 't1' && !a.ajeno)[0].id);
  ok('con la semilla incompleta no se anota', /entren las tres/.test(await ev(i => t(() => anotarTema(T['v@x.com'], i, 'A', 'B')), t2)));
  await ev(i => ver('v@x.com', i), t2); await w(300); ok('y la tarjeta lo dice', /cuando entren las tres/.test(await ev(() => document.querySelector('.card.tema').innerText)));
  await ev(() => ver('v@x.com')); await w(300);
  let n = await ev(() => __mails.length);
  await page.fill('#tTema', 'Barrios que confían'); await page.click('#tPlaneta'); await page.click('#temaForm button[type=submit]'); await w(500);
  let r = await ev(n => ({ t: S.arbol.titulo, a: S.arbol.acordado, m: __mails.slice(n), card: !!document.querySelector('.card.tema'), c: !!$('#temaCorregir') }), n);
  ok('queda como título y se va la tarjeta', r.t === 'Barrios que confían' && r.a && !r.card && r.c, JSON.stringify(r)); ok('va a novedades y no manda correos', r.m.length === 0 && /anotó el tema: «Barrios que confían»/.test((await ev(() => novedadesDe_('w@x.com', readAll_(), readTrees_(), 0).filter(x => /tema/.test(x.que)).map(x => x.que)))[0]), r.m.length);
  n = await ev(() => __mails.length); await page.click('#temaCorregir'); ok('corregir trae lo guardado', await page.inputValue('#tTema') === 'Barrios que confían' && await page.inputValue('#tLugar') === 'Todo el planeta');
  await page.click('#temaForm button[type=submit]'); await w(400); ok('sin cambios no manda correos', await ev(n => __mails.length === n, n));
  await page.click('#temaCorregir'); await page.fill('#tTema', 'Confianza'); await page.click('#temaForm button[type=submit]'); await w(500);
  r = await ev(n => ({ t: S.arbol.titulo, m: __mails.slice(n) }), n); ok('se corrige con gente en el alcance 2 y queda en novedades', r.t === 'Confianza' && r.m.length === 0 && /cambió el tema: ahora es «Confianza»/.test((await ev(() => novedadesDe_('w@x.com', readAll_(), readTrees_(), 0).filter(x => /tema/.test(x.que)).map(x => x.que)))[0]), JSON.stringify(r));
  await ev(() => ver('w@x.com')); await w(300); ok('la 2 no ve Corregir', await ev(() => !$('#temaCorregir')));
  console.log(mal || errs.length ? 'FALLA' : 'TODO BIEN', errs); await b.close(); process.exit(mal || errs.length ? 1 : 0);
})();
