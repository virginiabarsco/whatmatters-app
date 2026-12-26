// Prueba del perfil de otra persona y de los mensajes. Antes: python3 test/mkharness.py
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
    login('v', 'v@x.com'); login('w', 'w@x.com'); login('m', 'm@x.com');
    anotarTema(T.v, 't1', 'Confianza', 'Todo el planeta');
  });
  const t = f => ev('t(() => ' + f + ')');
  const txt = s => ev(q => (document.querySelector(q) || {}).innerText || '', s);
  const ver = async k => { await ev(k => { escCache_ = null; TOKEN = T[k]; localStorage.setItem('wm_tok', T[k]); MSEL = null; ESC = null; VP = ''; LAST_STATE = ''; return load(); }, k); await page.waitForTimeout(500); };
  const pos = await ev(() => getState(T.w, '', 't1').me.pos);
  // --- servidor
  const p = await t("perfilDe(T.v,'t1','" + pos + "')");
  ok('el perfil no lleva el correo', !/w@x/.test(p) && /"contactable":true/.test(p) && /"comun":true/.test(p), p);
  ok('el propio no se contacta', /"contactable":false/.test(await t("perfilDe(T.w,'t1','" + pos + "')")) && /propio/.test(await t("contactar(T.w,'t1','" + pos + "','hola')")));
  ok('sin entrar no se contacta', /"contactable":false/.test(await t("perfilDe('','t1','" + pos + "')")) && /ERR/.test(await t("contactar('','t1','" + pos + "','hola')")));
  // --- pantalla
  await ver('v'); await ev(p => goMap(p), pos); await page.waitForTimeout(500);
  ok('al tocar a otra persona: enlace al perfil', /Ver perfil/.test(await txt('#ficha')) && !/Lo que importa/.test(await txt('#ficha')), await txt('#ficha'));
  await page.click('#ficha [data-vp]'); await page.waitForTimeout(600);
  let v = await txt('.perfil'); ok('pantalla del perfil', /Árboles que compartimos/.test(v) && /Contactar/.test(v) && !/w@x/.test(v) && !(await page.$('#map')), v);
  await page.click('#msgAbrir'); ok('avisa que se ve el correo propio', /va a ver tu correo/.test(await txt('.perfil')));
  await page.fill('#msgTxt', 'Hola <b>ahí</b>\nsegundo renglón'); await page.type('#msgTxt', '.'); ok('cuenta caracteres', /\d+ de 1000 caracteres/.test(await txt('#msgCuenta')) && !/^0 /.test(await txt('#msgCuenta'))); await page.screenshot({ path: SHOT('perfil-otra'), fullPage: true });
  const n = await ev(() => __mails.length); await page.click('#msgForm button[type=submit]'); await page.waitForTimeout(500);
  const m = await ev(n => __mails.slice(n), n);
  ok('sale un correo, con respuesta a quien escribe y sin enlace para entrar', m.length === 2 && m[1].to === 'v@x.com' && !/w@x/.test(m[1].htmlBody + m[1].body) && !m[1].replyTo && m[0].to === 'w@x.com' && m[0].replyTo === 'v@x.com' && !/acc=/.test(m[0].htmlBody + m[0].body) && !/<b>ahí/.test(m[0].htmlBody) && /segundo/.test(m[0].body), JSON.stringify(m));
  ok('uno por día a la misma persona', /Hoy ya salió/.test(await t("contactar(T.v,'t1','" + pos + "','otra vez')")));
  await page.click('#vpVolver'); await page.waitForTimeout(600); ok('volver deja en el árbol con la persona elegida', !!(await page.$('#map')) && await ev(p => !!MSEL && MSEL.pid === p, pos));
  await ev(() => guardarCorreos(T.w, true, true, false));
  ok('quien no quiere mensajes no se contacta', /"contactable":false/.test(await t("perfilDe(T.m,'t1','" + pos + "')")) && /prefiere no recibir/.test(await t("contactar(T.m,'t1','" + pos + "','hola')")));
  await ev(() => guardarCorreos(T.w, true, true)); ok('una pantalla anterior no cambia esa elección', /"contactable":false/.test(await t("perfilDe(T.m,'t1','" + pos + "')")));
  // --- propia tríada
  await ver('v'); await ev(() => goMap('1.2')); await page.waitForTimeout(600);
  ok('en la propia tríada no dice de quién es', !/tríada de/.test(await txt('#ficha')), await txt('#ficha'));
  await ver('v'); console.log('tríada propia:', await ev(() => miTriadaTxt()), '| falta:', await ev(() => JSON.stringify(faltaGente(triadaDe(M.me)))));
  await ver('v'); await ev(p => goMap(p), pos); await page.waitForTimeout(600);
  ok('administración aparte', /Administración/.test(await txt('#ficha .adm')) && /Quitar del árbol/.test(await txt('#ficha .adm')), await txt('#ficha'));
  await page.screenshot({ path: SHOT('ficha-adm') });
  await ev(() => { PERFIL = true; render(); }); await page.waitForTimeout(300);
  ok('Mi perfil: personas contactadas', /Personas contactadas[\s\S]*Ana Torres/.test(await txt('.contactadas')), await txt('.card'));
  await page.screenshot({ path: SHOT('mi-perfil'), fullPage: true });
  await page.click('.contactadas [data-vp]'); await page.waitForTimeout(800);
  let w = await txt('.perfil'); ok('desde la lista abre el perfil', /Le escribiste el [\d\/-]{10}/.test(w) && /a Mi perfil/.test(await txt('#vpVolver')), w);
  ok('campos vacíos dichos', /Un posible punto de encuentro:\s*Todavía sin completar/.test(w), w);
  await page.screenshot({ path: SHOT('perfil-escrito'), fullPage: true });
  await page.click('#vpVolver'); await page.waitForTimeout(300); ok('vuelve a Mi perfil', !!(await page.$('#perfilForm')));
  await ev(() => { PERFIL = false; render(); });
  for (const an of [360, 390]) { await page.setViewportSize({ width: an, height: 800 }); await page.waitForTimeout(300);
    const r = await ev(() => { const a = document.querySelector('.top .brand').getBoundingClientRect(), b = document.querySelector('.topr').getBoundingClientRect(); return [a.top, a.bottom, a.right, b.top, b.bottom, b.left, document.querySelector('#miPerfil').textContent]; });
    ok('encabezado en un renglón a ' + an, r[3] < r[1] && r[2] <= r[5], JSON.stringify(r)); await page.screenshot({ path: SHOT('top-' + an), clip: { x: 0, y: 0, width: an, height: 90 } }); }
  console.log(fallas ? 'FALLAS ' + fallas : 'TODO BIEN');
  await b.close();
})();
