// Copia automática de la planilla: una por semana, quedan las últimas cuatro y no se tocan las hechas a mano.
// Antes: python3 test/mkharness.py
const { chromium } = require('playwright');
let fallas = 0;
const ok = (n, c, x) => { if (!c) fallas++; console.log((c ? 'OK   ' : 'FALLA') + ' ' + n + (c ? '' : '  → ' + x)); };
(async () => {
  const b = await chromium.launch(), page = await b.newPage();
  page.on('pageerror', e => { fallas++; console.log('PAGEERR', e.message); });
  await page.goto('file://' + __dirname + '/harness.html'); await page.waitForTimeout(500);
  const ev = f => page.evaluate(f);
  const vivas = () => ev(() => __drive.filter(f => !f.trashed).length);
  const pasarUnaSemana = () => ev(() => { const p = PropertiesService.getScriptProperties(); p.setProperty('copias_ultima', String(Date.now() - 7 * 864e5)); });
  await ev(() => revisarConvocatorias());
  ok('la tarea diaria deja la primera copia', await vivas() === 1 && await ev(() => /copia automática/.test(__drive[0].nombre)));
  await ev(() => revisarConvocatorias());
  ok('al día siguiente no hace otra', await vivas() === 1);
  await ev(() => DriveApp.getFileById('planilla').makeCopy('copia a mano', { getId: () => __drive[0].carpeta }));
  for (let i = 0; i < 6; i++) { await pasarUnaSemana(); await ev(() => revisarConvocatorias()); }
  ok('quedan las cuatro últimas automáticas', await ev(() => __drive.filter(f => !f.trashed && f.nombre !== 'copia a mano').length) === 4);
  ok('la hecha a mano no se toca', await ev(() => __drive.some(f => f.nombre === 'copia a mano' && !f.trashed)));
  ok('todas en la misma carpeta', await ev(() => new Set(__drive.map(f => f.carpeta)).size) === 1);
  await ev(() => { window.__antes = DriveApp.getFileById; DriveApp.getFileById = () => { throw new Error('sin permiso'); }; });
  await pasarUnaSemana();
  ok('si Drive falla, la tarea diaria sigue', await ev(() => { try { revisarConvocatorias(); return true; } catch (e) { return false; } }));
  await b.close(); console.log(fallas ? fallas + ' FALLAS' : 'TODO BIEN');
})();
