// Prueba de las recompensas proyectadas (vista «Económica»), los códigos con la tríada y los recuadros «i» largos.
const { chromium } = require('playwright');
let fallas = 0;
const ok = (n, c, x) => { if (!c) fallas++; console.log((c ? 'OK   ' : 'FALLA') + ' ' + n + (c ? '' : '  → ' + x)); };
(async () => {
  const b = await chromium.launch(), page = await b.newPage({ viewport: { width: 390, height: 800 } });
  page.on('pageerror', e => { fallas++; console.log('PAGEERR', e.message); });
  const foto = n => process.env.FOTOS ? page.screenshot({ path: process.env.FOTOS + '/' + n + '.png', fullPage: true }) : null;
  await page.goto('file://' + __dirname + '/harness.html'); await page.waitForTimeout(500);
  const ev = (f, a) => page.evaluate(f, a), txt = s => page.locator(s).innerText().then(t => t.replace(/\u00a0/g, ' '));
  // llena el árbol t1 hasta la altura pedida
  const crecer = alt => ev(alt => {
    const hay = {}; readAll_().filter(p => p.arbol === 't1').forEach(p => hay[p.pos] = 1);
    let pos = ['1', '2', '3'];
    for (let a = 1; a <= alt; a++) { pos.forEach(p => { const q = p.replace(/(\.1)+$/, ''); if (!hay[q]) { hay[q] = 1; putRow_(sheet_(), HEAD, sheet_().getLastRow() + 1, pad_([q, q.split('.').length, 'Persona ' + q, q.replace(/\./g, '_') + '@x.com', '1', 'Aceptada', new Date(), new Date(), 'x', 't1']), FORMATS[0]); } }); pos = pos.flatMap(p => [p + '.1', p + '.2', p + '.3']); }
  }, alt);
  const cargar = () => ev(() => { ARBOL = 't1'; LAST_STATE = ''; MV.z = 0; return load(); }).then(() => page.waitForTimeout(300));
  await ev(() => { pedirCodigo('v@x.com'); const m = __mails[__mails.length - 1]; TOKEN = entrarConEnlace(m.body.match(/acc=([a-f0-9]{40})/)[1]).token; lsSet('wm_red_token', TOKEN); anotarTema(TOKEN, 't1', 'Confianza', 'Todo el planeta'); });
  // altura 2 sin completar: se proyecta como si estuviera completa
  await cargar();
  ok('abre en Social, sin montos ni cuenta', await ev(() => !ECO && !$('#cuenta') && !/1\.500/.test($('#mfg').textContent)));
  const an = await ev(() => Array.from(document.querySelectorAll('.vistas .tabs button')).map(x => x.textContent + Math.round(x.getBoundingClientRect().width) + 'x' + Math.round(x.getBoundingClientRect().height)));
  ok('cuatro botones del mismo tamaño', an.length === 4 && new Set(an.map(x => x.replace(/^\D+/, ''))).size === 1, an.join());
  await page.click('[data-eco="1"]');
  let c = await txt('#cuenta');
  ok('cuenta de altura 2', /al lograr el acuerdo de la altura 2/.test(c) && /con RCE de USD 1\.000 cada una/.test(c) && /Tronco: 3 personas × 1,5 = 4,5 RCE/.test(c) && /Ramas de la altura 2: 6 personas × 1 = 6 RCE/.test(c) && /Total: 10,5 RCE × 1\.000 = USD 10\.500/.test(c) && /Hoy este árbol es social\./.test(c), c);
  await crecer(2); await cargar();
  ok('sigue en Económica al actualizarse', await ev(() => ECO));
  const mapa = await ev(() => Array.from(document.querySelectorAll('#mfg text.tl')).map(t => t.textContent));
  ok('celular, altura 2: nueve nombres y nueve montos', mapa.filter(x => x === '1.500').length === 3 && mapa.filter(x => x === '1.000').length === 6, mapa.join('|'));
  await ev(() => { MSEL = { type: 'p', pid: '1' }; mdraw(); mcard(); });
  let f = await txt('#ficha');
  ok('persona del tronco', /A1 T1 P1\s+A2 T1 P1\.1[\s\S]*Recompensa proyectada: USD 1\.500\s+Pago por colaboración: 1 \+ 0,5 = 1,5 RCE × USD 1\.000/.test(f), f);
  await foto('economica');
  await ev(() => { MSEL = { type: 'p', pid: '2.3' }; mdraw(); mcard(); }); f = await txt('#ficha');
  ok('persona de las ramas', /A2 T2 P2\.3/.test(f) && /Pago por colaboración: 1 RCE × USD 1\.000/.test(f), f);
  ok('altura 2: no hace falta el aviso', !(await page.locator('#mver').isVisible()));
  await page.click('[data-i="eco-c"]'); ok('la cuenta tiene su «i», con la misma explicación', await ev(() => !$('[data-info="eco-c"]').hidden && $('[data-info="eco-c"]').textContent === $('[data-info="eco"]').textContent && $('[data-info="eco"]').hidden)); await foto('cuenta-i'); await page.click('[data-i="eco-c"]');
  // recuadro largo
  await page.click('[data-i="eco"]');
  const i = await ev(() => { const x = document.querySelector('[data-info="eco"]'), r = x.getBoundingClientRect(), v = document.querySelector('.vistas .fila').getBoundingClientRect(); return { h: r.height, sigue: x.classList.contains('sigue'), debajo: r.top >= v.bottom, antes: r.bottom <= document.querySelector('#map').getBoundingClientRect().top }; });
  ok('«i»: debajo de los botones, hasta un tercio de la pantalla y con señal de que sigue', i.h <= 265 && i.sigue && i.debajo && i.antes, JSON.stringify(i));
  await page.locator('.vistas').scrollIntoViewIfNeeded(); await foto('i-abierta');
  await ev(() => { const x = document.querySelector('[data-info="eco"]'); x.scrollTop = 9999; }); await page.waitForTimeout(100);
  ok('al llegar al final, la señal se va', await ev(() => !document.querySelector('[data-info="eco"]').classList.contains('sigue')));
  await page.click('[data-eco=""]');
  ok('en Social la «i» queda abierta en el mismo lugar', await page.locator('[data-info="eco"]').isVisible() && !(await page.locator('#cuenta').count()));
  await page.click('[data-i="eco"]'); ok('se cierra con un toque', !(await page.locator('[data-info="eco"]').isVisible()));
  await page.click('[data-i="f-2.3"]'); ok('los recuadros cortos se abren enteros', await ev(() => { const x = document.querySelector('[data-info="f-2.3"]'); return x.scrollHeight <= x.clientHeight && !x.classList.contains('sigue'); }));
  // lista: cada monto una sola vez
  await page.click('[data-eco="1"]'); await page.click('[data-tab="lista"]');
  const l = await ev(() => Array.from(document.querySelectorAll('.monto')).map(x => +x.textContent.replace('.', '')));
  ok('lista: nueve montos que suman el total', l.length === 9 && l.reduce((a, x) => a + x, 0) === 10500, l.join()); await foto('lista');
  ok('lista: la cuenta va debajo', await page.locator('#cuenta').count() === 1);
  await page.click('[data-tab="mapa"]');
  // acuerdo logrado
  await ev(() => appendEsc_({ arbol: 't1', tipo: 'Acuerdo', clave: '', v: 1, nombre: 'V', correo: 'v@x.com', texto: 'Hola', estado: 'Hecho', alc: 2 })); await cargar();
  ok('con el acuerdo logrado', /Recompensas proyectadas con el acuerdo de la altura 2/.test(await txt('#cuenta')), await txt('#cuenta'));
  // el valor de la planilla
  ok('Ajustes existe con 1000', await ev(() => { ensureSetup_(); return ajustesSheet_().getRange(2, 2).getValue() === 1000; }));
  for (const [v, r] of [[2000, 2000], ['USD 1.200', 1200], ['', 1000], ['hola', 1000], [0, 1000]]) ok('valor «' + v + '» → ' + r, await ev(([v]) => { ajustesSheet_().getRange(2, 2).setValue(v); return rce_(); }, [v]) === r);
  await ev(() => ajustesSheet_().getRange(2, 2).setValue(2000)); await cargar();
  ok('el valor cambia la cuenta', /10,5 RCE × 2\.000 = USD 21\.000/.test(await txt('#cuenta')));
  await ev(() => ajustesSheet_().getRange(2, 2).setValue(1000));
  // dónde se abren los recuadros: debajo del título; en la ficha, debajo de los datos
  const sitio = await ev(() => { MSEL = null; mcard(); return Array.from(document.querySelectorAll('#mcard .info')).map(x => x.getAttribute('data-info') + ':' + (x.getAttribute('data-info') === 'ayc' || x.previousElementSibling.classList.contains('tit'))); });
  ok('los recuadros van debajo del título', sitio.length > 2 && sitio.every(x => /:true$/.test(x)), sitio.join());
  ok('en la ficha, debajo de los códigos', await ev(() => { MSEL = { type: 'p', pid: '1' }; mcard(); const x = document.querySelector('[data-info="f-1"]'); return !x.previousElementSibling.classList.contains('tit'); }));
  // totales por altura
  const tot = await ev(() => [1, 2, 3, 4, 5].map(t => { M.top = t; S.rce = 1000; const d = document.createElement('div'); d.innerHTML = cuentaHtml(); return d.textContent.match(/USD\s([\d.]+)Hoy/)[1] + (t === 1 ? /Semilla: 3 personas × 1 = 3 RCE/.test(d.textContent) : ''); }));
  ok('totales de las alturas 1 a 5', tot.join() === '3.000true,10.500,33.000,100.500,303.000', tot.join());
  // altura 3: lo que no entra se ve al acercarse
  await crecer(3); await cargar(); await foto('altura3'); ok('altura 3: avisa cómo ver nombres y montos', /Con «\+» se ven los nombres y los montos/.test(await txt('#mver')) && await page.locator('#mver').isVisible()); await page.waitForTimeout(500);
  ok('altura 3 en celular: al acercarse se ven nombre y monto', await ev(async () => { $('#zin').click(); await new Promise(r => setTimeout(r, 300)); return /2\.000/.test($('#mfg').textContent) && /1\.000/.test($('#mfg').textContent); })); await foto('altura3-cerca');
  await ev(() => switchTree('t1')); await page.waitForTimeout(300);
  ok('al abrir un árbol vuelve a Social', await ev(() => !ECO));
  console.log(fallas ? fallas + ' FALLAS' : 'TODO BIEN'); await b.close();
})();
