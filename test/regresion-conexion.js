// Prueba de doPost (la puerta para la web de afuera) con el simulador. Antes: python3 test/mkharness.py
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const page = await b.newPage();
  page.on('pageerror', e => console.log('PAGEERR', e.message));
  await page.goto('file://' + __dirname + '/harness.html'); await page.waitForTimeout(500);
  const r = await page.evaluate(() => {
    window.ContentService = { MimeType: { JSON: 'json' }, createTextOutput: t => ({ setMimeType: () => t }) };
    const post = c => JSON.parse(doPost({ postData: { contents: c } }));
    const j = (fn, args) => post(JSON.stringify({ fn, args }));
    const antes = __mails.length;
    const out = {
      lee: j('getState', ['', '', '']).data.arboles.length,
      falta: API_PUBLICA.filter(f => typeof globalThis[f] !== 'function'),
      cerradas: ['reiniciarRed', 'autorizar', 'ordenarPlanilla', 'revisarConvocatorias', 'sendMail_', 'issueToken_', 'eval', 'constructor', '__proto__'].filter(f => j(f, []).error !== 'Pedido no válido.'),
      mal: [post(''), post('x'), post('null'), j('getState', 'x'), post('a'.repeat(20001))].map(x => x.error),
      sesion: j('cambiarPerfil', ['', 'a', 'b', null]).error,
      vacio: j('cerrarSesion', ['']),
      correos: __mails.length - antes
    };
    return out;
  });
  console.log(JSON.stringify(r, null, 1));
  await b.close();
})();
