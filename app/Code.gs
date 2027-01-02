// WhatMatters: árboles que crecen de a tres.
// Cada árbol nace de una semilla (posiciones 1, 2 y 3) y crece por convocatoria. Una persona puede estar en hasta tres árboles.
// Los datos viven en las pestañas "Personas" (una fila por persona y árbol) y "Árboles" de esta planilla.

var SHEET = 'Personas';
var SHEET_ARB = 'Árboles';
var MAX_ALCANCE = 10;
var MAX_ARBOLES = 3;
var COLS = 16; // Orden lógico del código: Posición, Alcance de entrada, Nombre, Correo, Convocada por, Estado, Fecha de convocatoria, Fecha de entrada, Lo que importa, Árbol, Ciudad, Un lugar que te guste, Punto del mapa, Recordatorio de vencimiento, Apodo, Nombre del lugar
var HEAD = ['Posición', 'Alcance de entrada', 'Nombre', 'Correo', 'Convocada por (posición)', 'Estado', 'Fecha de convocatoria', 'Fecha de entrada', 'Lo que importa', 'Árbol', 'Ciudad', 'Un lugar que te guste', 'Punto del mapa', 'Recordatorio de vencimiento', 'Apodo', 'Nombre del lugar'];
// Orden de las columnas al crear la hoja Personas (Árbol va antes de Posición). La app las busca por el nombre de la cabecera, así que el orden se puede cambiar a mano.
var HEAD_FIS = ['Árbol', 'Posición', 'Alcance de entrada', 'Nombre', 'Correo', 'Convocada por (posición)', 'Estado', 'Fecha de convocatoria', 'Fecha de entrada', 'Lo que importa', 'Ciudad', 'Un lugar que te guste', 'Punto del mapa', 'Recordatorio de vencimiento', 'Apodo', 'Nombre del lugar'];
// Nombres anteriores de algunas columnas: la app los sigue reconociendo.
var COL_ALT = { 'Alcance de entrada': ['Altura de entrada'], 'Un lugar que te guste': ['Un posible punto de encuentro'], 'Convocada por (posición)': ['Convocó (posición)'], 'Posición elegida': ['Lugar'], 'Decide (posición)': ['Asignado a (posición)'], 'Por convocar por salida': ['Posiciones por convocar por salida'] };
var FORMATS = [['@', '0', '@', '@', '@', '@', 'dd/mm/yyyy', 'dd/mm/yyyy', '@', '@', '@', '@', '@', 'dd/mm/yyyy', '@', '@']];
var ACOLS = 12;
var AHEAD = ['Árbol', 'Tema', 'Lugar', 'Estado', 'Plantó (correo)', 'Fecha', 'Propuesta: tema', 'Propuesta: lugar', 'Propuso (posición)', 'De acuerdo (posiciones)', 'Fecha del acuerdo', 'Por convocar por salida'];
var SHEET_CIU = 'Ciudades';
var CHEAD = ['Ciudad', 'Plaza o punto central', 'Latitud', 'Longitud', 'Origen'];
var CIUDADES_INICIALES = [['Montevideo, Uruguay', 'Plaza Independencia'], ['Punta del Este, Uruguay', 'Plaza Artigas']];
var LUGAR_PLANETA = 'Todo el planeta';
var DIAS_CONVOCATORIA = 7;   // una convocatoria vence a los 7 días
var DIAS_RECORDATORIO = 5;   // recordatorio al 5.º día
var DIAS_TRAS_AVISO = 2;     // ninguna vence sin aviso: pasan al menos 2 días desde el recordatorio
var SHEET_SUM = 'Quieren sumarse';
var QCOLS = 12;
var QHEAD = ['Id', 'Fecha', 'Árbol', 'Nombre', 'Correo', 'Lo que importa', 'Mensaje', 'Estado', 'Posición elegida', 'Decide (posición)', 'Clave', 'Fecha de cierre'];
var DIAS_PEDIDO = 30;
var SEMILLA = ['1', '2', '3'];

function doGet(e) {
  ensureSetup_();
  var p = (e && e.parameter) || {};
  var inv = String(p.inv || '').replace(/[^a-f0-9]/g, '').slice(0, 40);
  var acc = String(p.acc || '').replace(/[^a-f0-9]/g, '').slice(0, 40);
  var arb = String(p.arbol || '').replace(/[^a-z0-9]/g, '').slice(0, 12);
  var conf = String(p.conf || '').replace(/[^a-f0-9]/g, '').slice(0, 40);
  var t = HtmlService.createTemplateFromFile('Index');
  t.conf = conf.length === 40 ? conf : '';
  t.inv = inv.length === 40 ? inv : '';
  t.acc = acc.length === 40 ? acc : '';
  t.arb = arb;
  return t.evaluate()
    .setTitle('WhatMatters')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover');
}

// ---------- puerta para la web de afuera (whatmatters.pro) ----------
// Lista cerrada: solo estas funciones, las mismas que usa la app, se pueden pedir desde afuera de Google.
var API_PUBLICA = ['perfilDe', 'rechazarEnApp', 'rechazarInvitacion', 'rechazarAcceso', 'rechazarConCodigo', 'contactar', 'tomarOtroCamino', 'aceptarEnApp', 'aceptarInvitacion', 'anotarTema', 'asignarPedido', 'borrarAporte', 'borrarReserva', 'buscarLugar', 'cambiarNombre', 'cambiarPerfil', 'cancelarInvitacion', 'cerrarPedido', 'cerrarSesion', 'confirmarCamino', 'confirmarPedido', 'devolverPedido', 'elegirEscribe', 'entrarConEnlace', 'getState', 'guardarAcuerdo', 'guardarAporte', 'guardarCorreos', 'guardarPropuesta', 'guardarUbicacion', 'invitar', 'invitarPedido', 'irseDelArbol', 'liberarPosicion', 'mantenerAcuerdo', 'marcarVistas', 'modificarReserva', 'pedirCodigo', 'pedirSumarme', 'plantarArbol', 'quitarAporte', 'quitarPersona', 'reenviarInvitacion', 'responder', 'sigoEnElArbol', 'solicitarDesdeVencida', 'verEscrito', 'verificarCodigo', 'verConvocatoria'];
var API_MAX = 150000; // caracteres por pedido
// Direcciones de afuera a las que pueden llevar los enlaces de los correos (lista cerrada).
// Valen para lo que se envía al usar esa página; los recordatorios automáticos llevan a la principal.
var WEBS = { principal: 'https://whatmatters.pro/', prueba: 'https://whatmatters.pro/prueba/' };
var WEB_ = '';
// Recibe {"fn": "nombre", "args": [...], "web": "prueba"} como texto plano (así el navegador no hace la consulta previa, que Apps Script no contesta).
function doPost(e) {
  var res;
  try {
    var body = (e && e.postData && e.postData.contents) || '';
    if (!body || body.length > API_MAX) fail_('Pedido no válido.');
    var q = null;
    try { q = JSON.parse(body); } catch (x) {}
    if (!q || API_PUBLICA.indexOf(q.fn) < 0 || !Array.isArray(q.args)) fail_('Pedido no válido.');
    WEB_ = Object.prototype.hasOwnProperty.call(WEBS, q.web) ? WEBS[q.web] : '';
    var data = globalThis[q.fn].apply(null, q.args);
    res = { ok: true, data: data === undefined ? null : data };
  } catch (err) {
    res = { ok: false, error: String((err && err.message) || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(res)).setMimeType(ContentService.MimeType.JSON);
}

// ---------- utilidades ----------
function fail_(msg) { throw new Error(msg); }
function clean_(s, max) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim().slice(0, max || 120); }
function normMail_(s) { return clean_(s, 160).toLowerCase(); }
function isMail_(s) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s); }
function depth_(pos) { return String(pos).split('.').length; }
function parent_(pos) { var p = String(pos).split('.'); p.pop(); return p.join('.'); }
function fmtDate_(d) {
  if (Object.prototype.toString.call(d) === '[object Date]') return Utilities.formatDate(d, Session.getScriptTimeZone(), 'dd/MM/yyyy');
  return d ? String(d) : '';
}
var DESPUES_ = []; // correos que se generan mientras se guarda y salen al soltar la planilla
function withLock_(fn) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  escCache_ = novCache_ = null; // lo que se leyó antes de tener el turno puede haber cambiado
  DESPUES_ = [];
  var out;
  try { out = fn(); SpreadsheetApp.flush(); }
  catch (e) { DESPUES_ = []; throw e; }
  finally { lock.releaseLock(); }
  DESPUES_.splice(0).forEach(function (f) { try { f(); } catch (e) {} });
  return out;
}
function sheet_() { return SpreadsheetApp.getActive().getSheetByName(SHEET); }
function sheetArb_() { return SpreadsheetApp.getActive().getSheetByName(SHEET_ARB); }
function headerStyle_(r) { return r.setFontWeight('bold').setBackground('#1F4E3D').setFontColor('#FFFFFF'); }

// ---------- columnas por nombre ----------
// La app busca cada columna por el nombre de su cabecera (en la primera fila), así que se pueden mover o ocultar a mano sin romper nada.
// Puntos de encuentro: un renglón por lugar. El primero se guarda además en la fila de la persona (columnas "Nombre del lugar" y "Un lugar que te guste").
var SHEET_PUN = 'Puntos de encuentro';
var PHEAD = ['Correo', 'Nombre del lugar', 'Dirección', 'Latitud', 'Longitud'];
var COL_OPCIONALES = ['Propuesta: tema', 'Propuesta: lugar', 'Propuso (posición)', 'De acuerdo (posiciones)']; // ya no se usan: si no están, no se leen ni se escriben
var colCache_ = {};
function resetCols_() { colCache_ = {}; }
// El código de un árbol es «t1» dentro de la app. La planilla puede mostrarlo así o como «Árbol 1»: se escribe como esté en la pestaña Árboles.
function arbolDeCelda_(v) { var m = /^Árbol (\d+)$/.exec(String(v == null ? '' : v).trim()); return m ? 't' + m[1] : v; }
function arbolACelda_(v) {
  if (colCache_.arbolLargo === undefined) {
    var a = sheetArb_();
    colCache_.arbolLargo = !!(a && a.getLastRow() > 1 && /^Árbol \d+$/.test(String(a.getRange(2, physCol_(a, AHEAD, 1)).getValue()).trim()));
  }
  var m = /^t(\d+)$/.exec(String(v));
  return colCache_.arbolLargo && m ? 'Árbol ' + m[1] : v;
}
function colsOf_(sh, heads) {
  var key = sh.getName() + '|' + heads.length;
  if (colCache_[key]) return colCache_[key];
  var w = Math.max(sh.getLastColumn(), heads.length);
  var hdr = sh.getRange(1, 1, 1, w).getValues()[0].map(function (x) { return String(x == null ? '' : x).trim(); });
  var m = heads.map(function (nombre, i) {
    var cand = [nombre].concat(COL_ALT[nombre] || []);
    for (var k = 0; k < cand.length; k++) { var j = hdr.indexOf(cand[k]); if (j >= 0) return j + 1; }
    return COL_OPCIONALES.indexOf(nombre) >= 0 ? 0 : i + 1;
  });
  colCache_[key] = m;
  return m;
}
function physCol_(sh, heads, i) { return colsOf_(sh, heads)[i - 1]; }
// Las n filas de datos, con las columnas en el orden lógico de heads.
function readTable_(sh, heads, n) {
  var m = colsOf_(sh, heads), w = Math.max.apply(null, m);
  var ia = heads.indexOf('Árbol');
  return sh.getRange(2, 1, n, w).getValues().map(function (r) { return m.map(function (c, i) { return !c ? '' : i === ia ? arbolDeCelda_(r[c - 1]) : r[c - 1]; }); });
}
// Escribe una fila nueva completa (vals en el orden lógico de heads; fmts opcional).
function putRow_(sh, heads, row, vals, fmts) {
  var m = colsOf_(sh, heads), w = Math.max(Math.max.apply(null, m), sh.getLastColumn()), out = [], of = [];
  for (var c = 0; c < w; c++) { out.push(''); of.push('General'); }
  var ia = heads.indexOf('Árbol');
  m.forEach(function (c, i) { if (!c) return; out[c - 1] = vals[i] === undefined ? '' : i === ia ? arbolACelda_(vals[i]) : vals[i]; if (fmts) of[c - 1] = fmts[i]; });
  var r = sh.getRange(row, 1, 1, w);
  if (fmts) r.setNumberFormats([of]);
  r.setValues([out]);
}
// Escribe varias celdas seguidas del orden lógico (first = índice lógico de la primera).
function putCells_(sh, heads, row, first, vals) {
  vals.forEach(function (v, i) { var c = physCol_(sh, heads, first + i); if (c) sh.getRange(row, c).setValue(v); });
}

function ensureSetup_() {
  var props = PropertiesService.getScriptProperties();
  if (props.getProperty('setup_simple_v1') === 'ok' && props.getProperty('setup_tema_v1') === 'ok' && props.getProperty('setup_arboles_v1') === 'ok' && props.getProperty('setup_bloque2_v1') === 'ok' && props.getProperty('setup_columnas_v1') === 'ok' && props.getProperty('setup_apodo_v1') === 'ok') {
    // La pestaña Ajustes se crea aparte, sin repetir lo de abajo, que reescribe cabeceras.
    if (props.getProperty('setup_ajustes_v1') !== 'ok') { withLock_(ajustesSheet_); props.setProperty('setup_ajustes_v1', 'ok'); }
    return;
  }
  withLock_(function () {
    var ss = SpreadsheetApp.getActive();
    var s = sheet_();
    if (!s) {
      s = ss.insertSheet(SHEET, 0);
      headerStyle_(s.getRange(1, 1, 1, COLS).setValues([HEAD_FIS]));
      s.getRange('A:B').setNumberFormat('@');
      s.getRange('F:F').setNumberFormat('@');
      s.setFrozenRows(1);
      s.setColumnWidth(1, 70); s.setColumnWidth(2, 110); s.setColumnWidth(4, 180); s.setColumnWidth(5, 240); s.setColumnWidth(6, 120); s.setColumnWidth(10, 220);
    }
    // Las filas de antes de que hubiera varios árboles son del primer árbol.
    var n = s.getLastRow() - 1;
    if (n > 0) {
      var col = s.getRange(2, physCol_(s, HEAD, 10), n, 1);
      var vals = col.getValues();
      if (vals.some(function (r) { return !r[0]; })) col.setValues(vals.map(function (r) { return [r[0] || 't1']; }));
    }
    var a = sheetArb_();
    if (!a) {
      a = ss.insertSheet(SHEET_ARB, 1);
      headerStyle_(a.getRange(1, 1, 1, ACOLS).setValues([AHEAD]));
      a.getRange('A:A').setNumberFormat('@');
      a.getRange('I:J').setNumberFormat('@');
      a.setFrozenRows(1);
      a.setColumnWidth(2, 200); a.setColumnWidth(3, 260); a.setColumnWidth(5, 220); a.setColumnWidth(7, 200); a.setColumnWidth(8, 260);
    }
    if (n > 0 && a.getLastRow() < 2) {
      var p1 = readAll_().filter(function (p) { return p.arbol === 't1' && p.pos === '1'; })[0];
      appendTree_('t1', p1 ? p1.correo : '');
    }
    // Bloque 2: Árboles pierde las columnas de tipo (queda Lugar), Personas suma ciudad, lugar, punto y recordatorio, y aparece la pestaña Ciudades.
    a = sheetArb_();
    if (a && String(a.getRange(1, 3).getValue()) === 'Tipo') { a.deleteColumn(9); a.deleteColumn(3); }
    if (a) headerStyle_(a.getRange(1, 1, 1, ACOLS).setValues([AHEAD]));
    headerStyle_(s.getRange(1, 11, 1, 4).setValues([HEAD.slice(10, 14)]));
    s.getRange('K:M').setNumberFormat('@');
    ciudadesSheet_();
    migrarColumnas_();
    sumarColumnas_();
    ajustesSheet_();
  });
  props.setProperty('setup_simple_v1', 'ok');
  props.setProperty('setup_tema_v1', 'ok');
  props.setProperty('setup_arboles_v1', 'ok');
  props.setProperty('setup_bloque2_v1', 'ok');
  props.setProperty('setup_columnas_v1', 'ok');
  props.setProperty('setup_apodo_v1', 'ok');
  props.setProperty('setup_ajustes_v1', 'ok');
}
// Columnas que se sumaron después: si falta la cabecera, se agrega al final, sin tocar lo que ya hay.
function sumarColumnas_() {
  var s = sheet_();
  var hdr = s.getRange(1, 1, 1, Math.max(s.getLastColumn(), 1)).getValues()[0].map(function (x) { return String(x == null ? '' : x).trim(); });
  var faltan = ['Apodo', 'Nombre del lugar'].filter(function (h) { return hdr.indexOf(h) < 0; });
  if (faltan.length) headerStyle_(s.getRange(1, s.getLastColumn() + 1, 1, faltan.length).setValues([faltan]));
  resetCols_();
}
// Planilla nueva: en Personas la columna Árbol va antes de Posición; cabeceras con nombres más claros; en Quieren sumarse se ocultan Id y Clave (son internas).
// Es segura de repetir: si ya está hecho, no cambia nada.
function migrarColumnas_() {
  var ss = SpreadsheetApp.getActive(), s = sheet_();
  if (s) {
    var w = Math.max(s.getLastColumn(), COLS);
    var hdr = s.getRange(1, 1, 1, w).getValues()[0].map(function (x) { return String(x == null ? '' : x).trim(); });
    var j = hdr.indexOf('Árbol');
    if (j > 0) {
      var n = s.getLastRow();
      s.insertColumnBefore(1);
      s.getRange(1, 1, n, 1).setValues(s.getRange(1, j + 2, n, 1).getValues());
      s.deleteColumn(j + 2);
      s.getRange('A:B').setNumberFormat('@');
      s.setColumnWidth(1, 70);
      headerStyle_(s.getRange(1, 1, 1, 1));
    }
    resetCols_();
    s.getRange(1, physCol_(s, HEAD, 5)).setValue(HEAD[4]);
  }
  var a = sheetArb_();
  if (a) { resetCols_(); a.getRange(1, physCol_(a, AHEAD, 12)).setValue(AHEAD[11]); }
  var q = ss.getSheetByName(SHEET_SUM);
  if (q) {
    resetCols_();
    q.getRange(1, physCol_(q, QHEAD, 9)).setValue(QHEAD[8]);
    q.getRange(1, physCol_(q, QHEAD, 10)).setValue(QHEAD[9]);
    q.hideColumns(physCol_(q, QHEAD, 1)); q.hideColumns(physCol_(q, QHEAD, 11));
  }
  resetCols_();
}
// La pestaña Ajustes: valores que se cambian desde la planilla, sin programar. Por ahora, cuánto vale una RCE para proyectar las recompensas.
var SHEET_AJU = 'Ajustes', AJ_RCE = 'Valor de una RCE (USD)', RCE_USD = 1000;
function ajustesSheet_() {
  var ss = SpreadsheetApp.getActive(), a = ss.getSheetByName(SHEET_AJU);
  if (!a) {
    a = ss.insertSheet(SHEET_AJU);
    headerStyle_(a.getRange(1, 1, 1, 3).setValues([['Ajuste', 'Valor', 'Para qué sirve']]));
    a.getRange(2, 1, 1, 3).setValues([[AJ_RCE, RCE_USD, 'Con este valor se proyectan las recompensas de todos los árboles.']]);
    a.getRange(2, 2).setNumberFormat('#,##0');
    a.setFrozenRows(1); a.setColumnWidth(1, 220); a.setColumnWidth(3, 460);
  }
  return a;
}
// Si la celda está vacía o no tiene un número, vale 1000.
function rce_() {
  var a = SpreadsheetApp.getActive().getSheetByName(SHEET_AJU), n = a ? a.getLastRow() : 0, v = '';
  if (n > 1) a.getRange(2, 1, n - 1, 2).getValues().forEach(function (r) { if (clean_(r[0], 60) === AJ_RCE) v = r[1]; });
  if (typeof v === 'string') v = Number(v.replace(/USD|[.\s$]/g, '').replace(',', '.'));
  return v > 0 && isFinite(v) ? Number(v) : RCE_USD;
}
// La pestaña Ciudades: una fila por ciudad con la plaza (o punto central) que el mapa usa cuando alguien no elige un lugar.
// Las ciudades nuevas se agregan solas con el punto que da Google; la administradora puede cambiar el nombre de la plaza y borrar latitud y longitud para que se busquen de nuevo.
function ciudadesSheet_() {
  var ss = SpreadsheetApp.getActive(), c = ss.getSheetByName(SHEET_CIU);
  if (!c) {
    c = ss.insertSheet(SHEET_CIU);
    headerStyle_(c.getRange(1, 1, 1, CHEAD.length).setValues([CHEAD]));
    c.getRange('A:B').setNumberFormat('@');
    c.setFrozenRows(1); c.setColumnWidth(1, 220); c.setColumnWidth(2, 260);
    CIUDADES_INICIALES.forEach(function (r, i) { c.getRange(i + 2, 1, 1, CHEAD.length).setValues([[r[0], r[1], '', '', 'Plaza']]); });
  }
  return c;
}
// Hasta tres temas en una misma celda, separados por un punto medio.
function cleanLoQueImporta_(t) { return clean_(t, 300).split('·').map(function (x) { return clean_(x, 80); }).filter(Boolean).slice(0, 3).join(' · '); }
function needNombreLoQueImporta_(nombre, loQueImporta) {
  if (!nombre) fail_('Falta tu nombre.');
  if (!loQueImporta) fail_('Falta al menos una palabra en Lo que importa.');
}

// ---------- lectura ----------
function dateMs_(d) { return Object.prototype.toString.call(d) === '[object Date]' ? d.getTime() : 0; }
// Cuándo vence una convocatoria: a los 7 días de la fecha de convocatoria y, como mínimo, 2 días después del recordatorio (ninguna vence sin aviso).
function vencimientoMs_(p) {
  if (!p.fInvMs) return 0;
  var t = p.fInvMs + DIAS_CONVOCATORIA * 864e5;
  if (p.rec) t = Math.max(t, p.rec + DIAS_TRAS_AVISO * 864e5);
  return t;
}
function vencida_(p) { return p.estado === 'Convocada' && !!p.fInvMs && !!p.rec && Date.now() >= vencimientoMs_(p); }
// Las convocatorias que ya vencieron (y todavía no las borró la tarea diaria) no cuentan: la posición se ve Por convocar. Con conVencidas se incluyen.
function readAll_(conVencidas) {
  var s = sheet_();
  var n = s.getLastRow() - 1;
  if (n < 1) return [];
  var out = readTable_(s, HEAD, n).map(function (r, i) {
    var p = { row: i + 2, pos: String(r[0]), alcance: Number(r[1]) || depth_(r[0]), nombre: clean_(r[2], 60), correo: normMail_(r[3]),
      invito: String(r[4] || ''), estado: legado_(clean_(r[5])) || 'Convocada', fInv: fmtDate_(r[6]), fInvMs: dateMs_(r[6]), fEnt: fmtDate_(r[7]), loQueImporta: cleanLoQueImporta_(r[8]),
      arbol: String(r[9] || 't1'), ent: dateMs_(r[7]), ciudad: clean_(r[10], 80), lugar: clean_(r[11], 120), punto: String(r[12] || ''), rec: dateMs_(r[13]), apodo: clean_(sinMarca_(r[14]), 12), lugarNombre: clean_(sinMarca_(r[15]), 60) };
    p.vencida = vencida_(p);
    return p;
  }).filter(function (p) { return p.pos && p.pos !== 'undefined'; });
  return conVencidas ? out : out.filter(function (p) { return !p.vencida; });
}
// Durante la migración la hoja puede traer todavía 'Convocada': se lee como 'Convocada'.
// Valores viejos de la planilla: 'Invitada' se lee como 'Convocada' y 'Activa' como 'Aceptada'.
function legado_(e) { return e === 'Invitada' ? 'Convocada' : e === 'Activa' ? 'Aceptada' : e; }
function readTrees_() {
  var a = sheetArb_();
  if (!a) return [];
  var n = a.getLastRow() - 1;
  if (n < 1) return [];
  // acu: el alcance del acuerdo hecho de cada árbol
  var acu = {}; readEscTodo_().forEach(function (x) { if (x.tipo === 'Acuerdo' && x.estado === 'Hecho') acu[x.arbol] = Math.max(acu[x.arbol] || 0, x.alc); });
  return readTable_(a, AHEAD, n).map(function (r, i) {
    var lista = function (v) { return String(v || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean); };
    return { row: i + 2, id: String(r[0]), tema: clean_(r[1], 60), lugar: clean_(r[2], 240),
      acordado: clean_(r[3]) === 'Tema acordado', planto: normMail_(r[4]), fecha: fmtDate_(r[5]), vacantes: lista(r[11]), acu: acu[String(r[0])] || 0 };
  }).filter(function (t) { return t.id; });
}
// Cómo se ve a una persona en el árbol y en las listas: su apodo o, si no eligió uno, su nombre. El espacio duro evita que se corte.
function vis_(p) { return p.apodo ? p.apodo.replace(/ /g, '\u00a0') : (p.nombre || ''); }
function treeById_(trees, id) { return trees.filter(function (t) { return t.id === id; })[0] || null; }
function peopleOf_(all, arbol) { return all.filter(function (p) { return p.arbol === arbol; }); }
function rowsOf_(all, correo) { return all.filter(function (p) { return p.correo === correo; }); }
function index_(people) { var m = {}; people.forEach(function (p) { m[p.pos] = p; }); return m; }
function appendTree_(id, correo) {
  var a = sheetArb_();
  var row = Math.max(a.getLastRow(), 1) + 1;
  putRow_(a, AHEAD, row, [id, '', '', 'Sin tema', correo, new Date(), '', '', '', '', '', '']);
  a.getRange(row, physCol_(a, AHEAD, 1)).setNumberFormat('@');
  return row;
}
function pad_(fila) { while (fila.length < COLS) fila.push(''); return fila; }
function nextTreeId_(trees) {
  var max = 0;
  trees.forEach(function (t) { var m = /^t(\d+)$/.exec(t.id); if (m) max = Math.max(max, Number(m[1])); });
  return 't' + (max + 1);
}
// Cómo se muestra un árbol: su tema acordado o, mientras no hay tema, la semilla con los nombres de quienes ya están en ella.
function treeLabel_(tree, people) {
  if (tree && tree.acordado && tree.tema) return tree.tema;
  var names = SEMILLA.map(function (pos) { return people.filter(function (p) { return p.pos === pos && p.estado === 'Aceptada'; })[0]; })
    .filter(Boolean).map(function (p) { return vis_(p).split(' ')[0]; }).filter(Boolean);
  if (!names.length) return 'Semilla nueva';
  var last = names.pop();
  return 'Semilla de ' + (names.length ? names.join(', ') + (/^h?i[^aeou]/i.test(last) || /^h?i$/i.test(last) ? ' e ' : ' y ') : '') + last;
}

// Quién ocupa un lugar: la persona de esa posición o, por entrelazado, la de la posición sin los ".1" finales.
function occupant_(map, slot) {
  var s = slot;
  while (true) {
    if (map[s]) return map[s];
    if (s.slice(-2) === '.1') s = s.slice(0, -2); else return null;
  }
}
// Las tres posiciones del triángulo que contiene un lugar
function triangleOf_(slot) {
  var par = parent_(slot);
  return par ? [par + '.1', par + '.2', par + '.3'] : ['1', '2', '3'];
}
function complete_(map, slots) {
  return slots.every(function (s) { var o = occupant_(map, s); return o && o.estado === 'Aceptada'; });
}
// El lugar que ocupa una persona en un alcance dado (igual o mayor al de entrada)
function slotAt_(person, a) {
  var s = person.pos;
  for (var i = person.alcance; i < a; i++) s += '.1';
  return s;
}
// Un alcance está completo cuando tiene a sus 3^a personas aceptadas.
function completoA_(people, a) {
  return people.filter(function (p) { return p.estado === 'Aceptada' && p.alcance <= a; }).length === Math.pow(3, a);
}
// Por qué un alcance todavía no se puede abrir ('' si se puede): primero hace falta el tema; después, la convocatoria va un alcance por delante del acuerdo (sin acuerdo, hasta el alcance 2).
function motivoAlcance_(tree, people, a) {
  if (a <= 1) return '';
  if (!tree || !tree.acordado) return 'Se abre cuando la semilla acuerde el tema.';
  if (a > (tree.acu || 0) + 2) return 'Se abre cuando esté logrado el acuerdo de la altura ' + (a - 2) + '.';
  return '';
}
// Cada persona convoca en una altura cuando su tríada de la altura anterior (la que contiene la posición base) está completa,
// con las tres personas aceptadas. El límite del árbol (motivoAlcance_) sigue aparte.
function motivoTriada_(map, base) {
  if (!base || complete_(map, triangleOf_(base))) return '';
  return 'Se abre cuando tu tríada ' + codTri_(parent_(base)) + ' esté completa.';
}
// Los códigos, iguales que en la app: la tríada («A2 T1») y la posición completa («A2 T1 P1.1»).
function codTri_(base) { var n = 0; if (!base) return 'A1 T1'; String(base).split('.').forEach(function (d) { n = n * 3 + (+d - 1); }); return 'A' + (depth_(base) + 1) + ' T' + (n + 1); }
function codPos_(pos) { return codTri_(parent_(pos)) + ' P' + pos; }
// Un nombre que aparece solo va con su código: «Amanda (A2 T2 P2.3)».
function conCod_(nombre, pos) { return pos ? nombre + ' (' + codPos_(pos) + ')' : nombre; }
function hayDebajo_(people, base) { return people.some(function (p) { return p.pos.indexOf(base + '.') === 0; }); }
function esVacante_(tree, pos) { return !!tree && (tree.vacantes || []).indexOf(pos) >= 0; }
// Las personas aceptadas que comparten la tríada donde está una posición (sin contar la propia posición).
function companierasDe_(map, pos) {
  var vistas = {}, out = [];
  triangleOf_(pos).forEach(function (sl) { var o = occupant_(map, sl); if (o && o.estado === 'Aceptada' && o.pos !== pos && !vistas[o.pos]) { vistas[o.pos] = 1; out.push(o); } });
  return out;
}
// Una posición que quedó por convocar porque alguien se fue la pueden convocar las otras dos personas de su tríada.
function puedeConvocarVacante_(tree, map, me, pos) {
  return !!me && me.estado === 'Aceptada' && esVacante_(tree, pos) && !occupant_(map, pos) && companierasDe_(map, pos).some(function (o) { return o.pos === me.pos; });
}
// Gestiona una convocatoria (reenviar, cancelar) quien la hizo o, si esa persona ya no está, las otras dos de su tríada.
function gestionaConvocatoria_(map, target, me) {
  if (!me || me.estado !== 'Aceptada' || target.estado !== 'Convocada') return false;
  if (target.invito === me.pos) return true;
  var conv = map[target.invito];
  if (conv && conv.estado === 'Aceptada') return false;
  return companierasDe_(map, target.invito).some(function (o) { return o.pos === me.pos; });
}
// Quienes reciben los avisos de una convocatoria: la persona que la hizo o, si ya no está, las otras dos de su tríada.
function quienesConvocaron_(people, invito) {
  var map = index_(people), conv = map[invito];
  if (conv && conv.estado === 'Aceptada') return [conv];
  return companierasDe_(map, invito);
}
// Quienes coordinan las solicitudes de sumarse: la persona 1 o, si no está, las otras dos de la semilla.
function coordinan_(people) {
  var map = index_(people);
  if (map['1'] && map['1'].estado === 'Aceptada') return [map['1']];
  return ['2', '3'].map(function (x) { return map[x]; }).filter(function (p) { return p && p.estado === 'Aceptada'; });
}
function coordina_(people, me) { return !!me && me.estado === 'Aceptada' && coordinan_(people).some(function (p) { return p.pos === me.pos; }); }
// Triángulos que abre una persona: uno por alcance, desde el siguiente al de su entrada, sin esperar a que se complete el anterior.
// Se muestra hasta el primer alcance todavía cerrado, con su motivo.
function trianglesOf_(person, map, tree, people) {
  var out = [];
  var from = person.pos === '1' ? 1 : person.alcance + 1;
  for (var a = from; a <= MAX_ALCANCE; a++) {
    var base = a === 1 ? '' : slotAt_(person, a - 1);
    var slots = base ? [base + '.1', base + '.2', base + '.3'] : ['1', '2', '3'];
    var delArbol = motivoAlcance_(tree, people, a), motivo = delArbol || motivoTriada_(map, base);
    var lugares = slots.map(function (s, i) {
      var o = occupant_(map, s);
      return { pos: s, propio: i === 0, nombre: o ? (o.nombre || '') : '', estado: o ? o.estado : 'Por convocar',
        correo: (o && i > 0 && o.estado === 'Convocada' && o.invito === person.pos) ? o.correo : '' };
    });
    out.push({ alcance: a, abierto: !motivo, motivo: motivo, lugares: lugares });
    if (delArbol) break; // una altura de más arriba puede seguir abierta si ya había gente
  }
  return out;
}

// Cifras de un árbol: alcance completo, alcance en proceso, personas aceptadas y posiciones (entrelazadas, hasta el alcance más alto con alguien aceptado).
function cifrasArbol_(people) {
  var act = people.filter(function (p) { return p.estado === 'Aceptada'; });
  var completo = 0; while (completo < MAX_ALCANCE && completoA_(people, completo + 1)) completo++;
  var top = 0;
  act.forEach(function (p) { if (p.alcance > top) top = p.alcance; });
  var posiciones = 0; act.forEach(function (p) { posiciones += top - p.alcance + 1; });
  // enProceso: el alcance más alto donde hay por lo menos una persona aceptada (todos los árboles lo muestran, junto con el completo).
  return { completo: completo, enProceso: top, personas: act.length, posiciones: posiciones };
}

// Resumen de un árbol para la lista "Tus árboles".
function treeSummary_(tree, people) {
  var c = cifrasArbol_(people);
  var act = people.filter(function (p) { return p.estado === 'Aceptada'; });
  return { id: tree.id, titulo: treeLabel_(tree, people), acordado: tree.acordado, lugar: tree.acordado ? tree.lugar : '',
    personas: c.personas, posiciones: c.posiciones, completo: c.completo, enProceso: c.enProceso,
    esArbol: act.some(function (p) { return p.alcance >= 2; }) };
}

function buildState_(correo, arbolPedido) {
  var all = readAll_(), trees = readTrees_();
  correo = normMail_(correo);
  var mias = correo ? rowsOf_(all, correo) : [];
  var activas = mias.filter(function (p) { return p.estado === 'Aceptada'; });
  var admin = !!(correo && activas.length && isAdminMail_(correo));
  var yo = activas.length ? { correo: correo, nombre: activas[0].nombre, loQueImporta: activas[0].loQueImporta, ciudad: activas[0].ciudad, lugar: activas[0].lugar, apodo: activas[0].apodo, lugarNombre: activas[0].lugarNombre, puntos: puntosDe_(activas[0]), admin: admin } : null;
  // Qué árbol se muestra: el pedido, si existe; si no, el primero de la persona; si no, el más antiguo.
  var pick = treeById_(trees, arbolPedido);
  if (!pick && mias.length) pick = treeById_(trees, mias[0].arbol);
  if (!pick) pick = trees[0] || null;
  var people = pick ? peopleOf_(all, pick.id) : [];
  var map = index_(people);
  var mine = yo ? people.filter(function (p) { return p.correo === correo; })[0] : null;
  var me = mine ? { pos: mine.pos, nombre: mine.nombre, correo: mine.correo, estado: mine.estado, loQueImporta: mine.loQueImporta, admin: admin } : null;
  function lugar(slot, owner, motivo) {
    var o = occupant_(map, slot);
    var l = { pos: slot, pid: o ? o.pos : '', nombre: o ? vis_(o) : '', estado: o ? o.estado : 'Por convocar', yo: !!(me && o && o.pos === me.pos) };
    if (o && o.estado === 'Convocada' && gestionaConvocatoria_(map, o, me)) { l.correo = o.correo; l.mia = true; }
    if (!o && me && me.estado === 'Aceptada') {
      if (owner && owner.pos === me.pos) { if (motivo && !puedeConvocarVacante_(pick, map, me, slot)) l.bloqueo = motivo; else l.puedoInvitar = true; }
      else if (puedeConvocarVacante_(pick, map, me, slot)) l.puedoInvitar = true;
    }
    return l;
  }
  var alcances = [], alcanzado = 0, activos = people.filter(function (p) { return p.estado === 'Aceptada'; }).length;
  var bases = [''];
  // Se muestran los alcances hasta el más alto donde hay alguien Aceptada y uno más (el que se podría abrir); no hasta el tope de la app.
  var topAlc = 0; people.forEach(function (p) { if (p.estado === 'Aceptada' && p.alcance > topAlc) topAlc = p.alcance; });
  for (var a = 1; a <= MAX_ALCANCE && a <= topAlc + 1 && bases.length; a++) {
    var triadas = [], nextBases = [];
    bases.forEach(function (base) {
      var slots = base ? [base + '.1', base + '.2', base + '.3'] : ['1', '2', '3'];
      var owner = base ? occupant_(map, base) : (map['1'] || null);
      var ownerOk = !!owner && owner.estado === 'Aceptada';
      if (!base && !people.length) return;
      // Si quien abrió esta tríada se fue, la tríada se sigue viendo mientras haya gente en ella.
      if (base && !ownerOk && !hayDebajo_(people, base)) return;
      var motivo = pick ? motivoAlcance_(pick, people, a) : '';
      var primera = ownerOk && base === owner.pos;
      var mia = ownerOk && !!me && me.estado === 'Aceptada' && owner.pos === me.pos;
      var ocupada = slots.some(function (s) { return !!map[s]; });
      // Un alcance todavía cerrado se ve solo si es la primera tríada de alguien, si es de quien mira (para que vea por qué) o si ya hay gente en él.
      if (base && motivo && !primera && !mia && !ocupada) return;
      var ls = slots.map(function (s) { return lugar(s, ownerOk ? owner : null, motivo || motivoTriada_(map, base)); });
      triadas.push({ base: base, duenio: ownerOk ? vis_(owner) : '', lugares: ls, completa: complete_(map, slots) });
      ls.forEach(function (l) { if (l.estado === 'Aceptada' || hayDebajo_(people, l.pos)) nextBases.push(l.pos); });
    });
    var personas = people.filter(function (p) { return p.estado === 'Aceptada' && p.alcance <= a; }).length;
    var total = Math.pow(3, a);
    if (!triadas.length) break;
    alcances.push({ alcance: a, personas: personas, total: total, triadas: triadas });
    if (personas === total && alcanzado === a - 1) alcanzado = a;
    bases = nextBases.filter(function (b, i) { return nextBases.indexOf(b) === i; });
  }
  // Orden de entrada de las personas activas: el cliente lo usa para dar a cada una un color propio que no cambia.
  var orden = people.filter(function (p) { return p.estado === 'Aceptada'; })
    .sort(function (a, b) { return (a.ent - b.ent) || (a.row - b.row); }).map(function (p) { return p.pos; });
  var loQueImporta = {}; people.forEach(function (p) { if (p.estado === 'Aceptada' && p.loQueImporta) loQueImporta[p.pos] = p.loQueImporta; });
  var ubic = {}; people.forEach(function (p) { if (p.estado === 'Aceptada' && (p.ciudad || p.lugar)) ubic[p.pos] = { ciudad: p.ciudad, lugar: p.lugar, lugarNombre: p.lugarNombre }; });

  var arbol = null;
  if (pick) {
    var semilla = SEMILLA.map(function (pos) { var p = map[pos]; return { pos: pos, nombre: p && p.estado === 'Aceptada' ? vis_(p) : '', activa: !!(p && p.estado === 'Aceptada') }; });
    var cif = cifrasArbol_(people);
    arbol = { id: pick.id, titulo: treeLabel_(pick, people), acordado: pick.acordado, lugar: pick.acordado ? pick.lugar : '',
      personas: cif.personas, posiciones: cif.posiciones, completo: cif.completo, enProceso: cif.enProceso,
      tema: pick.tema, semilla: semilla, anoto: !!(me && me.estado === 'Aceptada' && me.pos === '1') };
  }
  // Los árboles de la persona y, después, todos los demás: en WhatMatters todo es transparente.
  var arboles = [];
  if (yo) {
    var vistos = {};
    mias.forEach(function (m) {
      if (vistos[m.arbol]) return; var t = treeById_(trees, m.arbol); if (!t) return; vistos[m.arbol] = true;
      var s = treeSummary_(t, peopleOf_(all, t.id)); s.pos = m.pos; s.estado = m.estado; arboles.push(s);
    });
    trees.forEach(function (t) { if (vistos[t.id]) return; var s = treeSummary_(t, peopleOf_(all, t.id)); s.ajeno = true; arboles.push(s); });
  } else {
    trees.forEach(function (t) { var s = treeSummary_(t, peopleOf_(all, t.id)); s.ajeno = true; arboles.push(s); });
  }
  // Quieren sumarse: los pedidos vigentes de este árbol (sin correos) y, para la persona 1, los posiciones por convocar donde se puede convocar.
  var pedidos = [], libres = [], puedoPedir = false, miPedido = false;
  if (pick) {
    var soyP1 = coordina_(people, me); // quien coordina las solicitudes: la persona 1 o, si no está, las otras dos de la semilla
    var vig = readPedidos_().filter(function (q) { return q.arbol === pick.id && pedidoVigente_(q); });
    pedidos = vig.filter(function (q) { return q.estado === 'Pendiente' || q.estado === 'Asignada'; }).map(function (q) {
      var asig = q.asignado ? map[q.asignado] : null;
      return { id: q.id, nombre: q.nombre, loQueImporta: q.loQueImporta, mensaje: q.mensaje, fecha: q.fechaTxt, estado: q.estado, lugar: q.lugar,
        asignado: q.asignado, asignadoNombre: asig ? vis_(asig) : '', soyP1: soyP1,
        soyAsignada: !!(me && me.estado === 'Aceptada' && q.estado === 'Asignada' && me.pos === q.asignado) };
    });
    if (soyP1 && pedidos.length) libres = libresDe_(people, pick);
    miPedido = !!(correo && vig.some(function (q) { return q.correo === correo; }));
    puedoPedir = !mine && !miPedido && !(yo && mias.length >= MAX_ARBOLES) && coordinan_(people).length > 0;
  }
  var _mails = {}, _pos = 0; all.forEach(function (p) { if (p.estado === 'Aceptada') _mails[p.correo] = 1; });
  arboles.forEach(function (t) { _pos += t.posiciones; });
  return { vacio: all.length === 0, redPersonas: Object.keys(_mails).length, redPosiciones: _pos, activos: activos, loQueImporta: loQueImporta, ubic: ubic, alcanzado: alcanzado, max: MAX_ALCANCE, yo: yo, me: me,
    alcances: alcances, orden: orden, arbol: arbol, arboles: arboles, maxArboles: MAX_ARBOLES, rce: rce_(),
    puedoPlantar: !!(yo && mias.length < MAX_ARBOLES), pedidos: pedidos, libres: libres, puedoPedir: puedoPedir, miPedido: miPedido,
    escritos: pick ? escritosState_(pick.id, people, me, trees) : null,
    acciones: yo ? accionesState_(correo, all, trees) : null, novedades: yo ? novedadesDe_(correo, all, trees, Date.now() - DIAS_NOVEDADES * 864e5).slice(0, 80) : null, correos: yo ? pref_(correo) : null, contactadas: yo ? contactadas_(correo, all) : null };
}

// ---------- correo y sesiones ----------
var APP_NAME = 'WhatMatters';
function appUrl_() { if (WEB_) return WEB_; try { return ScriptApp.getService().getUrl() || ''; } catch (e) { return ''; } }
function escHtml_(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
// ctaAfter: cuántas líneas van antes del botón (por defecto, todas). El enlace de respaldo va siempre al final.
function sendMail_(to, subject, lines, cta, link, ctaAfter, responderA) {
  var url = link || appUrl_(), n = ctaAfter == null ? lines.length : ctaAfter;
  var p = function (l) { return '<p style="margin:0 0 12px">' + l + '</p>'; };
  var btn = cta && url ? '<p style="margin:16px 0 20px"><a href="' + url + '" style="background:#1F4E3D;color:#ffffff;padding:12px 18px;border-radius:8px;text-decoration:none;font-weight:bold">' + escHtml_(cta) + '</a></p>' : '';
  var html = '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#16231E;max-width:520px">' +
    lines.slice(0, n).map(p).join('') + btn + lines.slice(n).map(p).join('') +
    (btn ? '<p style="margin:12px 0 0;font-size:13px;color:#5C6B63">Si el botón no funciona, este es el enlace: ' + url + '</p>' : '') +
    '</div>';
  var plain = function (l) { return l.replace(/<br>/g, '\n').replace(/<[^>]+>/g, ''); };
  var text = lines.slice(0, n).map(plain).join('\n\n') + (btn ? '\n\n' + url : '') + (lines.length > n ? '\n\n' + lines.slice(n).map(plain).join('\n\n') : '');
  var correo = { to: to, subject: subject, htmlBody: html, body: text, name: APP_NAME }; if (responderA) correo.replyTo = responderA;
  MailApp.sendEmail(correo);
}
function newToken_() { return Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '').slice(0, 8); }
function emailFromToken_(token) {
  token = String(token || '');
  if (!/^[a-f0-9]{40}$/.test(token)) return '';
  return PropertiesService.getScriptProperties().getProperty('tok_' + token) || '';
}
function issueToken_(correo) {
  var t = newToken_();
  PropertiesService.getScriptProperties().setProperty('tok_' + t, correo);
  return t;
}
// La persona de la sesión, activa en al menos un árbol.
function requireYo_(all, token) {
  var correo = emailFromToken_(token);
  var rows = correo ? rowsOf_(all, correo) : [];
  var act = rows.filter(function (p) { return p.estado === 'Aceptada'; });
  if (!act.length) fail_('La sesión venció: hace falta volver a entrar con el correo.');
  return { correo: correo, rows: rows, activa: act[0], admin: isAdminMail_(correo) };
}
// La persona de la sesión, activa en este árbol.
function requireMeActive_(people, token) {
  var correo = emailFromToken_(token);
  var me = correo ? people.filter(function (p) { return p.correo === correo && p.estado === 'Aceptada'; })[0] : null;
  if (!me) fail_('La sesión venció o no estás en este árbol: hace falta volver a entrar con el correo.');
  return me;
}

// Para autorizar el envío de correos: ejecutar esta función una vez desde el editor.
function autorizar() { Logger.log('Correos disponibles hoy: ' + MailApp.getRemainingDailyQuota()); }

// Lo que ve quien llega convocada: quién convoca, en qué árbol, su posición y con quiénes forma la tríada (sin correos).
function convDe_(all, trees, arbol, correo) {
  var people = peopleOf_(all, arbol), map = index_(people);
  var p = people.filter(function (x) { return x.correo === correo && x.estado === 'Convocada'; })[0];
  if (!p) return null;
  var t = treeById_(trees, arbol), conTema = !!(t && t.acordado && t.tema);
  var de = people.filter(function (x) { return x.pos === p.invito; })[0];
  var nombres = triangleOf_(p.pos).filter(function (s) { return s !== p.pos; }).map(function (s) { return occupant_(map, s); })
    .filter(function (o) { return o && o.estado === 'Aceptada'; }).map(vis_);
  return { de: de ? (de.nombre || '') : '', dePos: de ? de.pos : '', tema: conTema ? t.tema : '', lugar: conTema ? (t.lugar || '') : '', pos: p.pos, nombres: nombres };
}

// ---------- API ----------
function getState(token, inv, arbol) {
  escCache_ = novCache_ = null;
  ensureSetup_();
  var info = inv ? inviteFrom_(inv) : null;
  var st = buildState_(emailFromToken_(token), info ? info.arbol : String(arbol || ''));
  if (inv) {
    var all = readAll_(true), trees = readTrees_();
    var p = info ? peopleOf_(all, info.arbol).filter(function (x) { return x.correo === info.correo; })[0] : null;
    var t = info ? treeById_(trees, info.arbol) : null;
    if (info && (info.vencida || (p && p.vencida))) {
      // Venció: se ve desde el enlace del correo, con la opción de solicitar una convocatoria nueva.
      var gente = peopleOf_(all, info.arbol), d = vencidaDe_(info, p, gente);
      st.invitacion = { estado: 'Vencida', correo: info.correo, pos: d.pos, de: d.de, arbol: info.arbol, arbolTema: t && t.acordado ? t.tema : '',
        conocida: rowsOf_(all, info.correo).some(function (x) { return x.estado === 'Aceptada'; }),
        enTres: rowsOf_(all, info.correo).filter(function (x) { return !x.vencida; }).length >= MAX_ARBOLES,
        solicitada: readPedidos_().some(function (q) { return q.arbol === info.arbol && q.correo === info.correo && pedidoVigente_(q); }) };
    } else if (p && p.estado === 'Convocada') {
      var people = peopleOf_(all, info.arbol);
      var de = people.filter(function (x) { return x.pos === p.invito; })[0];
      st.invitacion = { correo: p.correo, pos: p.pos, estado: 'Convocada', de: de ? (de.nombre || '') : '', arbol: info.arbol, conv: convDe_(all, trees, info.arbol, p.correo),
        arbolTema: t && t.acordado ? t.tema : '', conocida: rowsOf_(all, p.correo).some(function (x) { return x.estado === 'Aceptada'; }) };
    } else st.invitacion = { estado: 'Usada', correo: p ? p.correo : (info ? info.correo : '') };
  }
  return st;
}
function newInvite_(correo, arbol) {
  var k = newToken_();
  PropertiesService.getScriptProperties().setProperty('inv_' + k, JSON.stringify({ correo: correo, arbol: arbol }));
  return k;
}
function inviteFrom_(k) {
  k = String(k || '');
  if (!/^[a-f0-9]{40}$/.test(k)) return null;
  var raw = PropertiesService.getScriptProperties().getProperty('inv_' + k);
  if (!raw) return null;
  try { var d = JSON.parse(raw); if (d && d.correo) return { correo: d.correo, arbol: d.arbol || 't1', vencida: !!d.vencida, pos: String(d.pos || ''), invito: String(d.invito || ''), de: String(d.de || '') }; } catch (e) {}
  return { correo: raw, arbol: 't1', vencida: false, pos: '', invito: '', de: '' }; // invitaciones de antes de que hubiera varios árboles
}
// Los datos de una convocatoria vencida: de la fila, si todavía está, o de lo que quedó guardado en el enlace.
function vencidaDe_(info, p, gente) {
  var pos = p ? p.pos : info.pos, invito = p ? p.invito : info.invito, de = info.de;
  if (p) { var c = gente.filter(function (x) { return x.pos === invito && x.estado === 'Aceptada'; })[0]; de = c ? c.nombre : ''; }
  return { pos: pos, invito: invito, de: de };
}
// Al vencer una convocatoria, sus enlaces quedan guardados como vencidos (con quién convocó y a qué posición) para poder mostrarlo y solicitar una nueva.
function marcarVencida_(p, deNombre) {
  var props = PropertiesService.getScriptProperties(), all = props.getProperties(), marcado = false;
  Object.keys(all).forEach(function (k) {
    if (k.indexOf('inv_') !== 0) return;
    var d = inviteFrom_(k.slice(4));
    if (d && d.correo === p.correo && d.arbol === p.arbol) { props.setProperty(k, JSON.stringify({ correo: p.correo, arbol: p.arbol, vencida: true, pos: p.pos, invito: p.invito, de: deNombre || '' })); marcado = true; }
  });
  return marcado;
}
function dropInvites_(correo, arbol) {
  var props = PropertiesService.getScriptProperties(), all = props.getProperties();
  Object.keys(all).forEach(function (k) {
    if (k.indexOf('inv_') !== 0) return;
    var d = inviteFrom_(k.slice(4));
    if (d && d.correo === correo && (!arbol || d.arbol === arbol)) props.deleteProperty(k);
  });
}
// Enlace personal de los avisos: entra como quien recibió el correo. Sirve una vez y vence a los 7 días.
var ACCESS_DAYS = 7;
function accessLink_(correo, minutos, arbol) {
  var u = appUrl_(); if (!u) return '';
  var props = PropertiesService.getScriptProperties(), all = props.getProperties(), now = Date.now();
  Object.keys(all).forEach(function (k) { if (k.indexOf('acc_') === 0) { try { if (JSON.parse(all[k]).exp < now) props.deleteProperty(k); } catch (e) { props.deleteProperty(k); } } });
  var k = newToken_();
  props.setProperty('acc_' + k, JSON.stringify({ correo: correo, exp: now + (minutos ? minutos * 6e4 : ACCESS_DAYS * 864e5), arbol: arbol || '' }));
  return u + '?acc=' + k + (arbol ? '&arbol=' + arbol : '');
}
function entrarConEnlace(acc, nombre, loQueImporta, ubic) {
  acc = String(acc || '');
  if (!/^[a-f0-9]{40}$/.test(acc)) fail_('Este enlace no es válido. Se puede entrar con el correo desde la app.');
  var props = PropertiesService.getScriptProperties(), raw = props.getProperty('acc_' + acc);
  if (!raw) fail_('Este enlace ya se usó o venció. Se puede entrar con el correo desde la app.');
  var d = JSON.parse(raw);
  if (d.exp < Date.now()) { props.deleteProperty('acc_' + acc); fail_('Este enlace venció. Se puede entrar con el correo desde la app.'); }
  var all = readAll_();
  var rows = rowsOf_(all, d.correo);
  var act = rows.filter(function (p) { return p.estado === 'Aceptada'; })[0];
  if (act) {
    props.deleteProperty('acc_' + acc);
    return { token: issueToken_(d.correo), nombre: act.nombre, arbol: d.arbol || '' };
  }
  if (!rows.length && all.length > 0) { props.deleteProperty('acc_' + acc); fail_('Este correo no tiene convocatoria.'); }
  // Primera vez: falta el nombre. El enlace no se gasta hasta que lo escriba.
  var primera = rows.filter(function (p) { return p.estado === 'Convocada'; })[0];
  nombre = clean_(nombre, 60); loQueImporta = cleanLoQueImporta_(loQueImporta);
  if (!nombre && !loQueImporta) return { necesitaNombre: true, pos: primera ? primera.pos : '1', correo: d.correo, conv: primera ? convDe_(all, readTrees_(), primera.arbol, d.correo) : null };
  needNombreLoQueImporta_(nombre, loQueImporta);
  ubic = cleanUbic_(ubic, true);
  props.deleteProperty('acc_' + acc);
  var res = withLock_(function () { return ocuparLugar_(d.correo, nombre, loQueImporta, ubic); });
  CacheService.getScriptCache().remove('code_' + d.correo);
  return { token: issueToken_(d.correo), nombre: nombre, arbol: res.arbol };
}
// Ocupa el lugar de quien entra por primera vez: su invitación más antigua, o la semilla del primer árbol si no hay nadie.
function ocuparLugar_(correo, nombre, loQueImporta, ubic) {
  var all = readAll_();
  var rows = rowsOf_(all, correo);
  var s = sheet_();
  var act = rows.filter(function (p) { return p.estado === 'Aceptada'; })[0];
  if (act) return { arbol: act.arbol };
  var mine = rows.filter(function (p) { return p.estado === 'Convocada'; })[0];
  if (mine) {
    s.getRange(mine.row, physCol_(s, HEAD, 3)).setValue(nombre);
    s.getRange(mine.row, physCol_(s, HEAD, 6)).setValue('Aceptada');
    s.getRange(mine.row, physCol_(s, HEAD, 8)).setValue(new Date());
    s.getRange(mine.row, physCol_(s, HEAD, 9)).setValue(loQueImporta);
    escribirUbic_(mine.row, ubicDeFila_(ubic));
    dropInvites_(correo, mine.arbol);
    novedad_({ arbol: mine.arbol, nombre: nombre, correos: [correo], que: 'se sumó al árbol, en la posición ' + codPos_(mine.pos), pos: mine.pos, ir: 'p:' + mine.pos });
    return { arbol: mine.arbol };
  }
  if (all.length === 0) {
    var trees = readTrees_();
    var id = treeById_(trees, 't1') ? nextTreeId_(trees) : 't1';
    if (!treeById_(trees, id)) appendTree_(id, correo);
    putRow_(s, HEAD, 2, pad_(['1', 1, nombre, correo, '', 'Aceptada', new Date(), new Date(), loQueImporta, id]), FORMATS[0]);
    escribirUbic_(2, ubicDeFila_(ubic));
    return { arbol: id };
  }
  fail_('Este correo no tiene convocatoria.');
}
function inviteLink_(correo, arbol) { var u = appUrl_(); return u ? u + '?inv=' + newInvite_(correo, arbol) : ''; }
function inviteLines_(de, pos, tree, dePos) {
  var conTema = !!(tree && tree.acordado && tree.tema);
  var donde = conTema ? 'del árbol «' + escHtml_(tree.tema) + '» de WhatMatters' : 'semilla de un árbol nuevo de WhatMatters';
  var lines = ['Hola:', escHtml_(conCod_(de, dePos)) + ' te convocó a su tríada ' + donde + ', en la posición ' + codPos_(pos) + '.'];
  if (!conTema) lines.push('El tema de este árbol lo acuerdan las tres personas de la semilla.');
  lines.push('Con el botón puedes ver la convocatoria.'); // Pendiente: una frase que explique que el botón entra sin clave
  return lines;
}

// Aceptar desde el enlace del correo: la llave prueba que la persona recibió la invitación.
function aceptarInvitacion(inv, nombre, loQueImporta, ubic) {
  var info = inviteFrom_(inv);
  if (!info) fail_('Esta convocatoria ya no es válida. Quien te convocó puede reenviártela.');
  fallaSiVencida_(info);
  nombre = clean_(nombre, 60); loQueImporta = cleanLoQueImporta_(loQueImporta);
  withLock_(function () {
    var all = readAll_();
    var act = rowsOf_(all, info.correo).filter(function (p) { return p.estado === 'Aceptada'; })[0];
    // Quien ya está en otro árbol entra con su perfil de siempre.
    var ub;
    if (act) { nombre = act.nombre; loQueImporta = act.loQueImporta; ub = perfilUbic_(act); }
    else { needNombreLoQueImporta_(nombre, loQueImporta); ub = ubicDeFila_(cleanUbic_(ubic, true)); }
    activar_(all, info.correo, info.arbol, nombre, loQueImporta, ub);
  });
  dropInvites_(info.correo, info.arbol);
  return { token: issueToken_(info.correo), arbol: info.arbol };
}
// Aceptar desde la app una invitación a otro árbol.
function aceptarEnApp(token, arbol) {
  arbol = String(arbol || '');
  var yo = null;
  fallaSiVencida_({ correo: emailFromToken_(token), arbol: arbol });
  withLock_(function () {
    var all = readAll_();
    yo = requireYo_(all, token);
    activar_(all, yo.correo, arbol, yo.activa.nombre, yo.activa.loQueImporta, perfilUbic_(yo.activa));
  });
  dropInvites_(yo.correo, arbol);
  return true;
}
// «Ahora no»: la persona convocada deja libre la posición sin esperar a que venza. A quien convocó le llega en Novedades.
function rechazarEnApp(token, arbol) {
  var correo = emailFromToken_(token);
  if (!correo) fail_('Hace falta entrar de nuevo.');
  return rechazar_(correo, String(arbol || ''));
}
function rechazarInvitacion(inv) {
  var info = inviteFrom_(inv);
  if (!info) fail_('Esta convocatoria ya no es válida.');
  return rechazar_(info.correo, info.arbol);
}
function rechazar_(correo, arbol) {
  withLock_(function () {
    var all = readAll_();
    var mine = peopleOf_(all, arbol).filter(function (p) { return p.correo === correo; })[0];
    if (!mine || mine.estado !== 'Convocada') fail_('Esta convocatoria ya no está pendiente.');
    var act = rowsOf_(all, correo).filter(function (p) { return p.estado === 'Aceptada'; })[0];
    sheet_().deleteRow(mine.row);
    novedad_({ arbol: arbol, nombre: act ? act.nombre : '', correos: [correo], que: (act ? '' : 'La persona convocada ') + 'respondió que por ahora no se suma. La posición ' + codPos_(mine.pos) + ' queda libre.', pos: mine.pos, ir: 'p:' + mine.pos });
  });
  dropInvites_(correo, arbol);
  return true;
}
// Una convocatoria que ya venció no se puede aceptar: hace falta una nueva.
function fallaSiVencida_(info) {
  var v = peopleOf_(readAll_(true), info.arbol).filter(function (p) { return p.correo === info.correo && p.vencida; })[0];
  if (info.vencida || v) fail_('Esta convocatoria venció. Para sumarse hace falta una convocatoria nueva.');
}
function activar_(all, correo, arbol, nombre, loQueImporta, ub) {
  var people = peopleOf_(all, arbol);
  var mine = people.filter(function (p) { return p.correo === correo; })[0];
  if (!mine) fail_('Esta convocatoria fue cancelada.');
  if (mine.estado === 'Aceptada') return;
  var s = sheet_();
  s.getRange(mine.row, physCol_(s, HEAD, 3)).setValue(nombre);
  s.getRange(mine.row, physCol_(s, HEAD, 6)).setValue('Aceptada');
  s.getRange(mine.row, physCol_(s, HEAD, 8)).setValue(new Date());
  s.getRange(mine.row, physCol_(s, HEAD, 9)).setValue(loQueImporta);
  s.getRange(mine.row, physCol_(s, HEAD, 14)).setValue('');
  escribirUbic_(mine.row, ub);
  quitarVacante_(arbol, mine.pos); // si era una posición que quedó por convocar porque alguien se fue, ya está ocupada
  novedad_({ arbol: arbol, nombre: nombre, correos: [correo], que: 'se sumó al árbol, en la posición ' + codPos_(mine.pos), pos: mine.pos, ir: 'p:' + mine.pos });
}

// Paso 1: pedir un código. Solo para correos invitados (o la primera persona de la red).
function pedirCodigo(correo) {
  correo = normMail_(correo);
  if (!isMail_(correo)) fail_('El correo no es válido.');
  var all = readAll_();
  var rows = rowsOf_(all, correo);
  if (!rows.length && all.length > 0) fail_('Este correo no tiene convocatoria. Para entrar, alguien que ya esté en un árbol tiene que convocarte con este correo.');
  var cache = CacheService.getScriptCache();
  if (cache.get('wait_' + correo)) fail_('Ya te mandamos un código hace menos de un minuto. Puede estar en tu correo o en la carpeta de spam.');
  var code = String(Math.floor(100000 + Math.random() * 900000));
  cache.put('code_' + correo, code, 900);
  cache.put('tries_' + correo, '0', 900);
  cache.put('wait_' + correo, '1', 60);
  var activa = rows.some(function (p) { return p.estado === 'Aceptada'; });
  var primera = rows.filter(function (p) { return p.estado === 'Convocada'; })[0];
  var pos = primera ? primera.pos : '1';
  // El botón entra directo (o lleva a ver la convocatoria la primera vez); el código sirve para otro dispositivo.
  var conv = !activa && primera ? convDe_(all, readTrees_(), primera.arbol, correo) : null;
  var intro = activa ? 'Con este botón entras a WhatMatters.'
    : conv ? escHtml_(conv.de ? conCod_(conv.de, conv.dePos) : 'Alguien') + ' te convocó a su tríada ' + (conv.tema ? 'del árbol «' + escHtml_(conv.tema) + '»' : 'semilla de un árbol nuevo') + '. Con este botón puedes ver la convocatoria.'
    : 'Con este botón ocupas tu posición (' + pos + ') en WhatMatters.';
  sendMail_(correo, 'Tu acceso a WhatMatters',
    [intro,
     'Si estás usando la app en otro dispositivo o navegador, ahí se escribe este código:',
     '<b style="font-size:24px;letter-spacing:4px">' + code + '</b>',
     '<span style="font-size:13px;color:#5C6B63">El botón y el código vencen en 15 minutos y sirven una sola vez. Si no lo pediste, no hace falta hacer nada.</span>'],
    activa ? 'Entrar' : conv ? 'Ver la convocatoria' : 'Ocupar mi posición', accessLink_(correo, 15), 1);
  // Sin datos de la convocatoria: se ven recién con el código (verConvocatoria), así nadie los mira escribiendo un correo ajeno.
  return { necesitaNombre: !activa };
}
function verConvocatoria(correo, code) {
  correo = normMail_(correo);
  comprobarCodigo_(correo, String(code || '').replace(/\D/g, ''));
  var all = readAll_(), primera = rowsOf_(all, correo).filter(function (p) { return p.estado === 'Convocada'; })[0];
  return { pos: primera ? primera.pos : '1', conv: primera ? convDe_(all, readTrees_(), primera.arbol, correo) : null };
}

function comprobarCodigo_(correo, code) {
  var cache = CacheService.getScriptCache();
  var expected = cache.get('code_' + correo);
  if (!expected) fail_('El código venció o no existe. Se puede pedir uno nuevo.');
  var tries = Number(cache.get('tries_' + correo) || 0);
  if (tries >= 5) { cache.remove('code_' + correo); fail_('Demasiados intentos. Se puede pedir un código nuevo.'); }
  if (code !== expected) { cache.put('tries_' + correo, String(tries + 1), 900); fail_('El código no coincide.'); }
  return cache;
}
// «Ahora no» de quien todavía no entró: la prueba es el botón del correo de acceso o su código.
function rechazarPrimera_(correo) {
  var primera = rowsOf_(readAll_(), correo).filter(function (p) { return p.estado === 'Convocada'; })[0];
  if (!primera) fail_('Esta convocatoria ya no está pendiente.');
  return rechazar_(correo, primera.arbol);
}
function rechazarAcceso(acc) {
  acc = String(acc || '');
  var props = PropertiesService.getScriptProperties(), raw = /^[a-f0-9]{40}$/.test(acc) ? props.getProperty('acc_' + acc) : '';
  var d = raw ? JSON.parse(raw) : null;
  if (!d || d.exp < Date.now()) fail_('Este enlace ya se usó o venció. Se puede entrar con el correo desde la app.');
  rechazarPrimera_(d.correo);
  props.deleteProperty('acc_' + acc);
  return true;
}
function rechazarConCodigo(correo, code) {
  correo = normMail_(correo);
  var cache = comprobarCodigo_(correo, String(code || '').replace(/\D/g, ''));
  rechazarPrimera_(correo);
  cache.remove('code_' + correo);
  return true;
}

// Paso 2: verificar el código. Devuelve una sesión. Si la persona entra por primera vez, ocupa su lugar con su nombre.
function verificarCodigo(correo, code, nombre, loQueImporta, ubic) {
  correo = normMail_(correo); code = String(code || '').replace(/\D/g, ''); nombre = clean_(nombre, 60); loQueImporta = cleanLoQueImporta_(loQueImporta);
  var cache = comprobarCodigo_(correo, code);
  var res = withLock_(function () {
    var act = rowsOf_(readAll_(), correo).filter(function (p) { return p.estado === 'Aceptada'; })[0];
    if (act) return { arbol: act.arbol };
    needNombreLoQueImporta_(nombre, loQueImporta);
    return ocuparLugar_(correo, nombre, loQueImporta, cleanUbic_(ubic, true));
  });
  cache.remove('code_' + correo);
  return { token: issueToken_(correo), ok: true, arbol: res.arbol };
}

function cerrarSesion(token) {
  if (emailFromToken_(token)) PropertiesService.getScriptProperties().deleteProperty('tok_' + token);
  return true;
}

function invitar(token, arbol, pos, correoInvitado) {
  arbol = String(arbol || '');
  procesarVencimientos_(); // si hay convocatorias vencidas sin borrar, se cierran antes (así no se pisan con la nueva)
  var datos = withLock_(function () {
    correoInvitado = normMail_(correoInvitado); pos = String(pos);
    if (!isMail_(correoInvitado)) fail_('El correo de la persona convocada no es válido.');
    var all = readAll_(), trees = readTrees_();
    var tree = treeById_(trees, arbol);
    if (!tree) fail_('No encontramos ese árbol.');
    var people = peopleOf_(all, arbol);
    var map = index_(people);
    var me = requireMeActive_(people, token);
    if (people.some(function (p) { return p.correo === correoInvitado; })) fail_('Esa persona ya está en este árbol.');
    if (rowsOf_(all, correoInvitado).length >= MAX_ARBOLES) fail_('Esa persona ya está en tres árboles, que es el máximo. Puede sumarse a este cuando libere uno.');
    if (!tree.acordado && depth_(pos) > 1) fail_('Se abre cuando la semilla acuerde el tema.');
    if (occupant_(map, pos)) fail_('Alguien ya convocó a esa posición.');
    // Una posición que quedó por convocar porque alguien se fue la pueden convocar las otras dos personas de su tríada.
    if (!puedeConvocarVacante_(tree, map, me, pos)) {
      var tri = trianglesOf_(me, map, tree, people).filter(function (t) { return t.lugares.some(function (l, i) { return i > 0 && l.pos === pos; }); })[0];
      if (!tri) {
        var a = depth_(pos), m = motivoAlcance_(tree, people, a);
        fail_(m && a > me.alcance ? m : 'Esa posición no está en una tríada tuya.');
      }
      if (!tri.abierto) fail_(tri.motivo);
    }
    var s = sheet_();
    var row = Math.max(s.getLastRow(), 1) + 1;
    putRow_(s, HEAD, row, pad_([pos, depth_(pos), '', correoInvitado, me.pos, 'Convocada', new Date(), '', '', arbol]), FORMATS[0]);
    return { de: me.nombre || me.correo, dePos: me.pos, pos: pos, row: row, tree: tree };
  });
  dropInvites_(correoInvitado, arbol); // los enlaces de una convocatoria anterior (vencida) a esta misma persona dejan de valer
  try {
    sendMail_(correoInvitado, datos.de + ' te convoca a su tríada en WhatMatters', inviteLines_(datos.de, datos.pos, datos.tree, datos.dePos), 'Ver la convocatoria', inviteLink_(correoInvitado, arbol));
  } catch (e) {
    withLock_(function () { sheet_().deleteRow(datos.row); });
    fail_('No pudimos mandar el correo de convocatoria (' + (e && e.message ? e.message : e) + '). La convocatoria no se guardó.');
  }
  return true;
}

function reenviarInvitacion(token, arbol, pos) {
  arbol = String(arbol || '');
  var people = peopleOf_(readAll_(), arbol);
  var me = requireMeActive_(people, token);
  var target = people.filter(function (p) { return p.pos === String(pos); })[0];
  if (!target || !gestionaConvocatoria_(index_(people), target, me)) fail_('Solo se pueden reenviar convocatorias propias que todavía no se usaron.');
  var cache = CacheService.getScriptCache();
  if (cache.get('reinv_' + target.correo + arbol)) fail_('Se reenvió hace menos de un minuto. Puede estar en Spam.');
  var tree = treeById_(readTrees_(), arbol);
  // Reenviar reinicia los 7 días: el correo dice la fecha nueva.
  var hasta = new Date(Date.now() + DIAS_CONVOCATORIA * 864e5);
  withLock_(function () { sheet_().getRange(target.row, physCol_(sheet_(), HEAD, 7)).setValue(new Date()); sheet_().getRange(target.row, physCol_(sheet_(), HEAD, 14)).setValue(''); });
  var lineas = inviteLines_(me.nombre || me.correo, target.pos, tree, me.pos);
  lineas.splice(lineas.length - 1, 0, 'Esta convocatoria vence el ' + fmtDate_(hasta) + '.');
  sendMail_(target.correo, (me.nombre || me.correo) + ' te convoca a su tríada en WhatMatters', lineas, 'Ver la convocatoria', inviteLink_(target.correo, arbol));
  cache.put('reinv_' + target.correo + arbol, '1', 60);
  return true;
}

function cancelarInvitacion(token, arbol, pos) {
  arbol = String(arbol || '');
  return withLock_(function () {
    var all = readAll_();
    var yo = requireYo_(all, token);
    var people = peopleOf_(all, arbol);
    var me = people.filter(function (p) { return p.correo === yo.correo && p.estado === 'Aceptada'; })[0];
    var target = people.filter(function (p) { return p.pos === String(pos); })[0];
    var puede = target && target.estado === 'Convocada' && (gestionaConvocatoria_(index_(people), target, me) || yo.admin);
    if (!puede) fail_('Solo se pueden cancelar convocatorias propias que todavía no se usaron.');
    sheet_().deleteRow(target.row);
    dropInvites_(target.correo, arbol);
    return true;
  });
}

// ---------- árboles ----------
// Cualquiera que ya esté en un árbol puede plantar uno nuevo: ocupa la posición 1 de la semilla e invita a las posiciones 2 y 3.
function validarPlantar_(all, yo, invitados, max) {
  if (yo.rows.length >= max) fail_('Ya estás en tres árboles, que es el máximo.');
  invitados.forEach(function (c, i) {
    if (!c) return;
    if (!isMail_(c)) fail_('El correo de la posición ' + (i + 2) + ' no es válido.');
    if (c === yo.correo) fail_('Ese es tu correo. Aquí va el de otra persona.');
    if (rowsOf_(all, c).length >= MAX_ARBOLES) fail_('La persona de la posición ' + (i + 2) + ' ya está en tres árboles, que es el máximo. Puede sumarse a este cuando libere uno.');
  });
  if (invitados[0] && invitados[0] === invitados[1]) fail_('Los dos correos son iguales.');
}
// Planta una semilla con la persona en la posición 1. Devuelve el árbol nuevo.
function plantar_(trees, yo) {
  var id = nextTreeId_(trees);
  appendTree_(id, yo.correo);
  var s = sheet_();
  var row = Math.max(s.getLastRow(), 1) + 1;
  putRow_(s, HEAD, row, pad_(['1', 1, yo.activa.nombre, yo.correo, '', 'Aceptada', new Date(), new Date(), yo.activa.loQueImporta, id]), FORMATS[0]);
  escribirUbic_(row, perfilUbic_(yo.activa));
  return id;
}
function plantarArbol(token, correo2, correo3) {
  var invitados = [normMail_(correo2), normMail_(correo3)];
  var hecho = withLock_(function () {
    var all = readAll_(), trees = readTrees_();
    var yo = requireYo_(all, token);
    validarPlantar_(all, yo, invitados, MAX_ARBOLES);
    return plantar_(trees, yo);
  });
  var errores = [];
  invitados.forEach(function (c, i) {
    if (!c) return;
    try { invitar(token, hecho, String(i + 2), c); } catch (e) { errores.push('Posición ' + (i + 2) + ': ' + e.message); }
  });
  return { arbol: hecho, errores: errores };
}
// El tema lo acuerdan conversando las tres personas de la semilla; la posición 1 lo anota y lo puede modificar siempre.
// Todos los árboles tienen tema y lugar (el lugar puede ser un barrio, una ciudad, una región, un país o Todo el planeta).
function anotarTema(token, arbol, tema, lugar) {
  tema = clean_(tema, 60); lugar = clean_(lugar, 240); arbol = String(arbol || '');
  if (!tema) fail_('Falta el tema del árbol.');
  if (!lugar) fail_('Falta el lugar del árbol.');
  var aviso = withLock_(function () {
    var tree = treeById_(readTrees_(), arbol);
    if (!tree) fail_('No encontramos ese árbol.');
    var people = peopleOf_(readAll_(), arbol), me = requireMeActive_(people, token);
    if (me.pos !== '1') fail_('El tema lo anota quien está en la posición 1.');
    var otras = people.filter(function (p) { return p.estado === 'Aceptada' && (p.pos === '2' || p.pos === '3'); });
    if (!tree.acordado && otras.length < 2) fail_('El tema se puede anotar cuando entren las tres personas de la semilla.');
    if (tree.acordado && tree.tema === tema && tree.lugar === lugar) return null;
    var a = sheetArb_();
    putCells_(a, AHEAD, tree.row, 2, [tema, lugar, 'Tema acordado']);
    putCells_(a, AHEAD, tree.row, 7, ['', '', '', '']); // propuestas del mecanismo anterior
    a.getRange(tree.row, physCol_(a, AHEAD, 11)).setValue(new Date());
    novedad_({ arbol: arbol, nombre: me.nombre, correos: [me.correo], que: !tree.acordado ? 'anotó el tema: «' + tema + '»' : tree.tema !== tema ? 'cambió el tema: ahora es «' + tema + '»' : 'cambió el lugar: ahora es ' + lugar, pos: '1', todos: true, ir: '' });
    return { de: me.nombre, tema: tema, lugar: lugar, corrige: tree.acordado, antes: tree.tema, arbol: arbol, para: otras.map(function (p) { return p.correo; }) };
  });
  return { corregido: !!(aviso && aviso.corrige), igual: !aviso };
}

// ---------- escritura: aportes y el acuerdo del árbol ----------
// Principio (Virginia, 26 dic 2026): se conversa en la vida real y aquí queda la constancia, con los menos pasos posibles.
// Aporte: de una persona, opcional. Propuesta: de una tríada. Acuerdo: del árbol, uno solo. Cada cosa la escribe una de las tres personas que conversaron y la puede cambiar cualquiera de ellas.
// Las propuestas se reúnen de a tres hasta llegar a la semilla, que escribe el nuevo acuerdo. Al guardarlo con las tres sumadas, la app pregunta a todas las personas y,
// cuando respondieron todas, queda logrado. El silencio no cuenta como un sí y ninguna reserva lo frena.
// La pestaña "Escritos" guarda una fila por versión y no pisa las anteriores: ese es el historial. Se puede leer sin haber entrado, igual que la red (sin correos).
//   Aporte: Vigente, Quitado · Propuesta: Lista (enviada), Integrada (sumada), Anterior · Acuerdo: Próxima, En respuesta, Hecho, Anterior
//   Respuesta: De acuerdo, Reserva, Otro camino, Se fue, Hizo un fork, Anterior, Retirado · Liberar: Propuesta, Avisada, Liberada, Cancelada
var SHEET_ESC = 'Escritos';
var EHEAD = ['Id', 'Fecha', 'Árbol', 'Tipo', 'Posición o tríada', 'Versión', 'Nombre', 'Correo', 'Texto', 'Enlaces', 'Estado', 'Aceptaron (correos)', 'Fecha del acuerdo', 'Firmas', 'Alcance', 'Qué no se integró'];
var ECOLS = EHEAD.length;
var EFMT = ['@', 'dd/mm/yyyy', '@', '@', '@', '0', '@', '@', '@', '@', '@', '@', 'dd/mm/yyyy', '@', '0', '@'];
var TEXTO_MAX = 45000;  // una celda de la planilla admite 50.000 caracteres
var TEXTO_VISTA = 600;  // lo que viaja con el árbol; el resto se pide con "Leer más"
var ENLACES_MAX = 20;
var DIAS_RESPUESTA = 3; // después de estos días sin respuesta se avisa a la tríada; también es el plazo para decir que se sigue antes de liberar una posición
var WEB_ESCRITURA = 'principal'; // a qué página llevan los avisos automáticos de esta parte
var escCache_ = null;
function sheetEsc_(crear) {
  var ss = SpreadsheetApp.getActive(), s = ss.getSheetByName(SHEET_ESC);
  if (!s && crear) {
    s = ss.insertSheet(SHEET_ESC);
    headerStyle_(s.getRange(1, 1, 1, ECOLS).setValues([EHEAD]));
    s.setFrozenRows(1); s.setColumnWidth(7, 160); s.setColumnWidth(8, 200); s.setColumnWidth(9, 420); s.setColumnWidth(10, 260);
    s.hideColumns(1); s.hideColumns(14); // Id y Firmas son internas
  } else if (s && crear && s.getLastColumn() < ECOLS) headerStyle_(s.getRange(1, 15, 1, 2).setValues([[EHEAD[14], EHEAD[15]]]));
  return s;
}
// La planilla toma como fórmula lo que empieza con =, + o -: se guarda con una marca invisible adelante, que se saca al leer.
function celda_(t) { t = String(t || ''); return /^[=+\-@']/.test(t) ? '\u200B' + t : t; }
function sinMarca_(v) { return String(v == null ? '' : v).replace(/^\u200B/, ''); }
function json_(v, def) { try { return JSON.parse(v) || def; } catch (e) { return def; } }
function readEscTodo_() {
  if (escCache_) return escCache_;
  var s = sheetEsc_(), n = s ? s.getLastRow() - 1 : 0;
  escCache_ = n < 1 ? [] : readTable_(s, EHEAD, n).map(function (r, i) {
    return { row: i + 2, id: String(r[0]), fecha: dateMs_(r[1]), fechaTxt: fmtDate_(r[1]), arbol: String(r[2]), tipo: String(r[3]), clave: String(r[4]) === 'semilla' ? '' : String(r[4]),
      v: Number(r[5]) || 1, nombre: sinMarca_(r[6]), correo: normMail_(r[7]), texto: sinMarca_(r[8]), enlaces: json_(r[9], []), estado: String(r[10]),
      aceptaron: String(r[11] || '').split(',').map(normMail_).filter(Boolean), fa: dateMs_(r[12]), faTxt: fmtDate_(r[12]), datos: json_(r[13], {}), alc: Number(r[14]) || 0, noInt: sinMarca_(r[15]) };
  }).filter(function (x) { return x.id; });
  escCache_.forEach(function (x) { if (x.tipo === 'Propuesta' && x.estado === 'Propuesto') x.estado = 'Lista'; }); // así las dejaba la versión anterior: ya no hace falta aceptarlas
  return escCache_;
}
function readEsc_(arbol) { return readEscTodo_().filter(function (x) { return x.arbol === arbol; }); }
function appendEsc_(x) {
  var s = sheetEsc_(true), id = newToken_().slice(0, 16);
  putRow_(s, EHEAD, Math.max(s.getLastRow(), 1) + 1, [id, new Date(), x.arbol, x.tipo, x.clave || 'semilla', x.v || 1, celda_(x.nombre), x.correo, celda_(x.texto),
    x.enlaces && x.enlaces.length ? JSON.stringify(x.enlaces) : '', x.estado, (x.aceptaron || []).join(', '), '', x.datos ? JSON.stringify(x.datos) : '', x.alc || '', celda_(x.noInt)], EFMT);
  escCache_ = null;
  return id;
}
function setEsc_(x, i, val) { var s = sheetEsc_(true); s.getRange(x.row, physCol_(s, EHEAD, i)).setValue(val); escCache_ = null; }
// Texto con sus renglones; a diferencia de clean_, no se recorta sin avisar.
function textoLargo_(t, que, opcional) {
  t = String(t == null ? '' : t).replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000B-\u001F\u007F\u200B]/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
  if (!t && !opcional) fail_('Falta el texto' + (que ? ' ' + que : '') + '.');
  if (t.length > TEXTO_MAX) fail_('El texto es demasiado largo para guardarlo aquí. Se puede dejar un resumen y sumar el enlace al documento completo.');
  return t;
}
function cleanEnlaces_(l) {
  var out = (Array.isArray(l) ? l : []).map(function (e) {
    var url = String((e && e.url) || '').trim(), titulo = clean_(e && e.titulo, 120);
    if (!url && !titulo) return null;
    if (!url) fail_('Falta la dirección del enlace «' + titulo + '».');
    if (!/^[a-z][a-z0-9+.\-]*:/i.test(url)) url = 'https://' + url;
    if (url.length > 1000 || !/^https?:\/\/[^\s<>"'\\]+\.[^\s<>"'\\]+$/i.test(url)) fail_('Hay un enlace que no parece una dirección web: ' + url.slice(0, 80));
    return { titulo: titulo, url: url };
  }).filter(Boolean);
  if (out.length > ENLACES_MAX) fail_('Se pueden sumar hasta ' + ENLACES_MAX + ' enlaces.');
  if (JSON.stringify(out).length > TEXTO_MAX) fail_('Los enlaces son demasiado largos.');
  return out;
}
function slotsOf_(base) { return base ? [base + '.1', base + '.2', base + '.3'] : SEMILLA.slice(); }
// Las personas aceptadas de una tríada.
function miembros_(map, base) { return slotsOf_(base).map(function (s) { return occupant_(map, s); }).filter(function (o) { return o && o.estado === 'Aceptada'; }); }
function juntarNombres_(ps) { var l = ps.map(function (p) { return vis_(p).split(' ')[0]; }).filter(Boolean), u = l.pop() || ''; return l.length ? l.join(', ') + (/^h?i(?![aeou])/i.test(u) ? ' e ' : ' y ') + u : u; }
function alcanceTriada_(base) { return base ? depth_(base) + 1 : 1; }
// Cada aporte es para el primer acuerdo sin lograr en el que participa quien lo escribe. Las filas que no lo dicen se ubican por su fecha.
function alturaAporte_(x, esc) {
  if (x.datos.alt) return x.datos.alt;
  var n = esc.reduce(function (m, e) { return e.tipo === 'Acuerdo' && e.estado === 'Hecho' && e.fa && e.fa <= x.fecha ? Math.max(m, e.alc) : m; }, 0);
  return Math.max(depth_(x.clave), n + 1);
}
// Cada persona puede tener varios aportes (datos.s). Las filas anteriores sin esa marca eran versiones de un solo aporte: cuenta la última.
// filasAportes_: por correo, los aportes de cada persona (también los borrados o quitados), el más nuevo primero.
function filasAportes_(esc) {
  var m = {};
  esc.forEach(function (x) { if (x.tipo === 'Aporte') (m[x.correo] = m[x.correo] || []).push(x); });
  Object.keys(m).forEach(function (c) {
    var viejo = false;
    m[c] = m[c].sort(function (a, b) { return b.v - a.v; }).filter(function (x) { if (x.datos.s) return true; if (viejo) return false; viejo = true; return true; });
  });
  return m;
}
// El aporte vigente más nuevo de cada persona.
function aportesPorCorreo_(esc) { var f = filasAportes_(esc), m = {}; Object.keys(f).forEach(function (c) { var v = f[c].filter(function (x) { return x.estado !== 'Quitado'; })[0]; if (v) m[c] = v; }); return m; }
var MANTENER = 'Mantener el acuerdo.'; // lo que propone una tríada que no quiere cambiar nada
// En qué está el acuerdo: el vigente, su alcance, la próxima versión (en trabajo o esperando respuestas) y el alcance que se está pensando.
function acuerdoDe_(esc) {
  var r = { hecho: null, prox: null, n: 0 };
  esc.forEach(function (x) {
    if (x.tipo !== 'Acuerdo') return;
    r.n = Math.max(r.n, x.v);
    if (x.estado === 'Hecho' && (!r.hecho || x.v > r.hecho.v)) r.hecho = x;
    if ((x.estado === 'Próxima' || x.estado === 'En respuesta') && (!r.prox || x.v > r.prox.v)) r.prox = x;
  });
  r.alcance = r.hecho ? r.hecho.alc : 0; r.ronda = r.alcance + 1;
  r.pide = !!r.prox && r.prox.estado === 'En respuesta';
  return r;
}
// La propuesta de una tríada en un alcance (sin alcance: la más reciente).
function propuestaDe_(esc, base, alc) {
  var r = null;
  esc.forEach(function (x) { if (x.tipo === 'Propuesta' && x.clave === base && (!alc || x.alc === alc) && /^(Lista|Integrada)$/.test(x.estado) && (!r || x.v > r.v)) r = x; });
  return r;
}
function enviada_(p) { return !!p && (p.estado === 'Lista' || p.estado === 'Integrada'); }
function ultimaVersion_(esc, tipo, clave) { return esc.reduce(function (m, x) { return x.tipo === tipo && (tipo === 'Acuerdo' || x.clave === clave) ? Math.max(m, x.v) : m; }, 0); }
function caminoPendiente_(esc, correo) { return esc.filter(function (x) { return x.tipo === 'Respuesta' && x.estado === 'Otro camino' && x.correo === correo; })[0] || null; }
function respuestaDe_(esc, acId, correo) { return esc.filter(function (x) { return x.tipo === 'Respuesta' && x.correo === correo && x.datos.a === acId && (x.estado === 'De acuerdo' || x.estado === 'Reserva'); }).sort(function (a, b) { return (a.estado === 'Reserva') - (b.estado === 'Reserva'); }).pop() || null; }
// Quiénes faltan responder: todas las personas hasta el alcance de la versión. Quien toma otro camino falta hasta que sale o se queda.
function faltanResponder_(people, esc, ac) {
  if (!ac.pide) return [];
  return people.filter(function (p) { return p.estado === 'Aceptada' && p.alcance <= ac.prox.alc && (!respuestaDe_(esc, ac.prox.id, p.correo) || caminoPendiente_(esc, p.correo)); });
}
// Si ya respondieron todas las personas, la próxima versión pasa a ser el acuerdo.
function revisarAcuerdo_(arbol) {
  var people = peopleOf_(readAll_(), arbol), esc = readEsc_(arbol), ac = acuerdoDe_(esc);
  if (!ac.pide || !people.some(function (p) { return p.estado === 'Aceptada'; })) return false;
  if (ac.prox.alc === 1 && miembros_(index_(people), '').length < 3) return false;
  if (faltanResponder_(people, esc, ac).length) return false;
  var rs = people.filter(function (p) { return p.estado === 'Aceptada' && p.alcance <= ac.prox.alc; }).map(function (p) { return respuestaDe_(esc, ac.prox.id, p.correo); });
  var d = ac.prox.datos; d.si = rs.filter(function (r) { return r.estado === 'De acuerdo'; }).length; d.reservas = rs.length - d.si;
  setEsc_(ac.prox, 14, JSON.stringify(d)); setEsc_(ac.prox, 13, new Date()); setEsc_(ac.prox, 11, 'Hecho');
  novedad_({ arbol: arbol, que: 'El acuerdo de la altura ' + ac.prox.alc + ' está logrado', todos: true, ir: 'acuerdo' });
  return true;
}
// Quién escribe: una sola persona por tríada, que eligen entre las tres y se vuelve a elegir en cada acuerdo.
// base '' es la semilla (A1 T1), que escribe el acuerdo. Cada elección es una fila «Elige» en Escritos.
// Sin elección, si ya hay un texto guardado, quien escribe es quien lo escribió. Si la persona deja la tríada, se elige de nuevo.
// Una tríada que todavía no llegó a su turno elige para la primera propuesta que le toque.
function rondaEsc_(ac, base) { return Math.max(ac.ronda, base ? alcanceTriada_(base) : 1); }
function eleccionDe_(esc, ac, base) { var r = rondaEsc_(ac, base); return esc.filter(function (x) { return x.tipo === 'Elige' && x.clave === base && x.alc === r && x.estado === 'Vigente'; }).pop() || null; }
function escritor_(esc, ac, map, base) {
  var el = eleccionDe_(esc, ac, base), x = el;
  if (!x) x = base ? propuestaDe_(esc, base, ac.ronda) : (ac.prox && ac.prox.alc === ac.ronda ? ac.prox : null);
  return x ? miembros_(map, base).filter(function (p) { return p.correo === x.correo; })[0] || null : null;
}
function anotarEscritor_(a, base, p) {
  var el = eleccionDe_(a.esc, a.ac, base);
  if (el && el.correo === p.correo) return;
  if (el) setEsc_(el, 11, 'Anterior');
  appendEsc_({ arbol: a.arbol, tipo: 'Elige', clave: base, nombre: p.nombre, correo: p.correo, estado: 'Vigente', alc: rondaEsc_(a.ac, base) });
}
// Quien guarda un texto tiene que ser quien escribe (o todavía no haber nadie elegido).
function soloEscribe_(a, base) {
  var w = escritor_(a.esc, a.ac, a.map, base);
  if (w && w.correo !== a.me.correo) fail_((base ? 'La propuesta la escribe ' : 'El acuerdo lo escribe ') + vis_(w) + '. Cualquiera de las tres personas puede cambiar quién escribe.');
}
function elegirEscribe(token, arbol, base, pos) {
  arbol = String(arbol || ''); base = String(base || ''); pos = String(pos || '');
  if (base && !/^[1-3](\.[1-3])*$/.test(base)) fail_('No encontramos esa tríada.');
  return withLock_(function () {
    var a = arbolParaEscribir_(token, arbol), ms = miembros_(a.map, base), R = a.ac.ronda;
    if (!ms.some(function (p) { return p.pos === a.me.pos; })) fail_('Quién escribe lo eligen las tres personas de la tríada.');
    if (ms.length < 3) fail_('Se puede elegir cuando la tríada esté completa.');
    var e = ms.filter(function (p) { return p.pos === pos; })[0];
    if (!e) fail_('No encontramos a esa persona en la tríada.');
    var ant = base ? propuestaDe_(a.esc, base, R) : null;
    if (ant && ant.estado === 'Integrada') fail_('Esta propuesta ya se sumó.');
    anotarEscritor_(a, base, e);
    cancelarLiberar_(a.esc, a.me.correo);
    return true;
  });
}
function vistaTexto_(x) { return { id: x.id, t: x.texto.slice(0, TEXTO_VISTA), mas: x.texto.length > TEXTO_VISTA, enlaces: x.enlaces, fecha: x.fechaTxt, noInt: x.noInt }; }
// Lo escrito en un árbol, para mostrarlo (sin correos).
function escritosState_(arbol, people, me, trees) {
  var esc = readEsc_(arbol), map = index_(people), ac = acuerdoDe_(esc), out = { aportes: {}, idos: [], alcance: ac.alcance, ronda: ac.ronda, versiones: ac.n, propuestas: {}, reservas: [], caminos: [], liberar: [], escribe: {} };
  var act = {}; people.forEach(function (p) { if (p.estado === 'Aceptada') act[p.correo] = p; });
  var yo = me && me.estado === 'Aceptada' ? me : null, nom = function (x) { return act[x.correo] ? vis_(act[x.correo]) : x.nombre; };
  var ap = aportesPorCorreo_(esc), filas = filasAportes_(esc);
  Object.keys(filas).forEach(function (c) {
    var p = act[c], vig = ap[c], l = filas[c].filter(function (x) { return x.estado !== 'Quitado' || x.datos.borrado; }).map(function (x) {
      if (x.estado === 'Quitado') return { id: x.id, borrado: fmtDate_(new Date(x.datos.borrado)), alt: alturaAporte_(x, esc) };
      var o = vistaTexto_(x), mod = x.datos.mod || (!x.datos.s && x.v > 1 ? x.fecha : 0);
      if (mod) o.modificado = fmtDate_(new Date(mod));
      if (!x.datos.s && x.v > 1) o.fecha = '';
      o.alt = alturaAporte_(x, esc);
      o.cambio = !!(ac.hecho && mod > ac.hecho.fa && p && p.alcance <= ac.alcance);
      return o;
    });
    if (!vig) { if (p && (l.length || filas[c].length)) out.aportes[p.pos] = { quitado: true, lista: l }; return; }
    var o = {}, primero = l.filter(function (e) { return !e.borrado; })[0]; Object.keys(primero).forEach(function (k) { o[k] = primero[k]; }); o.lista = l;
    if (p) out.aportes[p.pos] = o; else { o.pos = vig.clave; o.nombre = vig.nombre; out.idos.push(o); }
  });
  if (ac.hecho) { out.hecho = vistaTexto_(ac.hecho); out.hecho.fecha = ac.hecho.faTxt; out.hecho.alcance = ac.alcance; out.hecho.si = ac.hecho.datos.si || 0; out.hecho.reservas = ac.hecho.datos.reservas || 0; out.hecho.de = ac.hecho.datos.de || []; out.hecho.escrito = ac.hecho.fechaTxt; out.hecho.nombre = nom(ac.hecho); out.hecho.mio = !!(yo && yo.correo === ac.hecho.correo); }
  var faltan = faltanResponder_(people, esc, ac);
  if (ac.prox) {
    var x = ac.prox, mia = yo ? respuestaDe_(esc, x.id, yo.correo) : null;
    var base = miembros_(map, ''), enBase = !!(yo && base.some(function (p) { return p.pos === yo.pos; })), escribeAc = escritor_(esc, ac, map, '');
    out.prox = vistaTexto_(x); out.prox.mio = !!(yo && yo.correo === x.correo); out.prox.puedeMod = enBase && (!escribeAc || escribeAc.pos === yo.pos);
    out.prox.nombre = nom(x); out.prox.alcance = x.alc; out.prox.pide = ac.pide; out.prox.de = x.datos.de || [];
    if (ac.pide) {
      out.prox.total = people.filter(function (p) { return p.estado === 'Aceptada' && p.alcance <= x.alc; }).length;
      out.prox.faltan = faltan.map(function (p) { return { pos: p.pos, nombre: vis_(p), camino: !!caminoPendiente_(esc, p.correo) }; });
      out.prox.respondo = !!(yo && depth_(yo.pos) <= x.alc); out.prox.mia = mia ? (mia.estado === 'Reserva' ? 'reserva' : 'si') : '';
      // Quien escribió no responde: no se cuenta ni entre quienes respondieron ni entre quienes faltan.
      out.prox.total = people.filter(function (p) { return p.estado === 'Aceptada' && p.alcance <= x.alc && p.correo !== x.correo; }).length;
      out.prox.faltan = out.prox.faltan.filter(function (f) { return !act[x.correo] || f.pos !== act[x.correo].pos; });
    }
  }
  esc.forEach(function (x) { if (x.tipo === 'Propuesta') out.propuestas[x.clave] = 1; });
  Object.keys(out.propuestas).forEach(function (b) {
    var x = propuestaDe_(esc, b); if (!x) { delete out.propuestas[b]; return; }
    var r = vistaTexto_(x), sumada = x.estado === 'Integrada';
    r.estado = x.estado; r.alcance = x.alc; r.actual = x.alc === ac.ronda; r.nombre = nom(x); r.versiones = x.v; r.mia = !!(yo && yo.correo === x.correo); r.mantiene = !!x.datos.mantiene;
    var w = escritor_(esc, ac, map, b);
    r.puedeMod = !!(yo && !sumada && r.actual && miembros_(map, b).some(function (p) { return p.pos === yo.pos; }) && (!w || w.pos === yo.pos));
    out.propuestas[b] = r;
  });
  // Quién escribe, por tríada ('' es el acuerdo).
  [''].concat(Object.keys(out.propuestas), esc.filter(function (x) { return x.tipo === 'Elige'; }).map(function (x) { return x.clave; })).forEach(function (b) {
    var w = escritor_(esc, ac, map, b); if (w) out.escribe[b] = w.pos;
  });
  esc.forEach(function (x) {
    if (x.tipo === 'Respuesta' && x.datos.borrada) { out.reservas.unshift({ id: x.id, nombre: nom(x), pos: act[x.correo] ? act[x.correo].pos : '', mio: !!(yo && yo.correo === x.correo), alcance: x.alc, borrada: fmtDate_(new Date(x.datos.borrada)) }); return; }
    if (x.tipo !== 'Respuesta' || !/^(Reserva|Otro camino|Se fue|Hizo un fork)$/.test(x.estado)) return;
    var r = vistaTexto_(x); r.nombre = nom(x); r.pos = act[x.correo] ? act[x.correo].pos : ''; r.alcance = x.alc; r.ido = !act[x.correo]; r.mio = !!(yo && yo.correo === x.correo);
    if (x.estado === 'Reserva') { if (x.datos.mod) r.modificada = fmtDate_(new Date(x.datos.mod)); out.reservas.unshift(r); return; }
    r.pendiente = x.estado === 'Otro camino';
    if (r.pendiente && r.mio) out.miCamino = r.id;
    if (x.datos.fork && treeById_(trees, x.datos.fork)) r.fork = x.datos.fork;
    out.caminos.unshift(r);
  });
  // Liberar la posición de alguien que no responde: lo ven las otras dos personas de su tríada y la propia persona.
  if (yo) {
    var viejo = ac.pide && Date.now() - (ac.prox.datos.pedido || Date.now()) >= DIAS_RESPUESTA * 864e5;
    people.forEach(function (p) {
      if (p.estado !== 'Aceptada') return;
      var l = liberarDe_(esc, p.correo), otras = companierasDe_(map, p.pos);
      if (p.correo === yo.correo) { if (l && l.estado === 'Avisada') out.miLugar = fmtDate_(new Date(l.fa + DIAS_RESPUESTA * 864e5)); return; }
      if (!otras.some(function (o) { return o.pos === yo.pos; }) || otras.length < 2) return;
      if (l) out.liberar.push({ pos: p.pos, nombre: vis_(p), estado: l.estado, mio: l.aceptaron.indexOf(yo.correo) >= 0, hasta: l.fa ? fmtDate_(new Date(l.fa + DIAS_RESPUESTA * 864e5)) : '' });
      else if (viejo && faltan.some(function (f) { return f.pos === p.pos; }) && !caminoPendiente_(esc, p.correo)) out.liberar.push({ pos: p.pos, nombre: vis_(p), estado: '' });
    });
  }
  return out;
}
// El texto completo y su historial. Lo puede pedir cualquiera, como la red.
function verEscrito(arbol, id) {
  var esc = readEsc_(String(arbol || '')), x = esc.filter(function (e) { return e.id === String(id || '') && e.tipo !== 'Liberar' && e.tipo !== 'Elige'; })[0];
  if (!x || x.estado === 'Quitado') fail_('No encontramos ese texto.');
  // Los aportes y las reservas no tienen historial: lo que se modifica o se borra no queda.
  var vs = x.tipo === 'Respuesta' || x.tipo === 'Aporte' ? [x] : esc.filter(function (e) { return e.tipo === x.tipo && (x.tipo === 'Acuerdo' || e.clave === x.clave) && e.estado !== 'Quitado'; });
  return vs.sort(function (a, b) { return b.v - a.v; }).map(function (e) {
    return { id: e.id, v: e.v, fecha: e.fechaTxt, nombre: e.nombre, texto: e.texto, enlaces: e.enlaces, noInt: e.noInt, alcance: e.alc, estado: e.tipo === 'Aporte' ? '' : e.estado, acordado: e.faTxt };
  });
}
function arbolParaEscribir_(token, arbol) {
  var tree = treeById_(readTrees_(), arbol);
  if (!tree) fail_('No encontramos ese árbol.');
  var people = peopleOf_(readAll_(), arbol), me = requireMeActive_(people, token);
  if (!tree.acordado) fail_('Se puede escribir cuando el árbol tenga tema.');
  var esc = readEsc_(arbol);
  return { arbol: arbol, tree: tree, people: people, me: me, map: index_(people), esc: esc, ac: acuerdoDe_(esc) };
}
function mismoTexto_(x, texto, enlaces, noInt) { return !!x && x.texto === texto && JSON.stringify(x.enlaces) === JSON.stringify(enlaces) && (x.noInt || '') === (noInt || ''); }
function correosDe_(ps, menos) { return ps.map(function (p) { return p.correo; }).filter(function (c, i, l) { return c && c !== menos && l.indexOf(c) === i; }); }
// Correos de esta parte: se mandan después de guardar, y si uno falla no frena a los demás.
function avisarEsc_(para, asunto, lineas, boton, arbol, siempre) { para.forEach(function (c) { try { if (siempre) sendMail_(c, asunto, lineas, boton, accessLink_(c, 0, arbol)); else sendAviso_(c, asunto, lineas, boton, function () { return accessLink_(c, 0, arbol); }); } catch (e) {} }); }

// Sin id suma un aporte nuevo; con id modifica uno propio.
function guardarAporte(token, arbol, texto, enlaces, id) {
  arbol = String(arbol || ''); id = String(id || ''); texto = textoLargo_(texto, 'del aporte'); enlaces = cleanEnlaces_(enlaces);
  var r = withLock_(function () {
    var a = arbolParaEscribir_(token, arbol), filas = filasAportes_(a.esc)[a.me.correo] || [], vig = filas.filter(function (x) { return x.estado !== 'Quitado'; });
    var despues = a.me.alcance <= a.ac.alcance ? ' después del acuerdo' : '';
    if (id) {
      var x = vig.filter(function (e) { return e.id === id; })[0];
      if (!x) fail_('No encontramos ese aporte.');
      if (mismoTexto_(x, texto, enlaces)) return { igual: true };
      if (alturaAporte_(x, a.esc) < a.ac.ronda) fail_('El acuerdo para el que se escribió ese aporte ya se logró: no se modifica. Se puede escribir uno para el acuerdo de la altura ' + Math.max(a.ac.ronda, a.me.alcance) + '.');
      var d = x.datos; d.mod = Date.now();
      setEsc_(x, 9, celda_(texto)); setEsc_(x, 10, enlaces.length ? JSON.stringify(enlaces) : ''); setEsc_(x, 14, JSON.stringify(d));
      borrarVersionesViejas_(a.esc, x);
      cancelarLiberar_(a.esc, a.me.correo);
      novedad_({ arbol: arbol, nombre: a.me.nombre, correos: [a.me.correo], que: 'modificó su aporte' + despues, pos: a.me.pos, ir: 'p:' + a.me.pos });
      return {};
    }
    var alt = Math.max(a.ac.ronda, a.me.alcance);
    if (vig.length && alturaAporte_(vig[0], a.esc) === alt && mismoTexto_(vig[0], texto, enlaces)) return { igual: true };
    var v = a.esc.reduce(function (m, e) { return e.tipo === 'Aporte' && e.correo === a.me.correo ? Math.max(m, e.v) : m; }, 0) + 1;
    appendEsc_({ arbol: arbol, tipo: 'Aporte', clave: a.me.pos, v: v, nombre: a.me.nombre, correo: a.me.correo, texto: texto, enlaces: enlaces, estado: 'Vigente', datos: { s: 1, alt: alt } });
    cancelarLiberar_(a.esc, a.me.correo);
    novedad_({ arbol: arbol, nombre: a.me.nombre, correos: [a.me.correo], que: vig.length ? 'sumó un aporte' : 'escribió su aporte', pos: a.me.pos, ir: 'p:' + a.me.pos });
    return { de: a.me.nombre, dePos: a.me.pos, tema: a.tree.tema, para: escribieronLoModificable_(a) };
  });
  if (r.para && r.para.length) avisarEsc_(r.para, r.de + ' sumó un aporte · «' + r.tema + '»', [escHtml_(conCod_(r.de, r.dePos)) + ' sumó un aporte en el árbol «' + escHtml_(r.tema) + '». Lo que escribiste todavía se puede modificar.'], 'Leer el aporte', arbol);
  return { igual: !!r.igual };
}
// Quienes escribieron un texto que todavía se puede modificar y que este aporte puede enriquecer.
function escribieronLoModificable_(a) {
  var R = a.ac.ronda, out = [];
  if (a.ac.prox) out.push(a.ac.prox.correo);
  basesDe_(a.me.pos, R).forEach(function (b) {
    if (alcanceTriada_(b) < 2) return;
    var p = propuestaDe_(a.esc, b, R);
    if (p && p.correo && p.estado === 'Lista') out.push(p.correo);
  });
  var activos = correosDe_(a.people.filter(function (p) { return p.estado === 'Aceptada'; }), a.me.correo);
  return out.filter(function (c, i) { return activos.indexOf(c) >= 0 && out.indexOf(c) === i; });
}
// Las filas viejas sin marca eran versiones de ese aporte: al modificarlo o borrarlo, su texto tampoco queda.
function borrarVersionesViejas_(esc, x) {
  if (x.datos.s) return;
  esc.forEach(function (e) { if (e.tipo === 'Aporte' && e.correo === x.correo && !e.datos.s && e.id !== x.id) { setEsc_(e, 9, ''); setEsc_(e, 10, ''); } });
}
function borrarAporte(token, arbol, id) {
  arbol = String(arbol || ''); id = String(id || '');
  return withLock_(function () {
    var a = arbolParaEscribir_(token, arbol), x = (filasAportes_(a.esc)[a.me.correo] || []).filter(function (e) { return e.id === id && e.estado !== 'Quitado'; })[0];
    if (!x) fail_('No encontramos ese aporte.');
    var d = x.datos; d.borrado = Date.now();
    setEsc_(x, 9, ''); setEsc_(x, 10, ''); setEsc_(x, 14, JSON.stringify(d)); setEsc_(x, 11, 'Quitado');
    borrarVersionesViejas_(a.esc, x);
    cancelarLiberar_(a.esc, a.me.correo);
    novedad_({ arbol: arbol, nombre: a.me.nombre, correos: [a.me.correo], que: 'borró un aporte', pos: a.me.pos, ir: 'p:' + a.me.pos });
    return true;
  });
}
function reservaPropia_(a, id) {
  var x = a.esc.filter(function (e) { return e.id === String(id || '') && e.tipo === 'Respuesta' && e.estado === 'Reserva' && e.correo === a.me.correo; })[0];
  if (!x) fail_('No encontramos esa reserva.');
  return x;
}
function modificarReserva(token, arbol, id, texto) {
  arbol = String(arbol || ''); texto = textoLargo_(texto, 'de la reserva');
  return withLock_(function () {
    var a = arbolParaEscribir_(token, arbol), x = reservaPropia_(a, id);
    if (x.texto === texto) return { igual: true };
    var d = x.datos; d.mod = Date.now();
    setEsc_(x, 9, celda_(texto)); setEsc_(x, 14, JSON.stringify(d));
    cancelarLiberar_(a.esc, a.me.correo);
    return { igual: false };
  });
}
function vaciarReserva_(x, estado) {
  var d = x.datos; d.borrada = Date.now();
  setEsc_(x, 9, ''); setEsc_(x, 10, ''); setEsc_(x, 14, JSON.stringify(d)); setEsc_(x, 11, estado);
}
// Borrar la última reserva es pasar a estar de acuerdo, también si el acuerdo ya está hecho: cambia su recuento.
function borrarReserva(token, arbol, id) {
  arbol = String(arbol || '');
  return withLock_(function () {
    var a = arbolParaEscribir_(token, arbol), x = reservaPropia_(a, id);
    var mias = a.esc.filter(function (e) { return e.tipo === 'Respuesta' && e.correo === a.me.correo; });
    var quedan = mias.some(function (e) { return e !== x && e.estado === 'Reserva'; });
    vaciarReserva_(x, quedan ? 'Borrada' : 'De acuerdo');
    var ac = acuerdoDe_(a.esc).hecho;
    if (!quedan && ac && mias.some(function (e) { return e.datos.a === ac.id && (e === x || e.datos.borrada); })) {
      var n = ac.datos; n.paso = n.paso || [];
      if (n.reservas > 0 && n.paso.indexOf(a.me.pos) < 0) { n.reservas--; n.si = (n.si || 0) + 1; n.paso.push(a.me.pos); setEsc_(ac, 14, JSON.stringify(n)); }
    }
    cancelarLiberar_(a.esc, a.me.correo);
    novedad_({ arbol: arbol, nombre: a.me.nombre, correos: [a.me.correo], que: quedan ? 'borró una reserva' : 'borró su reserva y está de acuerdo', pos: a.me.pos, todos: true, ir: 'acuerdo' });
    return true;
  });
}
// La propuesta de una tríada: lo que conversaron sus tres personas o, si hay alcances más afuera, las tres propuestas que recibe reunidas en una.
// La escribe una y queda enviada; la puede cambiar cualquiera de las tres hasta que se suma.
// desde: la versión que la persona tenía a la vista, para no pisar lo que otra guardó mientras tanto.
function guardarPropuesta(token, arbol, base, texto, enlaces, noInt, desde) {
  return enviarPropuesta_(token, arbol, base, textoLargo_(texto, 'de la propuesta'), cleanEnlaces_(enlaces), textoLargo_(noInt, '', true), desde, false);
}
// La tríada conversó y no quiere cambiar nada.
function mantenerAcuerdo(token, arbol, base, desde) { return enviarPropuesta_(token, arbol, base, MANTENER, [], '', desde, true); }
function enviarPropuesta_(token, arbol, base, texto, enlaces, noInt, desde, mantiene) {
  arbol = String(arbol || ''); base = String(base || ''); desde = String(desde || '');
  if (!/^[1-3](\.[1-3])*$/.test(base)) fail_('No encontramos esa tríada.');
  var r = withLock_(function () {
    var a = arbolParaEscribir_(token, arbol), ms = miembros_(a.map, base), k = alcanceTriada_(base), R = a.ac.ronda, reune = [];
    if (!ms.some(function (p) { return p.pos === a.me.pos; })) fail_('La propuesta la escriben las personas de la tríada.');
    if (k > R) fail_('La propuesta se escribe cuando estén todas las respuestas al acuerdo' + (k > 2 ? ' de la altura ' + (k - 1) : '') + '.');
    if (ms.length < 3) fail_('La propuesta se puede escribir cuando la tríada esté completa.');
    if (k === R) noInt = '';
    else {
      reune = slotsOf_(base).map(function (s) { return propuestaDe_(a.esc, s, R); });
      if (!reune.every(enviada_)) fail_('La propuesta se puede escribir cuando lleguen las tres propuestas.');
      if (mantiene && !reune.every(function (p) { return p.datos.mantiene; })) fail_('Alguna de las tres propuestas suma algo: hace falta reunirlas.');
    }
    var ant = propuestaDe_(a.esc, base, R);
    if (ant && ant.estado === 'Integrada') fail_('Esta propuesta ya se sumó. Se puede conversar con ' + juntarNombres_(miembros_(a.map, parent_(base))) + ' para cambiar ' + (k === 2 ? 'el acuerdo' : 'su propuesta') + '.');
    if ((ant ? ant.id : '') !== desde) fail_('Mientras tanto se guardó otra versión de esta propuesta. Lo que escribiste no se perdió: conviene mirar la nueva antes de guardar.');
    soloEscribe_(a, base);
    anotarEscritor_(a, base, a.me);
    if (mismoTexto_(ant, texto, enlaces, noInt)) return { igual: true };
    if (ant) setEsc_(ant, 11, 'Anterior');
    appendEsc_({ arbol: arbol, tipo: 'Propuesta', clave: base, v: ultimaVersion_(a.esc, 'Propuesta', base) + 1, nombre: a.me.nombre, correo: a.me.correo, texto: texto, enlaces: enlaces, noInt: noInt, estado: 'Lista', alc: R, datos: mantiene ? { mantiene: 1 } : null });
    reune.forEach(function (p) { if (p.estado !== 'Integrada') setEsc_(p, 11, 'Integrada'); });
    cancelarLiberar_(a.esc, a.me.correo);
    var suyas = correosDe_(ms), que = (ant ? 'modificó' : 'escribió') + ' la propuesta de su tríada ' + codTri_(base);
    novedad_({ arbol: arbol, nombre: a.me.nombre, correos: [a.me.correo], que: que, pos: base, todos: k === 2, ir: 't:' + base });
    return { de: a.me.nombre, dePos: a.me.pos, altura: R, tema: a.tree.tema, que: que, quienes: codTri_(base) + ' · ' + juntarNombres_(ms), triada: correosDe_(ms, a.me.correo),
      recibe: ant ? [] : correosDe_(miembros_(a.map, parent_(base))).filter(function (c) { return suyas.indexOf(c) < 0; }) };
  });
  if (r.igual) return { igual: true };
  avisarEsc_(r.triada, r.de + ' ' + r.que + ' · «' + r.tema + '»', [escHtml_(conCod_(r.de, r.dePos)) + ' ' + r.que + ' en el árbol «' + escHtml_(r.tema) + '». Se puede modificar hasta que se sume al acuerdo.'], 'Ver la propuesta', arbol);
  avisarEsc_(r.recibe, 'Llegó una propuesta para enriquecer el acuerdo · «' + r.tema + '»', ['Llegó la propuesta de ' + escHtml_(r.quienes) + ' para el acuerdo de la altura ' + r.altura + ' del árbol «' + escHtml_(r.tema) + '».'], 'Ver la propuesta', arbol);
  return { igual: false };
}
// La semilla escribe el primer acuerdo y, después, el nuevo acuerdo de cada alcance. integra: las propuestas que se suman al guardarlo.
// Al guardar el primero, o uno que ya tiene sumadas las propuestas de las tres tríadas, la app pregunta a todas las personas.
// Mientras no esté logrado lo puede cambiar cualquiera de la semilla; como es otra versión, se responde de nuevo.
function guardarAcuerdo(token, arbol, texto, enlaces, noInt, integra, desde) {
  arbol = String(arbol || ''); desde = String(desde || ''); integra = (Array.isArray(integra) ? integra : []).map(String);
  texto = textoLargo_(texto, 'del acuerdo'); enlaces = cleanEnlaces_(enlaces); noInt = textoLargo_(noInt, '', true);
  var r = withLock_(function () {
    var a = arbolParaEscribir_(token, arbol), ms = miembros_(a.map, ''), R = a.ac.ronda, ult = a.ac.prox || a.ac.hecho, cambia = a.ac.pide;
    if (!ms.some(function (p) { return p.pos === a.me.pos; })) fail_('El acuerdo lo escriben las tres primeras personas.');
    soloEscribe_(a, '');
    if (R === 1) {
      if (ms.length < 3) fail_('El acuerdo se puede escribir cuando estén las tres primeras personas.');
      noInt = ''; integra = [];
    }
    if ((ult ? ult.id : '') !== desde) fail_('Mientras tanto se guardó otra versión del acuerdo. Lo que escribiste no se perdió: conviene mirar la nueva antes de guardar.');
    var props = SEMILLA.map(function (b) { return propuestaDe_(a.esc, b, R); });
    if (R > 1) {
      if (!props.every(enviada_)) fail_('El acuerdo de la altura ' + R + ' se escribe cuando lleguen las tres propuestas.');
      if (props.some(function (p) { return p.estado === 'Lista' && integra.indexOf(p.id) < 0; })) fail_('Mientras tanto se modificó una propuesta: conviene leerla antes de guardar.');
    }
    var nuevas = props.filter(function (p) { return p && p.estado === 'Lista' && integra.indexOf(p.id) >= 0; });
    var pide = true;
    anotarEscritor_(a, '', a.me);
    if (!nuevas.length && mismoTexto_(ult, texto, enlaces, noInt) && (cambia || !pide)) return { igual: true };
    var de = (a.ac.prox && R > 1 ? a.ac.prox.datos.de || [] : []).concat(nuevas.map(function (p) { return juntarNombres_(miembros_(a.map, p.clave)); }));
    if (a.ac.prox) setEsc_(a.ac.prox, 11, 'Anterior');
    var d = R === 1 ? {} : { de: de }; if (pide) d.pedido = Date.now();
    var id = appendEsc_({ arbol: arbol, tipo: 'Acuerdo', clave: '', v: a.ac.n + 1, nombre: a.me.nombre, correo: a.me.correo, texto: texto, enlaces: enlaces, noInt: noInt, alc: R, estado: pide ? 'En respuesta' : 'Próxima', datos: d });
    nuevas.forEach(function (p) { setEsc_(p, 11, 'Integrada'); });
    cancelarLiberar_(a.esc, a.me.correo, pide);
    if (pide) anotarRespuesta_(a, id, 'De acuerdo', ''); // quien lo escribe está de acuerdo
    var que = (cambia ? 'modificó el acuerdo' : R === 1 || pide ? 'escribió el acuerdo' : 'sumó propuestas al acuerdo') + ' de la altura ' + R;
    novedad_({ arbol: arbol, nombre: a.me.nombre, correos: [a.me.correo], que: que, pos: a.me.pos, todos: true, ir: 'acuerdo' });
    return { de: a.me.nombre, dePos: a.me.pos, tema: a.tree.tema, que: que, cambia: cambia, pide: pide, para: pide ? correosDe_(a.people.filter(function (p) { return p.estado === 'Aceptada' && p.alcance <= R; }), a.me.correo) : [] };
  });
  if (r.igual) return { igual: true, pide: false };
  avisarEsc_(r.para, r.de + ' ' + r.que + ' · «' + r.tema + '»', [escHtml_(conCod_(r.de, r.dePos)) + ' ' + r.que + ' del árbol «' + escHtml_(r.tema) + '».' + (r.cambia ? ' Como se modificó, hace falta responder de nuevo.' : '') + ' Queda logrado cuando responden todas las personas.'], 'Leer y responder', arbol);
  return { igual: false, pide: r.pide, avisadas: r.para.length };
}
function anotarRespuesta_(a, acId, estado, texto) {
  // Las reservas se suman: una nueva no reemplaza a las anteriores. Pasar a «De acuerdo» borra las que se dejaron sobre ese texto.
  readEsc_(a.arbol).forEach(function (x) {
    if (x.tipo !== 'Respuesta' || x.correo !== a.me.correo) return;
    if (x.estado === 'Otro camino') setEsc_(x, 11, 'Retirado');
    else if (estado === 'Otro camino') return;
    else if (x.estado === 'De acuerdo' && x.alc === a.ac.ronda) setEsc_(x, 11, 'Anterior');
    else if (x.estado === 'Reserva' && estado === 'De acuerdo' && acId && x.datos.a === acId) vaciarReserva_(x, 'Borrada');
  });
  return appendEsc_({ arbol: a.arbol, tipo: 'Respuesta', clave: a.me.pos, nombre: a.me.nombre, correo: a.me.correo, texto: texto, estado: estado, alc: a.ac.ronda, datos: acId ? { a: acId } : null });
}
// que: 'si' (de acuerdo), 'reserva' (sigue y deja escrito qué cambiaría), 'camino' (toma otro camino; sale recién cuando lo confirma) o 'quedo' (se queda).
function responder(token, arbol, que, texto, id) {
  arbol = String(arbol || '');
  if (['si', 'reserva', 'camino', 'quedo'].indexOf(que) < 0) fail_('No encontramos esa respuesta.');
  texto = que === 'reserva' || que === 'camino' ? textoLargo_(texto, '') : '';
  var r = withLock_(function () {
    var a = arbolParaEscribir_(token, arbol), toca = a.ac.pide && a.me.alcance <= a.ac.prox.alc, acId = toca ? a.ac.prox.id : '';
    if (que === 'si' && !toca) fail_('Por ahora no hay una versión que espere tu respuesta.');
    if (que !== 'quedo' && toca && String(id || '') !== acId) fail_('Mientras tanto se modificó el acuerdo: conviene leerlo antes de responder.');
    if (toca && a.ac.prox.correo === a.me.correo && que === 'reserva') fail_('Lo escribiste tú: se puede modificar el acuerdo.');
    cancelarLiberar_(a.esc, a.me.correo, toca && que !== 'quedo');
    if (que === 'quedo') { var c = caminoPendiente_(a.esc, a.me.correo); if (c) setEsc_(c, 11, 'Retirado'); }
    else anotarRespuesta_(a, acId, que === 'si' ? 'De acuerdo' : que === 'reserva' ? 'Reserva' : 'Otro camino', texto);
    if (que === 'reserva' || que === 'camino') novedad_({ arbol: arbol, nombre: a.me.nombre, correos: [a.me.correo], que: que === 'reserva' ? 'dejó una reserva' : 'piensa tomar otro camino', pos: a.me.pos, todos: que === 'reserva', ir: 'acuerdo' });
    return { hecho: revisarAcuerdo_(arbol), dePos: a.me.pos, de: a.me.nombre, tema: a.tree.tema, para: que === 'camino' ? correosDe_(companierasDe_(a.map, a.me.pos), a.me.correo) : [] };
  });
  avisarEsc_(r.para, r.de + ' piensa tomar otro camino · «' + r.tema + '»', [escHtml_(conCod_(r.de, r.dePos)) + ' dejó escrito por qué piensa tomar otro camino en el árbol «' + escHtml_(r.tema) + '». Todavía está en el árbol: es un buen momento para hablarlo.'], 'Leer lo que escribió', arbol);
  return { hecho: r.hecho };
}
// Confirma la salida. Con fork, planta otro árbol sobre el mismo tema y convoca a dos personas.
function confirmarCamino(token, arbol, fork, correo2, correo3) {
  arbol = String(arbol || '');
  var invitados = [normMail_(correo2), normMail_(correo3)];
  var r = withLock_(function () {
    var a = arbolParaEscribir_(token, arbol), c = caminoPendiente_(a.esc, a.me.correo), nuevo = '';
    if (!c) fail_('Antes de salir hace falta dejar escrito por qué.');
    if (fork) {
      if (!invitados[0] || !invitados[1]) fail_('Para abrir el otro árbol hacen falta los correos de dos personas.');
      var all0 = readAll_(), yo = requireYo_(all0, token);
      validarPlantar_(all0, yo, invitados, MAX_ARBOLES + 1); // el lugar de este árbol se libera en el mismo momento
      nuevo = plantar_(readTrees_(), yo);
      putCells_(sheetArb_(), AHEAD, treeById_(readTrees_(), nuevo).row, 2, [a.tree.tema, a.tree.lugar]); // el mismo tema, a la espera de que lo acuerden las tres
    }
    if (nuevo) setEsc_(c, 14, JSON.stringify({ a: c.datos.a, fork: nuevo }));
    setEsc_(c, 11, nuevo ? 'Hizo un fork' : 'Se fue');
    var all = readAll_(), target = peopleOf_(all, arbol).filter(function (p) { return p.correo === a.me.correo; })[0];
    var av = sacarDelArbol_(all, readTrees_(), arbol, target, nuevo ? 'tomó otro camino e hizo un fork' : 'tomó otro camino');
    av.destinatarias.forEach(function (d) { d.arbol = arbol; });
    return { aviso: av, nuevo: nuevo };
  });
  var errores = [];
  if (r.nuevo) invitados.forEach(function (c, i) { try { invitar(token, r.nuevo, String(i + 2), c); } catch (e) { errores.push('Posición ' + (i + 2) + ': ' + e.message); } });
  return { quedan: r.aviso.quedan, arbol: r.nuevo, errores: errores };
}
// ---- cuando alguien no responde ----
function liberarDe_(esc, correo) { return esc.filter(function (x) { return x.tipo === 'Liberar' && x.correo === correo && (x.estado === 'Propuesta' || x.estado === 'Avisada'); }).pop() || null; }
// Cualquier cosa que la persona haga en el árbol muestra que sigue.
// Con una versión esperando respuesta, para conservar la posición hay que responder: otra cosa no cancela el aviso.
function cancelarLiberar_(esc, correo, respondio) {
  var l = liberarDe_(esc, correo); if (!l) return;
  if (!respondio) { var ac = acuerdoDe_(esc); if (ac.pide && !respuestaDe_(esc, ac.prox.id, correo)) return; }
  setEsc_(l, 11, 'Cancelada');
}
function sigoEnElArbol(token, arbol) {
  return withLock_(function () { var a = arbolParaEscribir_(token, String(arbol || '')); cancelarLiberar_(a.esc, a.me.correo); return true; });
}
// Las otras dos personas de la tríada, de común acuerdo. La primera lo propone, la segunda lo confirma y sale el correo con el plazo.
function liberarPosicion(token, arbol, pos) {
  arbol = String(arbol || ''); pos = String(pos || '');
  var r = withLock_(function () {
    var a = arbolParaEscribir_(token, arbol), t = a.people.filter(function (p) { return p.pos === pos && p.estado === 'Aceptada'; })[0];
    if (!t) fail_('No encontramos a esa persona.');
    var otras = companierasDe_(a.map, pos);
    if (t.correo === a.me.correo || !otras.some(function (o) { return o.pos === a.me.pos; })) fail_('Esto lo deciden las otras dos personas de su tríada.');
    if (otras.length < 2) fail_('Hace falta el acuerdo de las otras dos personas de su tríada.');
    var l = liberarDe_(a.esc, t.correo);
    if (l && l.estado === 'Avisada') return { avisada: true };
    if (!l) {
      if (!a.ac.pide || Date.now() - (a.ac.prox.datos.pedido || Date.now()) < DIAS_RESPUESTA * 864e5 || !faltanResponder_(a.people, a.esc, a.ac).some(function (p) { return p.pos === pos; }) || caminoPendiente_(a.esc, t.correo)) fail_('La posición se puede liberar cuando pasaron ' + DIAS_RESPUESTA + ' días sin respuesta.');
      appendEsc_({ arbol: arbol, tipo: 'Liberar', clave: pos, nombre: t.nombre, correo: t.correo, estado: 'Propuesta', alc: a.ac.ronda, aceptaron: [a.me.correo] });
      return { avisada: false, de: a.me.nombre, dePos: a.me.pos, pos: pos, nombre: t.nombre, tema: a.tree.tema, otra: correosDe_(otras, a.me.correo) };
    }
    if (l.aceptaron.indexOf(a.me.correo) >= 0) return { avisada: false };
    setEsc_(l, 12, l.aceptaron.concat([a.me.correo]).join(', ')); setEsc_(l, 13, new Date()); setEsc_(l, 11, 'Avisada');
    return { avisada: true, tema: a.tree.tema, para: [t.correo], hasta: fmtDate_(new Date(Date.now() + DIAS_RESPUESTA * 864e5)) };
  });
  if (r.otra) avisarEsc_(r.otra, r.de + ' propone liberar la posición de ' + r.nombre + ' · «' + r.tema + '»', [escHtml_(conCod_(r.nombre, r.pos)) + ' todavía no respondió en el árbol «' + escHtml_(r.tema) + '» y ' + escHtml_(conCod_(r.de, r.dePos)) + ' propone liberar su posición. Hace falta que estén de acuerdo las dos.'], 'Ver el árbol', arbol);
  if (r.para) avisarEsc_(r.para, '¿Sigues en el árbol «' + r.tema + '»?', ['Tu tríada del árbol «' + escHtml_(r.tema) + '» no logró ubicarte. Para conservar tu posición hace falta responder al acuerdo antes del ' + r.hasta + '. Con el botón se entra directo.', 'Después de esa fecha, tu posición vuelve a Por convocar.'], 'Entrar al árbol', arbol, true);
  return { avisada: r.avisada };
}
// Todos los días: avisa a la tríada de quien no respondió en 3 días y libera las posiciones con el plazo cumplido.
function revisarRespuestas_() {
  var antes = WEB_; WEB_ = WEBS[WEB_ESCRITURA] || '';
  try {
    var t = withLock_(function () {
      var avisos = [], salidas = [], ahora = Date.now();
      readTrees_().forEach(function (tree) {
        var people = peopleOf_(readAll_(), tree.id), map = index_(people), esc = readEsc_(tree.id), ac = acuerdoDe_(esc);
        if (ac.pide && ahora - (ac.prox.datos.pedido || ahora) >= DIAS_RESPUESTA * 864e5) {
          var d = ac.prox.datos, ya = d.avis || [], n = ya.length;
          faltanResponder_(people, esc, ac).forEach(function (p) {
            if (ya.indexOf(p.correo) >= 0 || caminoPendiente_(esc, p.correo)) return;
            ya.push(p.correo); avisos.push({ arbol: tree.id, tema: tree.tema, nombre: p.nombre, pos: p.pos, para: correosDe_(companierasDe_(map, p.pos), p.correo) });
          });
          if (ya.length > n) { d.avis = ya; setEsc_(ac.prox, 14, JSON.stringify(d)); }
        }
        esc.forEach(function (l) {
          if (l.tipo !== 'Liberar' || l.estado !== 'Avisada' || ahora - l.fa < DIAS_RESPUESTA * 864e5) return;
          var all = readAll_(), target = peopleOf_(all, tree.id).filter(function (p) { return p.correo === l.correo && p.estado === 'Aceptada'; })[0];
          setEsc_(l, 11, target ? 'Liberada' : 'Cancelada');
          if (!target) return;
          var av = sacarDelArbol_(all, readTrees_(), tree.id, target);
          av.destinatarias.forEach(function (x) { x.arbol = tree.id; }); av.correo = target.correo; salidas.push(av);
        });
      });
      return { avisos: avisos, salidas: salidas };
    });
    t.avisos.forEach(function (v) { avisarEsc_(v.para, v.nombre + ' todavía no respondió · «' + v.tema + '»', [escHtml_(conCod_(v.nombre, v.pos)) + ' todavía no respondió al acuerdo del árbol «' + escHtml_(v.tema) + '». El acuerdo queda logrado cuando responden todas las personas, así que por ahora espera su respuesta. Conviene hablarlo.'], 'Ver el árbol', v.arbol); });
    t.salidas.forEach(function (av) {
      try { sendMail_(av.correo, 'Tu posición en el árbol «' + av.tema + '» quedó libre', ['Tu posición en el árbol «' + escHtml_(av.tema) + '» volvió a Por convocar. Para volver hace falta una convocatoria nueva.'], '', ''); } catch (e) {}
    });
    return t.avisos.length + t.salidas.length;
  } finally { WEB_ = antes; }
}
// La administradora puede quitar un aporte, con su historial, cuando la persona lo pide.
function quitarAporte(token, arbol, id) {
  arbol = String(arbol || '');
  return withLock_(function () {
    if (!requireYo_(readAll_(), token).admin) fail_('Solo la administradora puede hacer esto.');
    var esc = readEsc_(arbol), x = esc.filter(function (e) { return e.id === String(id || '') && e.tipo === 'Aporte'; })[0];
    if (!x) fail_('No encontramos ese aporte.');
    esc.forEach(function (e) { if (e.tipo === 'Aporte' && e.correo === x.correo) { setEsc_(e, 9, ''); setEsc_(e, 10, ''); setEsc_(e, 11, 'Quitado'); } });
    return true;
  });
}
// Si un árbol desaparece, lo escrito se conserva en la planilla con otra clave, para que no aparezca en un árbol nuevo.
function cerrarEscritos_(arbol) { readEsc_(arbol).forEach(function (x) { setEsc_(x, 3, arbol + ' (cerrado)'); }); }

// ---------- acciones, novedades y correos ----------
// Acciones: lo que cada persona tiene para hacer en sus árboles y lo que se espera de las personas de sus tríadas. Se calcula al mirar, no se guarda.
// Novedades: lo que pasó, una fila por hecho en la pestaña "Novedades". Se ven las de las propias tríadas y las del acuerdo de cada árbol propio.
var SHEET_NOV = 'Novedades';
var NHEAD = ['Fecha', 'Árbol', 'Nombre', 'Correo', 'Qué pasó', 'Posición', 'Para', 'Lugar'];
var NFMT = ['dd/mm/yyyy hh:mm', '@', '@', '@', '@', '@', '@', '@'];
var DIAS_NOVEDADES = 30;
var novCache_ = null;
function readNov_() {
  if (novCache_) return novCache_;
  var s = SpreadsheetApp.getActive().getSheetByName(SHEET_NOV);
  if (!s) return (novCache_ = novedadesPrevias_());
  var n = s.getLastRow() - 1;
  return (novCache_ = n < 1 ? [] : readTable_(s, NHEAD, n).map(function (r, i) {
    return { row: i + 2, f: dateMs_(r[0]), arbol: String(r[1]), nombre: sinMarca_(r[2]), correos: String(r[3] || '').split(',').map(normMail_).filter(Boolean), que: sinMarca_(r[4]), pos: String(r[5] || ''), todos: String(r[6]) === 'Todo el árbol', ir: String(r[7] || '') };
  }).filter(function (x) { return x.f && x.arbol; }));
}
// Lo que ya había pasado antes de que existiera la pestaña: quiénes se sumaron y los aportes.
function novedadesPrevias_() {
  var desde = Date.now() - DIAS_NOVEDADES * 864e5, out = [];
  readAll_().forEach(function (p) { if (p.estado === 'Aceptada' && p.ent > desde) out.push({ f: p.ent, arbol: p.arbol, nombre: p.nombre, correos: [p.correo], que: 'se sumó al árbol, en la posición ' + codPos_(p.pos), pos: p.pos, todos: false, ir: 'p:' + p.pos }); });
  readEscTodo_().forEach(function (x) { if (x.tipo === 'Aporte' && x.estado === 'Vigente' && x.fecha > desde) out.push({ f: x.fecha, arbol: x.arbol, nombre: x.nombre, correos: [x.correo], que: x.v > 1 ? 'modificó su aporte' : 'escribió su aporte', pos: x.clave, todos: false, ir: 'p:' + x.clave }); });
  return out.sort(function (a, b) { return a.f - b.f; });
}
function filaNov_(x) { return [new Date(x.f), x.arbol, celda_(x.nombre), x.correos.join(', '), celda_(x.que), x.pos || '', x.todos ? 'Todo el árbol' : 'Su tríada', x.ir || '']; }
// v: { arbol, nombre, correos, que, pos, todos, ir }. El mismo hecho de la misma persona, repetido dentro de una hora, se anota una vez.
function novedad_(v) {
  try {
    var ss = SpreadsheetApp.getActive(), s = ss.getSheetByName(SHEET_NOV), prev = readNov_();
    v.f = Date.now(); v.correos = v.correos || []; v.nombre = v.nombre || '';
    if (prev.some(function (x) { return x.arbol === v.arbol && x.que === v.que && x.nombre === v.nombre && v.f - x.f < 36e5; })) return;
    if (!s) {
      s = ss.insertSheet(SHEET_NOV);
      headerStyle_(s.getRange(1, 1, 1, NHEAD.length).setValues([NHEAD]));
      s.setFrozenRows(1); s.setColumnWidth(1, 130); s.setColumnWidth(3, 160); s.setColumnWidth(4, 200); s.setColumnWidth(5, 420);
      prev.forEach(function (x, i) { putRow_(s, NHEAD, i + 2, filaNov_(x), NFMT); });
    }
    putRow_(s, NHEAD, Math.max(s.getLastRow(), 1) + 1, filaNov_(v), NFMT);
    novCache_ = null;
  } catch (e) {} // una novedad que no se pudo anotar no frena lo que la persona estaba haciendo
}
function cerrarNovedades_(arbol) { var s = SpreadsheetApp.getActive().getSheetByName(SHEET_NOV); if (!s) return; readNov_().forEach(function (x) { if (x.arbol === arbol) s.getRange(x.row, physCol_(s, NHEAD, 2)).setValue(arbol + ' (cerrado)'); }); novCache_ = null; }
function posNorm_(pos) { pos = String(pos || ''); while (pos.slice(-2) === '.1') pos = pos.slice(0, -2); return pos; }
// Las tríadas donde está una posición: la de entrada y las que nacen de ella, hasta el alcance más alto del árbol.
function basesDe_(pos, top) { var out = [parent_(pos)], b = pos; while (depth_(b) < top) { out.push(b); b += '.1'; } return out; }
// Las posiciones con las que alguien comparte alguna tríada (ocupadas o no).
function posVinculadas_(people, pos) {
  var top = people.reduce(function (m, p) { return Math.max(m, p.alcance); }, 1), v = {};
  basesDe_(pos, top).forEach(function (b) { slotsOf_(b).forEach(function (s) { v[posNorm_(s)] = 1; }); });
  delete v[posNorm_(pos)];
  return v;
}
function novedadesDe_(correo, all, trees, desde) {
  var out = [], apodos = {};
  all.forEach(function (p) { if (p.apodo && p.correo) apodos[p.correo] = vis_(p); });
  rowsOf_(all, correo).forEach(function (yo) {
    if (yo.estado !== 'Aceptada') return;
    var people = peopleOf_(all, yo.arbol), v = posVinculadas_(people, yo.pos), t = treeLabel_(treeById_(trees, yo.arbol), people), min = Math.max(desde, yo.ent - 1000);
    readNov_().forEach(function (x) {
      if (x.arbol !== yo.arbol || x.f <= min || x.correos.indexOf(correo) >= 0 || !(x.todos || v[posNorm_(x.pos)])) return;
      var quien = /en la posición|La posición/.test(x.que) ? null : people.filter(function (p) { return p.correo === x.correos[0] && p.estado === 'Aceptada'; })[0];
      out.push({ f: x.f, nombre: x.nombre ? conCod_(apodos[x.correos[0]] || x.nombre, quien && quien.pos) : x.nombre, que: x.que, arbol: x.arbol, titulo: t, ir: x.ir });
    });
  });
  return out.sort(function (a, b) { return b.f - a.f; });
}
function contextoArbol_(all, trees, arbol, pedidos) {
  var tree = treeById_(trees, arbol), people = peopleOf_(all, arbol), esc = readEsc_(arbol);
  return { tree: tree, people: people, map: index_(people), esc: esc, ac: acuerdoDe_(esc), libres: libresDe_(people, tree), titulo: treeLabel_(tree, people),
    top: people.reduce(function (m, p) { return Math.max(m, p.alcance); }, 1), pedidos: pedidos.filter(function (q) { return q.arbol === arbol && pedidoVigente_(q); }) };
}
// Lo que una persona tiene para hacer en un árbol. t: dicho a ella; e: dicho a su tríada, solo cuando depende de ella sola.
function accionesDe_(c, p) {
  var out = [], R = c.ac.ronda, x = c.ac.prox, add = function (t, ir, e) { out.push({ t: t, ir: ir, e: e || '' }); };
  var l = liberarDe_(c.esc, p.correo); if (l && l.estado === 'Avisada') add('Confirmar que sigues en el árbol', 'acuerdo');
  var base = miembros_(c.map, '');
  if (!c.tree.acordado) { if (p.pos === '1' && base.length === 3) add('Anotar el tema y el lugar del árbol', 'tema'); }
  else {
    if (caminoPendiente_(c.esc, p.correo)) add('Decidir si te quedas o tomas otro camino', 'acuerdo');
    // Escribir, solo a la persona elegida; mientras no se eligió, a las tres, elegir.
    var turno = function (b, escribir, elegir, ir) { var w = escritor_(c.esc, c.ac, c.map, b); if (!w) add(elegir, ir); else if (w.correo === p.correo) add(escribir, ir); };
    if (R === 1 && !x && p.alcance === 1 && base.length === 3) turno('', 'Escribir el acuerdo del árbol', 'Elegir quién escribe el acuerdo del árbol', 'quien');
    if (c.ac.pide && p.alcance <= x.alc && !respuestaDe_(c.esc, x.id, p.correo) && !caminoPendiente_(c.esc, p.correo)) add('Responder al acuerdo del árbol', 'acuerdo', 'acuerdo');
    basesDe_(p.pos, R).forEach(function (b) {
      var k = alcanceTriada_(b), ms = miembros_(c.map, b); if (k < 2 || k > R || ms.length < 3) return;
      if (propuestaDe_(c.esc, b, R)) return;
      if (k === R) turno(b, 'Escribir la propuesta de tu tríada A' + k + ' en el árbol', 'Elegir quién escribe la propuesta de tu tríada A' + k + ' en el árbol', 't:' + b);
      else if (slotsOf_(b).every(function (s) { return enviada_(propuestaDe_(c.esc, s, R)); })) turno(b, 'Reunir las tres propuestas que llegaron', 'Elegir quién escribe la propuesta de tu tríada A' + k + ' en el árbol', 't:' + b);
    });
    if (R > 1 && p.alcance === 1 && !c.ac.pide) {
      if (SEMILLA.every(function (b) { return enviada_(propuestaDe_(c.esc, b, R)); })) turno('', 'Escribir el acuerdo de la altura ' + R + ' del árbol', 'Elegir quién escribe el acuerdo de la altura ' + R + ' del árbol', 'quien');
    }
    companierasDe_(c.map, p.pos).forEach(function (o) { var lo = liberarDe_(c.esc, o.correo); if (lo && lo.estado === 'Propuesta' && lo.aceptaron.indexOf(p.correo) < 0) add('Responder sobre la posición de ' + o.nombre, 'p:' + o.pos); });
  }
  c.pedidos.forEach(function (q) { if (q.estado === 'Asignada' ? q.asignado === p.pos : coordina_(c.people, p)) add('Responder a la solicitud de ' + q.nombre + ' para sumarse al árbol', 'pedidos', 'solicitud:' + q.nombre); });
  // Convocar, solo lo que hace falta para el alcance que se está pensando.
  var lib = c.libres.filter(function (f) { return f.dueno === p.pos && depth_(f.pos) <= R; });
  // Una acción por tríada: se puede estar en más de una a la vez.
  var porTri = {}, tris = [];
  lib.forEach(function (f) { var k = parent_(f.pos); if (!porTri[k]) { porTri[k] = []; tris.push(k); } porTri[k].push(f); });
  tris.forEach(function (k) { var l = porTri[k]; add(l.length === 1 ? 'Convocar a una persona para la posición ' + codPos_(l[0].pos) + ' en el árbol' : 'Convocar a ' + l.length + ' personas para tu tríada ' + codTri_(parent_(l[0].pos)) + ' en el árbol', 'p:' + l[0].pos); });
  return out;
}
var ESPERA_ = { acuerdo: ['Su respuesta al acuerdo del árbol', 'Sus respuestas al acuerdo del árbol'], convocatoria: ['Su respuesta a la convocatoria en el árbol', 'Sus respuestas a la convocatoria en el árbol'] };
function accionesState_(correo, all, trees) {
  var out = { mias: [], espera: [] }, pedidos = readPedidos_();
  rowsOf_(all, correo).forEach(function (yo) {
    var c = contextoArbol_(all, trees, yo.arbol, pedidos); if (!c.tree) return;
    if (yo.estado !== 'Aceptada') { out.mias.push({ arbol: yo.arbol, titulo: c.titulo, t: 'Responder a la convocatoria en el árbol', ir: 'convocatoria' }); return; }
    var propias = accionesDe_(c, yo); propias.forEach(function (a) { out.mias.push({ arbol: yo.arbol, titulo: c.titulo, t: a.t, ir: a.ir }); });
    var g = {}, orden = [], v = posVinculadas_(c.people, yo.pos), sumar = function (k, quien, ir) { if (!g[k]) { g[k] = { arbol: yo.arbol, titulo: c.titulo, quienes: [], k: k, ir: ir }; orden.push(k); } g[k].quienes.push(quien); };
    c.people.forEach(function (p) {
      if (p.estado === 'Aceptada') { if (v[p.pos]) accionesDe_(c, p).forEach(function (a) {
        var sol = a.e.indexOf('solicitud:') === 0;
        if (a.e && !(sol && propias.some(function (m) { return m.e === a.e; }))) sumar(a.e, vis_(p), sol ? 'pedidos' : 'p:' + p.pos); // la solicitud que también le toca a ella ya está en lo suyo
      }); }
      else if (p.invito === yo.pos) sumar('convocatoria', p.correo, 'p:' + p.pos);
    });
    orden.forEach(function (k) { var e = g[k]; e.quienes = e.quienes.filter(function (q, i, l) { return l.indexOf(q) === i; }); out.espera.push({ arbol: e.arbol, titulo: e.titulo, quienes: e.quienes, t: k.indexOf('solicitud:') === 0 ? 'Responder a la solicitud de ' + k.slice(10) + ' para sumarse al árbol' : ESPERA_[k][e.quienes.length > 1 ? 1 : 0], ir: k === 'acuerdo' ? 'acuerdo' : e.ir }); });
  });
  return out;
}
// ---- qué correos quiere cada persona ----
// a: los que esperan algo de ella; r: el resumen diario. Entrar, las convocatorias y lo que decide si sigue en un árbol llegan siempre.
function pref_(correo) { var d = json_(PropertiesService.getScriptProperties().getProperty('pref_' + normMail_(correo)), {}); return { a: d.a !== false, r: PropertiesService.getScriptProperties().getProperty('resumen_' + normMail_(correo)) === '1', m: d.m !== false, visto: Number(d.visto) || 0, res: Number(d.res) || 0 }; }
function setPref_(correo, cambios) { var d = pref_(correo); Object.keys(cambios).forEach(function (k) { d[k] = cambios[k]; }); var p = PropertiesService.getScriptProperties(), k = 'resumen_' + normMail_(correo);
  // El resumen diario se guarda aparte y solo si se eligió: la versión principal reescribe las demás preferencias.
  if ('r' in cambios) { if (cambios.r) p.setProperty(k, '1'); else p.deleteProperty(k); }
  delete d.r; p.setProperty('pref_' + normMail_(correo), JSON.stringify(d)); }
function guardarCorreos(token, avisos, resumen, mensajes) {
  return withLock_(function () {
    var c = { a: avisos === true, r: resumen === true }; if (typeof mensajes === 'boolean') c.m = mensajes; // una pantalla anterior no lo manda: no se toca
    setPref_(requireYo_(readAll_(), token).correo, c); return true;
  });
}
function marcarVistas(token) { return withLock_(function () { setPref_(requireYo_(readAll_(), token).correo, { visto: Date.now() }); return true; }); }
var PIE_CORREOS = '<span style="font-size:13px;color:#5C6B63">En Mi perfil se puede elegir qué correos recibir.</span>';
// Un correo que espera algo de la persona: sale solo si los quiere recibir.
function sendAviso_(to, subject, lines, cta, link) { if (pref_(to).a) sendMail_(to, subject, lines.concat([PIE_CORREOS]), cta, link(), lines.length); }
// Una vez por día, a quien lo quiere: lo que pasó desde el último resumen y todavía no vio en la app. Si no hubo nada, no sale.
function resumenDiario_() {
  var antes = WEB_; WEB_ = WEBS[WEB_ESCRITURA] || '';
  try {
    var all = readAll_(), trees = readTrees_(), ahora = Date.now(), n = 0;
    correosDe_(all.filter(function (p) { return p.estado === 'Aceptada'; })).forEach(function (c) {
      var pr = pref_(c); if (!pr.r) return;
      var ns = novedadesDe_(c, all, trees, Math.max(pr.visto, pr.res || ahora - 864e5));
      if (!ns.length || MailApp.getRemainingDailyQuota() < 20) return; // se guarda lugar para los correos de entrar y las convocatorias
      var g = {}; ns.forEach(function (x) { (g[x.titulo] = g[x.titulo] || []).push('• ' + (x.nombre ? '<b>' + escHtml_(x.nombre) + '</b> ' : '') + escHtml_(x.que)); });
      try {
        sendMail_(c, 'Novedades de tus árboles en WhatMatters', Object.keys(g).map(function (t) { return '<b>' + escHtml_(t) + '</b><br>' + g[t].slice(0, 15).join('<br>') + (g[t].length > 15 ? '<br>Y ' + (g[t].length - 15) + ' más' : ''); }).concat([PIE_CORREOS]), 'Ver en la app', accessLink_(c, 0, ns[0].arbol), Object.keys(g).length);
        setPref_(c, { res: ahora }); n++;
      } catch (e) {}
    });
    // Las novedades de más de 90 días se sacan de la planilla (la app muestra las de los últimos 30).
    withLock_(function () { var s = SpreadsheetApp.getActive().getSheetByName(SHEET_NOV); if (!s) return; var k = 0; readNov_().every(function (x) { if (x.f > ahora - 90 * 864e5) return false; k++; return true; }); if (k) { s.deleteRows(2, k); novCache_ = null; } });
    return n;
  } finally { WEB_ = antes; }
}

// ---------- perfil de otra persona y mensajes ----------
var MENSAJES_POR_DIA = 5, MENSAJE_MAX = 1000;
// En qué anda una persona en un árbol, para su perfil: la altura, su posición, la tríada en la que está ahora, su último aporte
// y la propuesta de esa tríada. Todo esto ya está a la vista en el árbol; no se dice qué le falta hacer.
function enQueAnda_(t, people, r, comun) {
  var esc = readEsc_(t.id), ac = acuerdoDe_(esc), cif = cifrasArbol_(people), map = index_(people);
  var out = { id: t.id, titulo: treeLabel_(t, people), pos: r.pos, comun: comun, completo: cif.completo, enProceso: cif.enProceso };
  if (!t.acordado) return out;
  var R = ac.ronda, d = depth_(r.pos), b = r.pos;
  if (R < 2 || d > R) b = d > 1 ? parent_(r.pos) : '';
  else if (d === R) b = parent_(b);
  else while (depth_(b) < R - 1) b += '.1';
  var ocupan = (b ? [b + '.1', b + '.2', b + '.3'] : SEMILLA).map(function (s) { return occupant_(map, s); }).filter(function (o) { return o && o.estado === 'Aceptada'; });
  out.triada = { b: b, nombres: ocupan.map(function (o) { return vis_(o).split(' ')[0]; }) };
  var corto = function (x) { return x.length > 300 ? x.slice(0, 300) + '…' : x; };
  var ap = aportesPorCorreo_(esc)[r.correo];
  if (ap) out.aporte = corto(ap.texto);
  var pr = !b ? null : esc.filter(function (x) { return x.tipo === 'Propuesta' && x.clave === b && (x.estado === 'Lista' || x.estado === 'Integrada'); }).sort(function (x, y) { return y.v - x.v; })[0];
  if (pr) out.propuesta = pr.datos.mantiene ? { mantiene: true } : { texto: corto(pr.texto) };
  return out;
}
function personaEn_(all, arbol, pos) {
  var p = peopleOf_(all, String(arbol || '')).filter(function (x) { return x.pos === String(pos || '') && x.estado === 'Aceptada'; })[0];
  if (!p) fail_('No encontramos a esa persona.');
  return p;
}
// A quién se le escribió y cuándo. No se guarda el texto. {d: hoy, a: [a quienes hoy], h: {correo: última fecha}}
function mensajesDe_(correo) {
  var d = json_(PropertiesService.getScriptProperties().getProperty('msg_' + correo), {});
  var h = d.h || {}; (d.a || []).forEach(function (c) { if (!h[c]) h[c] = d.d; });
  return { d: d.d || '', a: d.a || [], h: h };
}
function fechaOrden_(f) { return String(f).split('/').reverse().join(''); }
// La lista para Mi perfil, sin correos: nombre, fecha y por dónde se llega a su perfil.
function contactadas_(correo, all) {
  var h = mensajesDe_(correo).h, mios = {};
  rowsOf_(all, correo).forEach(function (r) { if (r.estado === 'Aceptada') mios[r.arbol] = true; });
  return Object.keys(h).map(function (c) {
    var rows = rowsOf_(all, c).filter(function (r) { return r.estado === 'Aceptada'; });
    var r = rows.filter(function (x) { return mios[x.arbol]; })[0] || rows[0];
    return r ? { nombre: r.nombre, fecha: h[c], arbol: r.arbol, pos: r.pos } : null;
  }).filter(Boolean).sort(function (a, b) { return fechaOrden_(b.fecha).localeCompare(fechaOrden_(a.fecha)); });
}
// Lo que cada persona cuenta de sí misma y sus árboles. El correo nunca sale de aquí.
function perfilDe(token, arbol, pos) {
  var all = readAll_(), trees = readTrees_(), p = personaEn_(all, arbol, pos);
  var yo = emailFromToken_(token), mios = {};
  (yo ? rowsOf_(all, yo) : []).forEach(function (r) { if (r.estado === 'Aceptada') mios[r.arbol] = true; });
  var entro = Object.keys(mios).length > 0, propio = entro && yo === p.correo, arboles = [];
  rowsOf_(all, p.correo).forEach(function (r) {
    var t = r.estado === 'Aceptada' && treeById_(trees, r.arbol); if (!t) return;
    arboles.push(enQueAnda_(t, peopleOf_(all, t.id), r, !propio && !!mios[t.id]));
  });
  var msj = entro && !propio ? mensajesDe_(yo) : null;
  return { nombre: p.nombre, apodo: p.apodo || '', loQueImporta: p.loQueImporta || '', ciudad: p.ciudad || '', lugar: p.lugar || '', lugarNombre: p.lugarNombre || '', puntos: puntosDe_(p), arboles: arboles,
    escrito: (msj && msj.h[p.correo]) || '', hoy: !!(msj && msj.d === fmtDate_(new Date()) && msj.a.indexOf(p.correo) >= 0),
    contactable: entro && !propio && pref_(p.correo).m };
}
// Un mensaje por correo: quien lo recibe ve el correo de quien escribe y contesta desde el suyo.
// Sin enlace para entrar: al responder se citaría, y le daría la sesión a la otra persona.
function contactar(token, arbol, pos, texto) {
  texto = textoLargo_(texto, 'del mensaje');
  if (texto.length > MENSAJE_MAX) fail_('El mensaje puede tener hasta ' + MENSAJE_MAX + ' caracteres.');
  return withLock_(function () {
    var all = readAll_(), yo = requireYo_(all, token), p = personaEn_(all, arbol, pos);
    if (p.correo === yo.correo) fail_('Ese perfil es el propio.');
    if (!pref_(p.correo).m) fail_('Esta persona prefiere no recibir mensajes.');
    var hoy = fmtDate_(new Date()), d = mensajesDe_(yo.correo);
    if (d.d !== hoy) d = { d: hoy, a: [], h: d.h };
    if (d.a.indexOf(p.correo) >= 0) fail_('Hoy ya salió un mensaje para ' + p.nombre + '. Se puede volver a escribir mañana.');
    if (d.a.length >= MENSAJES_POR_DIA) fail_('Hoy ya salieron ' + MENSAJES_POR_DIA + ' mensajes. Se puede volver a escribir mañana.');
    if (MailApp.getRemainingDailyQuota() < 20) fail_('Hoy no se pueden enviar más mensajes. Se puede probar mañana.');
    var nombre = yo.activa.nombre;
    sendMail_(p.correo, nombre + ' te escribió en WhatMatters', ['<b>' + escHtml_(nombre) + '</b> (' + escHtml_(yo.correo) + ') te escribió:', escHtml_(texto).replace(/\n/g, '<br>'),
      'Para contestar alcanza con responder este correo.', '<span style="font-size:13px;color:#5C6B63">En Mi perfil se puede elegir no recibir mensajes.</span>'], '', '', null, yo.correo);
    d.a.push(p.correo); d.h[p.correo] = hoy;
    // Se guardan las últimas 100 personas: cada propiedad admite poco texto.
    var viejas = Object.keys(d.h).sort(function (a, b) { return fechaOrden_(d.h[a]).localeCompare(fechaOrden_(d.h[b])); });
    viejas.slice(0, Math.max(0, viejas.length - 100)).forEach(function (c) { delete d.h[c]; });
    PropertiesService.getScriptProperties().setProperty('msg_' + yo.correo, JSON.stringify(d));
    // La copia para quien escribe, sin el correo de la otra persona. Si falla, el mensaje ya salió.
    try {
      sendMail_(yo.correo, 'Copia de tu mensaje a ' + p.nombre, ['Le escribiste a <b>' + escHtml_(p.nombre) + '</b> en WhatMatters:', escHtml_(texto).replace(/\n/g, '<br>'),
        'La respuesta, si llega, viene desde su correo.'], '', '', null);
    } catch (e) {}
    return true;
  });
}

// ---------- quieren sumarse ----------
// Quien quiere sumarse a un árbol deja su solicitud. La persona 1 del árbol recibe el aviso y decide en qué posición se sumaría:
// si la posición es suya, convoca en el momento; si es de otra persona del árbol, esa persona recibe el aviso para convocar.
function sheetSum_() {
  var ss = SpreadsheetApp.getActive(), s = ss.getSheetByName(SHEET_SUM);
  if (!s) {
    s = ss.insertSheet(SHEET_SUM);
    headerStyle_(s.getRange(1, 1, 1, QCOLS).setValues([QHEAD]));
    s.getRange('A:A').setNumberFormat('@'); s.getRange('I:J').setNumberFormat('@');
    s.setFrozenRows(1); s.setColumnWidth(4, 180); s.setColumnWidth(5, 220); s.setColumnWidth(7, 300);
    s.hideColumns(1); s.hideColumns(11); // Id y Clave son internas
  }
  return s;
}
function readPedidos_() {
  var s = sheetSum_(), n = s.getLastRow() - 1;
  if (n < 1) return [];
  return readTable_(s, QHEAD, n).map(function (r, i) {
    var f = Object.prototype.toString.call(r[1]) === '[object Date]' ? r[1].getTime() : 0;
    return { row: i + 2, id: String(r[0]), fecha: f, fechaTxt: fmtDate_(r[1]), arbol: String(r[2]), nombre: clean_(r[3], 60), correo: normMail_(r[4]),
      loQueImporta: cleanLoQueImporta_(r[5]), mensaje: clean_(r[6], 400), estado: legado_(clean_(r[7])), lugar: String(r[8] || ''), asignado: String(r[9] || ''), clave: String(r[10] || '') };
  }).filter(function (q) { return q.id; });
}
function pedidoVigente_(q) {
  var edad = Date.now() - q.fecha;
  if (q.estado === 'Sin confirmar') return edad < 2 * 864e5;
  if (q.estado === 'Pendiente' || q.estado === 'Asignada') return edad < DIAS_PEDIDO * 864e5;
  return false;
}
// Posiciones por convocar del árbol donde ya se puede convocar, con la posición de quien convoca en cada una.
function libresDe_(people, tree) {
  var map = index_(people), out = [], visto = {};
  people.filter(function (p) { return p.estado === 'Aceptada'; }).forEach(function (p) {
    trianglesOf_(p, map, tree, people).forEach(function (t) {
      if (!t.abierto) return;
      t.lugares.forEach(function (l, i) {
        if (i === 0 || l.estado !== 'Por convocar' || visto[l.pos]) return;
        visto[l.pos] = true; out.push({ pos: l.pos, dueno: p.pos, duenoNombre: p.nombre });
      });
    });
  });
  // Las posiciones que quedaron por convocar porque alguien se fue las convocan las otras dos personas de su tríada.
  (tree.vacantes || []).forEach(function (pos) {
    if (visto[pos] || occupant_(map, pos)) return;
    var c = companierasDe_(map, pos)[0];
    if (c) { visto[pos] = true; out.push({ pos: pos, dueno: c.pos, duenoNombre: c.nombre }); }
  });
  return out.sort(function (a, b) { return a.pos.length - b.pos.length || (a.pos < b.pos ? -1 : 1); });
}
function setPedido_(q, cambios) {
  var s = sheetSum_(), cols = { estado: 8, lugar: 9, asignado: 10, clave: 11, cierre: 12 };
  Object.keys(cambios).forEach(function (k) { s.getRange(q.row, physCol_(s, QHEAD, cols[k])).setValue(cambios[k]); });
}
function avisoPedido_(q) {
  var all = readAll_(), tree = treeById_(readTrees_(), q.arbol), people = peopleOf_(all, q.arbol);
  var coord = coordinan_(people);
  if (!coord.length) return;
  var lines = [escHtml_(q.nombre) + ' quiere sumarse a tu árbol «' + escHtml_(treeLabel_(tree, people)) + '».',
    'Lo que importa: <b>' + escHtml_(q.loQueImporta) + '</b>'];
  if (q.mensaje) lines.push('Su mensaje: «' + escHtml_(q.mensaje) + '»');
  if (q.vencida) lines.push('Tenía una convocatoria de ' + escHtml_(q.vencida.de ? conCod_(q.vencida.de, q.vencida.dePos) : 'una persona del árbol') + ' a la posición ' + escHtml_(codPos_(q.vencida.pos)) + ', que venció.');
  lines.push(coord[0].pos === '1' ? 'Como persona 1 del árbol, decides en qué posición se sumaría: puede ser una tuya, y la convocatoria sale en el momento, o la de otra persona del árbol, que recibe el aviso para convocarla.'
    : 'La persona 1 ya no está en el árbol, así que la coordinación de las solicitudes la comparten las otras dos personas de la semilla: se decide en qué posición se sumaría.');
  coord.forEach(function (c) { sendAviso_(c.correo, q.nombre + ' quiere sumarse a tu árbol en WhatMatters', lines, 'Ver la solicitud', function () { return accessLink_(c.correo, 0, q.arbol); }); });
}
function pedirSumarme(token, arbol, nombre, correo, loQueImporta, mensaje) {
  arbol = String(arbol || ''); mensaje = clean_(mensaje, 400);
  var r = withLock_(function () {
    var all = readAll_(), tree = treeById_(readTrees_(), arbol);
    if (!tree) fail_('No encontramos ese árbol.');
    var people = peopleOf_(all, arbol);
    if (!coordinan_(people).length) fail_('Este árbol todavía no tiene quien coordine las solicitudes.');
    var yoCorreo = emailFromToken_(token);
    var act = yoCorreo ? rowsOf_(all, yoCorreo).filter(function (p) { return p.estado === 'Aceptada'; })[0] : null;
    if (act) { correo = yoCorreo; nombre = act.nombre; loQueImporta = act.loQueImporta; }
    else {
      correo = normMail_(correo); nombre = clean_(nombre, 60); loQueImporta = cleanLoQueImporta_(loQueImporta);
      if (!isMail_(correo)) fail_('El correo no es válido.');
      needNombreLoQueImporta_(nombre, loQueImporta);
    }
    if (people.some(function (p) { return p.correo === correo; })) fail_('Ya estás en este árbol o tienes una convocatoria pendiente en él.');
    if (rowsOf_(all, correo).length >= MAX_ARBOLES) fail_('Ya estás en tres árboles, que es el máximo.');
    if (readPedidos_().some(function (q) { return q.arbol === arbol && q.correo === correo && pedidoVigente_(q); })) fail_('Ya hay una solicitud tuya para sumarte a este árbol.');
    var cache = CacheService.getScriptCache();
    if (!act && cache.get('ped_' + correo)) fail_('Ya mandamos un correo de confirmación hace poco. Puede estar en la carpeta de spam.');
    var q = { id: newToken_().slice(0, 12), arbol: arbol, nombre: nombre, correo: correo, loQueImporta: loQueImporta, mensaje: mensaje, clave: act ? '' : newToken_() };
    var s = sheetSum_(), row = Math.max(s.getLastRow(), 1) + 1;
    putRow_(s, QHEAD, row, [q.id, new Date(), arbol, nombre, correo, loQueImporta, mensaje, act ? 'Pendiente' : 'Sin confirmar', '', '', q.clave, '']);
    if (!act) cache.put('ped_' + correo, '1', 120);
    q.tree = tree; q.people = people;
    return q;
  });
  if (!r.clave) { try { avisoPedido_(r); } catch (e) {} return { confirmar: false }; }
  var u = appUrl_();
  sendMail_(r.correo, 'Tu solicitud para sumarte a WhatMatters',
    ['Hola, ' + escHtml_(r.nombre) + ':', 'Con este botón se confirma tu solicitud para sumarte al árbol «' + escHtml_(treeLabel_(r.tree, r.people)) + '». Después le avisamos a la persona 1 del árbol, que coordina en qué posición te sumarías.',
     '<span style="font-size:13px;color:#5C6B63">Si no la enviaste, no hace falta hacer nada: la solicitud no se manda.</span>'],
    'Confirmar la solicitud', u ? u + '?conf=' + r.clave + '&arbol=' + r.arbol : '', 2);
  return { confirmar: true };
}
function confirmarPedido(clave) {
  clave = String(clave || '');
  if (!/^[a-f0-9]{40}$/.test(clave)) fail_('Este enlace no es válido.');
  var q = withLock_(function () {
    var q = readPedidos_().filter(function (x) { return x.clave === clave; })[0];
    if (!q) fail_('Esta solicitud ya estaba confirmada o no existe.');
    if (!pedidoVigente_(q)) fail_('Este enlace venció.');
    setPedido_(q, { estado: 'Pendiente', clave: '' });
    return q;
  });
  try { avisoPedido_(q); } catch (e) {}
  return { arbol: q.arbol, nombre: q.nombre };
}
function pedidoDe_(id) {
  var q = readPedidos_().filter(function (x) { return x.id === String(id || ''); })[0];
  if (!q || !pedidoVigente_(q) || (q.estado !== 'Pendiente' && q.estado !== 'Asignada')) fail_('Esta solicitud ya no está vigente.');
  return q;
}
// Quien coordina elige la posición. Si es suya, convoca en el momento; si no, se la propone a quien tiene esa posición en su tríada.
function asignarPedido(token, id, lugar) {
  lugar = String(lugar || '');
  var d = withLock_(function () {
    var q = pedidoDe_(id), all = readAll_(), tree = treeById_(readTrees_(), q.arbol), people = peopleOf_(all, q.arbol);
    var me = requireMeActive_(people, token);
    if (!coordina_(people, me)) fail_('Las solicitudes las coordina la persona 1 del árbol.');
    var l = libresDe_(people, tree).filter(function (x) { return x.pos === lugar; })[0];
    if (!l) fail_('Esa posición no está por convocar.');
    if (l.dueno !== me.pos) setPedido_(q, { estado: 'Asignada', lugar: lugar, asignado: l.dueno });
    var dueno = people.filter(function (p) { return p.pos === l.dueno; })[0];
    return { q: q, l: l, dueno: dueno, de: me.nombre, mia: me.pos, label: treeLabel_(tree, people) };
  });
  if (d.l.dueno === d.mia) {
    invitar(token, d.q.arbol, lugar, d.q.correo);
    withLock_(function () { setPedido_(pedidoDe_(id), { estado: 'Convocada', lugar: lugar, asignado: d.mia, cierre: new Date() }); });
    return { invitada: true };
  }
  try {
    sendAviso_(d.dueno.correo, d.q.nombre + ' quiere sumarse a tu tríada A' + depth_(lugar) + ' en WhatMatters',
      [escHtml_(conCod_(d.de, d.mia)) + ', que coordina las solicitudes del árbol «' + escHtml_(d.label) + '», propone que ' + escHtml_(d.q.nombre) + ' se sume en la posición ' + codPos_(lugar) + ' de tu tríada.',
       'Lo que importa: <b>' + escHtml_(d.q.loQueImporta) + '</b>' + (d.q.mensaje ? '<br>Su mensaje: «' + escHtml_(d.q.mensaje) + '»' : ''),
       'En la app, junto a la solicitud, están las opciones para convocarla o para avisar que no puedes.'],
      'Ver la solicitud', function () { return accessLink_(d.dueno.correo, 0, d.q.arbol); });
  } catch (e) {}
  return { invitada: false, dueno: d.dueno ? d.dueno.nombre : '' };
}
// Quien tiene el lugar propuesto invita a la persona (o avisa que no puede y el pedido vuelve a la persona 1).
function invitarPedido(token, id) {
  var q = withLock_(function () {
    var q = pedidoDe_(id), people = peopleOf_(readAll_(), q.arbol), me = requireMeActive_(people, token);
    if (q.estado !== 'Asignada' || me.pos !== q.asignado) fail_('Esta solicitud no está asignada a tu tríada.');
    return q;
  });
  invitar(token, q.arbol, q.lugar, q.correo);
  withLock_(function () { setPedido_(pedidoDe_(id), { estado: 'Convocada', cierre: new Date() }); });
  return true;
}
function devolverPedido(token, id) {
  return withLock_(function () {
    var q = pedidoDe_(id), people = peopleOf_(readAll_(), q.arbol), me = requireMeActive_(people, token);
    if (q.estado !== 'Asignada' || me.pos !== q.asignado) fail_('Esta solicitud no está asignada a tu tríada.');
    setPedido_(q, { estado: 'Pendiente', lugar: '', asignado: '' });
    return true;
  });
}
function cerrarPedido(token, id) {
  return withLock_(function () {
    var q = pedidoDe_(id), people = peopleOf_(readAll_(), q.arbol), me = requireMeActive_(people, token);
    if (!coordina_(people, me)) fail_('Las solicitudes las coordina la persona 1 del árbol.');
    setPedido_(q, { estado: 'Cerrada', cierre: new Date() });
    return true;
  });
}

// ---------- correcciones ----------
// La administradora es la dueña de la app (la cuenta que la publicó). No hace falta escribir su correo en ningún lado.
function adminMail_() { try { return normMail_(Session.getEffectiveUser().getEmail()); } catch (e) { return ''; } }
function isAdminMail_(correo) { var a = adminMail_(); return !!a && normMail_(correo) === a; }
// Perfil: cada persona cambia su nombre, lo que le importa, su ciudad y su lugar, en todos sus árboles.
function cambiarPerfil(token, nombre, loQueImporta, ubic) {
  nombre = clean_(nombre, 60); loQueImporta = cleanLoQueImporta_(loQueImporta);
  needNombreLoQueImporta_(nombre, loQueImporta);
  var puntos = null;
  if (ubic && Array.isArray(ubic.puntos)) {
    var quien = emailFromToken_(token);
    puntos = cleanPuntos_(ubic.puntos, quien ? tablaPuntos_(quien) : []);
    var uno = puntos[0] || { nombre: '', lugar: '', lat: '', lng: '' };
    ubic.lugar = uno.lugar; ubic.lugarNombre = uno.nombre; ubic.lugarLat = uno.lat; ubic.lugarLng = uno.lng;
  }
  var ub = ubicDeFila_(cleanUbic_(ubic, true));
  if (ubic && ubic.apodo !== undefined) ub.apodo = clean_(ubic.apodo, 12);
  if (ubic && ubic.lugarNombre !== undefined) ub.lugarNombre = ub.lugar || clean_(ubic.lugarNombre, 60) ? clean_(ubic.lugarNombre, 60) : '';
  ensureSetup_(); // por si todavía faltan las columnas nuevas
  return withLock_(function () {
    var yo = requireYo_(readAll_(), token);
    yo.rows.forEach(function (r) { if (r.estado !== 'Aceptada') return; sheet_().getRange(r.row, physCol_(sheet_(), HEAD, 3)).setValue(nombre); sheet_().getRange(r.row, physCol_(sheet_(), HEAD, 9)).setValue(loQueImporta); escribirUbic_(r.row, ub); });
    if (puntos) guardarPuntos_(yo.correo, puntos);
    var c = ubic && ubic.correos;
    if (c) setPref_(yo.correo, { a: c.a === true, r: c.r === true, m: c.m === true });
    return true;
  });
}
// Para quienes ya estaban en la red y todavía no tienen ciudad: se pide una sola vez.
function guardarUbicacion(token, ubic) {
  var ub = ubicDeFila_(cleanUbic_(ubic, true));
  return withLock_(function () {
    var yo = requireYo_(readAll_(), token);
    yo.rows.forEach(function (r) { if (r.estado === 'Aceptada') escribirUbic_(r.row, ub); });
    return true;
  });
}

// ---------- puntos de encuentro ----------
function filasPuntos_() {
  var s = SpreadsheetApp.getActive().getSheetByName(SHEET_PUN), n = s ? s.getLastRow() - 1 : 0;
  return n > 0 ? s.getRange(2, 1, n, PHEAD.length).getValues().map(function (r, i) {
    return { row: i + 2, correo: normMail_(r[0]), nombre: clean_(sinMarca_(r[1]), 60), lugar: clean_(sinMarca_(r[2]), 120), lat: numeroGeo_(r[3], 90), lng: numeroGeo_(r[4], 180) };
  }) : [];
}
function tablaPuntos_(correo) { return filasPuntos_().filter(function (x) { return x.correo === correo; }); }
// La lista de una persona. Si el primer lugar se cambió o se borró desde una versión que solo conoce uno, vale lo que dice su fila.
function puntosDe_(p) {
  var tabla = tablaPuntos_(p.correo).map(function (x) { return { nombre: x.nombre, lugar: x.lugar }; });
  var fila = p.lugar || p.lugarNombre ? { nombre: p.lugarNombre || '', lugar: p.lugar || '' } : null;
  if (!fila) return tabla.slice(1);
  if (tabla.length && tabla[0].nombre === fila.nombre && tabla[0].lugar === fila.lugar) return tabla;
  return [fila].concat(tabla.slice(1));
}
// Sin límite en la pantalla; el tope de 100 solo evita un pedido desmedido. Si no llegan coordenadas, se conservan las que ya había.
function cleanPuntos_(lista, previos) {
  return lista.slice(0, 100).map(function (u) {
    u = u || {};
    var p = { nombre: clean_(u.nombre, 60), lugar: clean_(u.lugar, 120), lat: numeroGeo_(u.lat, 90), lng: numeroGeo_(u.lng, 180) };
    var antes = previos.filter(function (x) { return x.lugar === p.lugar && x.lat !== ''; })[0];
    if (p.lat === '' && p.lugar && antes) { p.lat = antes.lat; p.lng = antes.lng; }
    return p;
  }).filter(function (p) { return p.nombre || p.lugar; });
}
function guardarPuntos_(correo, puntos) {
  var ss = SpreadsheetApp.getActive(), s = ss.getSheetByName(SHEET_PUN);
  if (!s) { if (!puntos.length) return; s = ss.insertSheet(SHEET_PUN); headerStyle_(s.getRange(1, 1, 1, PHEAD.length).setValues([PHEAD])); }
  tablaPuntos_(correo).reverse().forEach(function (x) { s.deleteRow(x.row); });
  if (puntos.length) s.getRange(Math.max(s.getLastRow(), 1) + 1, 1, puntos.length, PHEAD.length).setValues(puntos.map(function (p) { return [correo, celda_(p.nombre), celda_(p.lugar), p.lat, p.lng]; }));
}

// ---------- ciudad y lugar de cada persona ----------
// La ciudad es obligatoria; el punto de encuentro es opcional (en la planilla, la columna "Un lugar que te guste").
// ubic: { ciudad, ciudadLat, ciudadLng, lugar, lugarLat, lugarLng } (lo que devuelve el buscador).
function numeroGeo_(v, max) { var n = Number(v); return v !== '' && v != null && isFinite(n) && Math.abs(n) <= max ? n : ''; }
function cleanUbic_(u, obligatoria) {
  u = u || {};
  var ciudad = clean_(u.ciudad, 80);
  if (!ciudad && obligatoria) fail_('Falta la ciudad.');
  var lugar = clean_(u.lugar, 120);
  return { ciudad: ciudad, ciudadLat: numeroGeo_(u.ciudadLat, 90), ciudadLng: numeroGeo_(u.ciudadLng, 180),
    lugar: lugar, lugarLat: lugar ? numeroGeo_(u.lugarLat, 90) : '', lugarLng: lugar ? numeroGeo_(u.lugarLng, 180) : '',
    apodoEntrada: clean_(u.apodoEntrada, 12) }; // solo lo mandan las pantallas de entrada
}
function normClave_(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim(); }
// El punto del mapa de una ciudad cuando la persona no eligió un lugar: la plaza de la pestaña Ciudades o, para una ciudad nueva, el punto que da Google.
function puntoCiudad_(ciudad, lat, lng) {
  if (!ciudad) return '';
  var sh = ciudadesSheet_(), n = sh.getLastRow() - 1, clave = normClave_(ciudad);
  var rows = n > 0 ? sh.getRange(2, 1, n, CHEAD.length).getValues() : [];
  for (var i = 0; i < rows.length; i++) {
    if (normClave_(rows[i][0]) !== clave) continue;
    if ((rows[i][2] === '' || rows[i][3] === '') && rows[i][1]) {
      // Plaza anotada a mano o de la lista inicial, todavía sin coordenadas: se busca una vez.
      var res = geocodificar_(rows[i][1] + ', ' + rows[i][0]);
      if (res[0] && res[0].geometry) { rows[i][2] = res[0].geometry.location.lat; rows[i][3] = res[0].geometry.location.lng; sh.getRange(i + 2, 3, 1, 2).setValues([[rows[i][2], rows[i][3]]]); }
    }
    if ((rows[i][2] === '' || rows[i][3] === '') && lat !== '' && lng !== '') { rows[i][2] = lat; rows[i][3] = lng; sh.getRange(i + 2, 3, 1, 2).setValues([[lat, lng]]); }
    return rows[i][2] !== '' && rows[i][3] !== '' ? rows[i][2] + ',' + rows[i][3] : '';
  }
  if (lat === '' || lng === '') return '';
  sh.getRange(n + 2, 1, 1, CHEAD.length).setValues([[ciudad, '', lat, lng, 'Google']]);
  return lat + ',' + lng;
}
// Lo que se escribe en la fila de la persona: ciudad, lugar y punto del mapa (el del lugar o, si no hay, el de la ciudad).
function ubicDeFila_(u) {
  if (!u) return { ciudad: '', lugar: '', punto: '' };
  if (u.punto != null && u.ciudadLat === undefined) return { ciudad: u.ciudad || '', lugar: u.lugar || '', punto: u.punto || '' };
  var punto = u.lugar && u.lugarLat !== '' && u.lugarLng !== '' ? u.lugarLat + ',' + u.lugarLng : puntoCiudad_(u.ciudad, u.ciudadLat, u.ciudadLng);
  var fila = { ciudad: u.ciudad, lugar: u.lugar, punto: punto };
  if (u.apodoEntrada) fila.apodo = u.apodoEntrada;
  return fila;
}
// Lo que pasa de una fila a otra de la misma persona, además del nombre y Lo que importa.
function perfilUbic_(p) { return { ciudad: p.ciudad, lugar: p.lugar, punto: p.punto, apodo: p.apodo || '', lugarNombre: p.lugarNombre || '' }; }
// apodo y lugarNombre solo se escriben si vienen: así no se borran cuando se guarda solo la ciudad.
function escribirUbic_(row, ub) {
  if (!ub) return;
  putCells_(sheet_(), HEAD, row, 11, [ub.ciudad || '', ub.lugar || '', ub.punto || '']);
  if (ub.apodo !== undefined) putCells_(sheet_(), HEAD, row, 15, [celda_(ub.apodo)]);
  if (ub.lugarNombre !== undefined) putCells_(sheet_(), HEAD, row, 16, [celda_(ub.lugarNombre)]);
}
function quitarVacante_(arbol, pos) {
  var t = treeById_(readTrees_(), arbol);
  if (!t || (t.vacantes || []).indexOf(pos) < 0) return;
  sheetArb_().getRange(t.row, physCol_(sheetArb_(), AHEAD, 12)).setValue(t.vacantes.filter(function (x) { return x !== pos; }).join(','));
}
function agregarVacante_(tree, pos) {
  var v = (tree.vacantes || []).slice(); if (v.indexOf(pos) < 0) v.push(pos);
  sheetArb_().getRange(tree.row, physCol_(sheetArb_(), AHEAD, 12)).setValue(v.join(','));
  tree.vacantes = v;
}

// ---------- buscador de lugares ----------
// Usa el buscador de lugares incorporado de Apps Script (Maps.newGeocoder), sin pegar enlaces de Google Maps.
var GEO_FALLO_ = false; // el buscador no respondió: no es lo mismo que no haber encontrado nada
function geocodificar_(q) {
  try {
    var r = Maps.newGeocoder().setLanguage('es').geocode(q);
    if (!r || (r.status !== 'OK' && r.status !== 'ZERO_RESULTS')) GEO_FALLO_ = true;
    return r && r.status === 'OK' ? (r.results || []) : [];
  } catch (e) { GEO_FALLO_ = true; return []; }
}
function parteGeo_(res, tipos) {
  var c = (res.address_components || []).filter(function (x) { return (x.types || []).some(function (t) { return tipos.indexOf(t) >= 0; }); })[0];
  return c ? c.long_name : '';
}
function nombreCiudadGeo_(res) {
  var loc = parteGeo_(res, ['locality', 'postal_town', 'administrative_area_level_2', 'administrative_area_level_1']);
  var pais = parteGeo_(res, ['country']);
  return [loc, pais].filter(function (x, i, a) { return x && a.indexOf(x) === i; }).join(', ');
}
function esZonaGeo_(res) {
  return (res.types || []).some(function (t) { return ['locality', 'political', 'country', 'administrative_area_level_1', 'administrative_area_level_2', 'postal_town', 'sublocality', 'neighborhood'].indexOf(t) >= 0; });
}
// Los dos países con más personas en la red, según las ciudades elegidas en el buscador («Montevideo, Uruguay»).
function paisesRed_() {
  var n = {}, nom = {};
  readAll_().forEach(function (p) { var x = String(p.ciudad || '').split(','); if (x.length < 2) return; var t = x[x.length - 1].trim(), k = normClave_(t); if (k) { n[k] = (n[k] || 0) + 1; nom[k] = nom[k] || t; } });
  return Object.keys(n).sort(function (a, b) { return n[b] - n[a]; }).slice(0, 2).map(function (k) { return nom[k]; });
}
// modo: 'ciudad' (para la ciudad de una persona), 'lugar' (un lugar dentro de la ciudad) o 'zona' (el lugar de un árbol: barrio, ciudad, región o país).
function buscarLugar(texto, modo, ciudad) {
  texto = clean_(texto, 80); ciudad = clean_(ciudad, 80);
  if (texto.length < 3) return [];
  var cache = CacheService.getScriptCache(), clave = 'busq_' + Math.floor(Date.now() / 6e4), n = Number(cache.get(clave) || 0);
  if (n >= 60) fail_('Hubo muchas búsquedas en este momento. Se puede volver a intentar en un minuto.');
  cache.put(clave, String(n + 1), 120);
  GEO_FALLO_ = false;
  var out = [], vistos = {};
  function sumar(nombre, dir, res) {
    var k = normClave_(nombre + '|' + dir); if (!nombre || vistos[k] || out.length >= 5 || !res.geometry) return;
    vistos[k] = 1; out.push({ nombre: nombre, dir: dir, lat: res.geometry.location.lat, lng: res.geometry.location.lng });
  }
  if (modo === 'lugar') {
    (ciudad ? geocodificar_(texto + ', ' + ciudad) : []).concat(geocodificar_(texto)).forEach(function (r) {
      var dir = clean_(r.formatted_address, 160); sumar(clean_(dir.split(',')[0], 120), dir, r);
    });
  } else {
    var agregar = function (r) {
      var nom = modo === 'ciudad' ? nombreCiudadGeo_(r) : clean_(r.formatted_address, 160).replace(/^\d{4,}\s+/, '');
      var dep = modo === 'ciudad' ? parteGeo_(r, ['administrative_area_level_1']) : '';
      sumar(nom, dep && normClave_(dep).indexOf(normClave_(nom.split(',')[0])) < 0 ? dep : '', r);
    };
    geocodificar_(texto).filter(esZonaGeo_).forEach(agregar);
    // Google da un solo sitio para muchos nombres («La Paloma» es una sala de Barcelona): se busca también en los países donde ya hay personas de la red.
    var clave1 = normClave_(texto.split(',')[0]);
    if (texto.indexOf(',') < 0) paisesRed_().forEach(function (pais) {
      if (normClave_(pais) === clave1) return;
      geocodificar_(texto + ', ' + pais).filter(esZonaGeo_).filter(function (r) { return normClave_(nombreCiudadGeo_(r).split(',')[0]).indexOf(clave1) >= 0; }).forEach(agregar);
    });
  }
  if (!out.length && GEO_FALLO_) fail_('El buscador de lugares no está respondiendo. Se puede volver a intentar en un rato.');
  return out;
}

// ---------- solicitar una convocatoria nueva (desde una convocatoria vencida) ----------
// El enlace de la convocatoria prueba que la persona recibió el correo, así que no hace falta confirmar de nuevo.
// La solicitud llega a quien convocó, ya asignada a la misma posición; si esa persona ya no está o la posición ya no está por convocar, llega a quien coordina, como cualquier otra.
function solicitarDesdeVencida(inv, nombre, loQueImporta, mensaje) {
  var info = inviteFrom_(inv);
  if (!info) fail_('Este enlace no es válido.');
  mensaje = clean_(mensaje, 400);
  var r = withLock_(function () {
    var raw = readAll_(true), all = readAll_(), tree = treeById_(readTrees_(), info.arbol);
    if (!tree) fail_('No encontramos ese árbol.');
    var people = peopleOf_(all, info.arbol), map = index_(people);
    var fila = peopleOf_(raw, info.arbol).filter(function (p) { return p.correo === info.correo; })[0];
    if (!info.vencida && !(fila && fila.vencida)) fail_('Esta convocatoria sigue vigente: se puede aceptar desde el correo.');
    var d = vencidaDe_(info, fila, peopleOf_(raw, info.arbol));
    var correo = info.correo;
    var act = rowsOf_(all, correo).filter(function (p) { return p.estado === 'Aceptada'; })[0];
    if (act) { nombre = act.nombre; loQueImporta = act.loQueImporta; } else { nombre = clean_(nombre, 60); loQueImporta = cleanLoQueImporta_(loQueImporta); needNombreLoQueImporta_(nombre, loQueImporta); }
    if (people.some(function (p) { return p.correo === correo; })) fail_('Ya estás en este árbol o tienes una convocatoria pendiente en él.');
    if (rowsOf_(all, correo).length >= MAX_ARBOLES) fail_('Ya estás en tres árboles, que es el máximo. Puedes sumarte a este cuando liberes uno.');
    if (readPedidos_().some(function (q) { return q.arbol === info.arbol && q.correo === correo && pedidoVigente_(q); })) fail_('Ya hay una solicitud tuya para sumarte a este árbol.');
    var convoco = d.invito ? map[d.invito] : null;
    var directa = !!(convoco && convoco.estado === 'Aceptada' && d.pos && !occupant_(map, d.pos));
    var q = { id: newToken_().slice(0, 12), arbol: info.arbol, nombre: nombre, correo: correo, loQueImporta: loQueImporta, mensaje: mensaje };
    var sh = sheetSum_(), row = Math.max(sh.getLastRow(), 1) + 1;
    putRow_(sh, QHEAD, row, [q.id, new Date(), info.arbol, nombre, correo, loQueImporta, mensaje, directa ? 'Asignada' : 'Pendiente', directa ? d.pos : '', directa ? d.invito : '', '', '']);
    return { q: q, directa: directa, convoco: convoco, pos: d.pos, de: d.de, dePos: d.invito, tree: tree, people: people };
  });
  try {
    if (r.directa) {
      sendAviso_(r.convoco.correo, r.q.nombre + ' quiere sumarse a tu tríada A' + depth_(r.pos) + ' en WhatMatters',
        [escHtml_(r.q.nombre) + ' tenía una convocatoria tuya a la posición ' + codPos_(r.pos) + ' del árbol «' + escHtml_(treeLabel_(r.tree, r.people)) + '», que venció, y solicita sumarse de nuevo.',
         'Lo que importa: <b>' + escHtml_(r.q.loQueImporta) + '</b>' + (r.q.mensaje ? '<br>Su mensaje: «' + escHtml_(r.q.mensaje) + '»' : ''),
         'En la app, junto a la solicitud, están las opciones para convocarla de nuevo o para avisar que no puedes.'],
        'Ver la solicitud', function () { return accessLink_(r.convoco.correo, 0, info.arbol); });
    } else { r.q.vencida = { de: r.de, dePos: r.dePos, pos: r.pos }; avisoPedido_(r.q); }
  } catch (e) {}
  return { directa: r.directa };
}
// La administradora puede corregir el nombre de cualquiera (en todos sus árboles).
function cambiarNombre(token, arbol, pos, nombre) {
  nombre = clean_(nombre, 60);
  if (!nombre) fail_('Falta el nombre.');
  return withLock_(function () {
    var all = readAll_();
    var yo = requireYo_(all, token);
    var target = peopleOf_(all, String(arbol || '')).filter(function (p) { return p.pos === String(pos) && p.estado === 'Aceptada'; })[0];
    if (!target) fail_('No encontramos a esa persona.');
    if (target.correo !== yo.correo && !yo.admin) fail_('Solo puedes cambiar tu propio nombre.');
    rowsOf_(all, target.correo).forEach(function (r) { if (r.estado === 'Aceptada') sheet_().getRange(r.row, physCol_(sheet_(), HEAD, 3)).setValue(nombre); });
    return true;
  });
}
// ---------- irse de un árbol ----------
// Quien se va deja su posición por convocar (con toda su cadena: 2.1, 2.1.1…, porque es la misma persona en cada alcance). La convocan las otras dos
// personas de su tríada y quien la acepte hereda la cadena. Las convocatorias que había hecho siguen valiendo, como convocatorias al árbol.
// Corre dentro del candado; devuelve lo que hace falta para mandar los avisos después.
function sacarDelArbol_(all, trees, arbol, target, que) {
  var tree = treeById_(trees, arbol), people = peopleOf_(all, arbol), map = index_(people), pos = target.pos;
  var companieras = companierasDe_(map, pos);
  var convocadas = people.filter(function (p) { return p.invito === pos && p.estado === 'Aceptada' && p.pos !== pos; });
  var destinatarias = [], vistas = {};
  companieras.concat(convocadas).forEach(function (p) { if (p.correo && p.correo !== target.correo && !vistas[p.correo]) { vistas[p.correo] = 1; destinatarias.push(p); } });
  var aviso = { tema: treeLabel_(tree, people), pos: pos, nombre: target.nombre, triada: correosDe_(companieras, target.correo), destinatarias: destinatarias, companieras: companieras.map(function (p) { return p.nombre; }) };
  sheet_().deleteRow(target.row);
  var restantes = people.filter(function (p) { return p.row !== target.row; });
  if (!restantes.some(function (p) { return p.estado === 'Aceptada'; })) {
    // No queda nadie aceptado: el árbol desaparece, con sus convocatorias pendientes.
    restantes.map(function (p) { return p.row; }).sort(function (a, b) { return b - a; }).forEach(function (r) { sheet_().deleteRow(r > target.row ? r - 1 : r); });
    restantes.forEach(function (p) { dropInvites_(p.correo, arbol); });
    if (tree) sheetArb_().deleteRow(tree.row);
    cerrarEscritos_(arbol); cerrarNovedades_(arbol);
  } else if (tree) {
    agregarVacante_(tree, pos);
    novedad_({ arbol: arbol, nombre: target.nombre, correos: [target.correo], que: (que || 'ya no está en el árbol') + '. La posición ' + codPos_(pos) + ' vuelve a Por convocar', pos: pos, ir: que ? 'acuerdo' : 'p:' + pos });
  }
  // Las solicitudes que le habían asignado vuelven a quien coordina.
  readPedidos_().forEach(function (q) { if (q.arbol === arbol && q.estado === 'Asignada' && q.asignado === pos) setPedido_(q, { estado: 'Pendiente', lugar: '', asignado: '' }); });
  // Si no le queda ningún árbol, se cierran sus sesiones.
  revisarAcuerdo_(arbol); // quizás solo faltaba su respuesta
  aviso.quedan = rowsOf_(all, target.correo).length - 1;
  if (aviso.quedan === 0) {
    var props = PropertiesService.getScriptProperties(), allp = props.getProperties();
    Object.keys(allp).forEach(function (k) {
      if (k.indexOf('tok_') === 0 && allp[k] === target.correo) props.deleteProperty(k);
      if (k.indexOf('acc_') === 0) { try { if (JSON.parse(allp[k]).correo === target.correo) props.deleteProperty(k); } catch (e) {} }
    });
  }
  return aviso;
}
// Cada persona puede irse de un árbol. Irse no tiene vuelta atrás: para volver hace falta una convocatoria nueva.
function irseDelArbol(token, arbol) {
  arbol = String(arbol || '');
  var aviso = withLock_(function () {
    var all = readAll_(), trees = readTrees_();
    var yo = requireYo_(all, token);
    var target = peopleOf_(all, arbol).filter(function (p) { return p.correo === yo.correo && p.estado === 'Aceptada'; })[0];
    if (!target) fail_('No estás en este árbol.');
    var av = sacarDelArbol_(all, trees, arbol, target);
    av.destinatarias.forEach(function (d) { d.arbol = arbol; });
    return av;
  });
  avisarSalida_(aviso, arbol);
  return { quedan: aviso.quedan };
}
function avisarSalida_(av, arbol) {
  avisarEsc_(av.triada, av.nombre + ' ya no está en el árbol · «' + av.tema + '»', ['La posición ' + codPos_(av.pos) + ' del árbol «' + escHtml_(av.tema) + '» vuelve a Por convocar.'], 'Ver el árbol', arbol);
}
// Tomar otro camino, en un solo paso: irse, o plantar otro árbol con el mismo tema (yéndose de este o siguiendo también).
function tomarOtroCamino(token, arbol, texto, planta, correo2, correo3, seguir) {
  arbol = String(arbol || ''); texto = textoLargo_(texto, '', true); seguir = !!(planta && seguir);
  var invitados = [normMail_(correo2), normMail_(correo3)];
  var r = withLock_(function () {
    var a = arbolParaEscribir_(token, arbol), nuevo = '';
    if (planta) {
      if (!a.tree.acordado) fail_('Este árbol todavía no tiene tema.');
      if (!invitados[0] || !invitados[1]) fail_('Para plantar el otro árbol hacen falta los correos de dos personas.');
      var all0 = readAll_(), yo = requireYo_(all0, token);
      validarPlantar_(all0, yo, invitados, seguir ? MAX_ARBOLES : MAX_ARBOLES + 1); // si se va, el lugar de este árbol se libera
      nuevo = plantar_(readTrees_(), yo);
      putCells_(sheetArb_(), AHEAD, treeById_(readTrees_(), nuevo).row, 2, [a.tree.tema, a.tree.lugar]);
    }
    var c = caminoPendiente_(a.esc, a.me.correo); if (c) setEsc_(c, 11, 'Retirado');
    appendEsc_({ arbol: arbol, tipo: 'Respuesta', clave: a.me.pos, nombre: a.me.nombre, correo: a.me.correo, texto: texto, estado: nuevo ? 'Hizo un fork' : 'Se fue', alc: a.ac.ronda, datos: nuevo ? { fork: nuevo } : null });
    if (seguir) {
      novedad_({ arbol: arbol, nombre: a.me.nombre, correos: [a.me.correo], que: 'plantó otro árbol con el mismo tema', pos: a.me.pos, todos: true, ir: 'acuerdo' });
      return { nuevo: nuevo };
    }
    var all = readAll_(), target = peopleOf_(all, arbol).filter(function (p) { return p.correo === a.me.correo; })[0];
    var av = sacarDelArbol_(all, readTrees_(), arbol, target, nuevo ? 'plantó otro árbol y ya no está en este' : 'tomó otro camino');
    av.destinatarias.forEach(function (d) { d.arbol = arbol; });
    return { nuevo: nuevo, aviso: av };
  });
  if (r.aviso) avisarSalida_(r.aviso, arbol);
  var errores = [];
  if (r.nuevo) invitados.forEach(function (c, i) { try { invitar(token, r.nuevo, String(i + 2), c); } catch (e) { errores.push('Posición ' + (i + 2) + ': ' + e.message); } });
  return { quedan: r.aviso ? r.aviso.quedan : 1, arbol: r.nuevo, errores: errores };
}
// La administradora puede quitar a alguien de un árbol: salen los mismos avisos que cuando alguien se va y la persona quitada recibe un correo.
function quitarPersona(token, arbol, pos) {
  pos = String(pos || ''); arbol = String(arbol || '');
  var aviso = withLock_(function () {
    var all = readAll_(), trees = readTrees_();
    var yo = requireYo_(all, token);
    if (!yo.admin) fail_('Solo la administradora puede hacer esto.');
    var target = peopleOf_(all, arbol).filter(function (p) { return p.pos === pos && p.estado === 'Aceptada'; })[0];
    if (!target) fail_('No encontramos a esa persona.');
    var av = sacarDelArbol_(all, trees, arbol, target);
    av.destinatarias.forEach(function (d) { d.arbol = arbol; });
    av.correo = target.correo;
    return av;
  });
  try {
    sendMail_(aviso.correo, 'Ya no estás en el árbol «' + aviso.tema + '» de WhatMatters',
      ['Tu posición en el árbol «' + escHtml_(aviso.tema) + '» volvió a Por convocar. Si quieres saber más, se puede escribir a whatmatters.pro@gmail.com.',
       aviso.quedan > 0 ? 'Sigues participando en tus otros árboles.' : 'Para volver hace falta una convocatoria nueva.'], '', '');
  } catch (e) {}
  return true;
}

// ---------- vencimiento de convocatorias ----------
// Una convocatoria vence a los 7 días; al 5.º día sale un recordatorio (a quien fue convocada y a quien convocó) y ninguna vence sin aviso.
// Al vencer se borra la fila: la posición vuelve a Por convocar y quien convocó puede volver a convocar, incluso a la misma persona.
// La tarea diaria se instala ejecutando instalarTareaDiaria una vez desde el editor.
// La tarea automática no sabe a qué página corresponde la app: sin WEB_, Google le daba una dirección que ya no existe.
function revisarConvocatorias() {
  WEB_ = WEBS.principal;
  try { copiaSemanal_(); } catch (e) { Logger.log('No se pudo copiar la planilla: ' + e.message); } // primero, y sin frenar lo demás
  try { procesarVencimientos_(); } finally { try { revisarRespuestas_(); } finally { resumenDiario_(); } }
}
// ---------- copia automática de la planilla ----------
// Una vez por semana, en una carpeta privada del Drive de la administradora. Quedan las últimas cuatro copias automáticas.
// Solo se borran las que hizo esta función (se guardan sus códigos): las hechas a mano no se tocan.
var CARPETA_COPIAS = 'WhatMatters · copias automáticas', COPIAS_MAX = 4;
function carpetaCopias_(props) {
  var id = props.getProperty('copias_carpeta');
  if (id) { try { var f = DriveApp.getFolderById(id); if (!f.isTrashed()) return f; } catch (e) {} }
  var nueva = DriveApp.createFolder(CARPETA_COPIAS);
  props.setProperty('copias_carpeta', nueva.getId());
  return nueva;
}
function copiaSemanal_(ya) {
  var props = PropertiesService.getScriptProperties();
  // Seis días y medio: la tarea corre una vez por día y no siempre a la misma hora exacta.
  if (!ya && Date.now() - Number(props.getProperty('copias_ultima') || 0) < 6.5 * 864e5) return false;
  var nombre = 'WhatMatters planilla · copia automática ' + Utilities.formatDate(new Date(), 'America/Montevideo', 'yyyy-MM-dd');
  var copia = DriveApp.getFileById(SpreadsheetApp.getActive().getId()).makeCopy(nombre, carpetaCopias_(props));
  var ids = json_(props.getProperty('copias_ids'), []);
  ids.push(copia.getId());
  while (ids.length > COPIAS_MAX) { var vieja = ids.shift(); try { DriveApp.getFileById(vieja).setTrashed(true); } catch (e) {} }
  props.setProperty('copias_ids', JSON.stringify(ids));
  props.setProperty('copias_ultima', String(Date.now()));
  return true;
}
// Para ejecutar desde el editor: pide el permiso de Drive la primera vez y deja hecha una copia.
function copiarPlanilla() {
  soloAdministradora_();
  copiaSemanal_(true);
  Logger.log('Copia hecha en la carpeta «' + CARPETA_COPIAS + '».');
}
function instalarTareaDiaria() {
  soloAdministradora_();
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'revisarConvocatorias') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('revisarConvocatorias').timeBased().everyDays(1).atHour(9).inTimezone('America/Montevideo').create();
  Logger.log('Tarea diaria instalada: revisa las convocatorias todos los días a las 9 (hora de Montevideo).');
}
function procesarVencimientos_() {
  var trabajo = withLock_(function () {
    var raw = readAll_(true), ahora = Date.now(), recordar = [], vencer = [];
    raw.forEach(function (p) {
      if (p.estado !== 'Convocada' || !p.fInvMs) return;
      if (p.vencida) vencer.push(p);
      else if (!p.rec && ahora - p.fInvMs >= DIAS_RECORDATORIO * 864e5) recordar.push(p);
    });
    if (!recordar.length && !vencer.length) return null;
    var trees = readTrees_();
    recordar.forEach(function (p) { sheet_().getRange(p.row, physCol_(sheet_(), HEAD, 14)).setValue(new Date(ahora)); p.rec = ahora; });
    // Se arman los avisos antes de borrar, con los datos de la fila y del árbol.
    function datos(p) {
      var gente = peopleOf_(raw.filter(function (x) { return !x.vencida || x.row === p.row; }), p.arbol), tree = treeById_(trees, p.arbol);
      var conv = quienesConvocaron_(gente.filter(function (x) { return !x.vencida; }), p.invito);
      var primero = conv[0];
      return { p: p, tree: tree, label: treeLabel_(tree, gente.filter(function (x) { return !x.vencida; })), conv: conv, de: primero && primero.pos === p.invito ? primero.nombre : '', hasta: fmtDate_(new Date(vencimientoMs_(p))) };
    }
    var r = recordar.map(datos), v = vencer.map(datos);
    v.forEach(function (d) { marcarVencida_(d.p, d.de); });
    vencer.map(function (p) { return p.row; }).sort(function (a, b) { return b - a; }).forEach(function (row) { sheet_().deleteRow(row); });
    return { recordar: r, vencer: v };
  });
  if (!trabajo) return 0;
  trabajo.recordar.forEach(function (d) {
    var p = d.p, enlace = inviteLinkVigente_(p.correo, p.arbol);
    try {
      var lineas = inviteLines_(d.de || 'Alguien', p.pos, d.tree, d.de ? p.invito : ''); lineas.splice(lineas.length - 1, 0, 'Esta convocatoria vence el ' + d.hasta + '.');
      sendMail_(p.correo, 'Recordatorio: ' + (d.de || 'una persona') + ' te convocó a su tríada en WhatMatters', lineas, 'Ver la convocatoria', enlace);
    } catch (e) {}
    d.conv.forEach(function (c) {
      try {
        sendAviso_(c.correo, 'Tu convocatoria a ' + p.correo + ' vence el ' + d.hasta,
          ['Tu convocatoria a ' + escHtml_(p.correo) + ' para la posición ' + codPos_(p.pos) + ' vence el ' + d.hasta + '. Se puede reenviar desde la app.'], 'Ver el árbol', function () { return accessLink_(c.correo, 0, p.arbol); });
      } catch (e) {}
    });
  });
  trabajo.vencer.forEach(function (d) {
    var p = d.p, u = appUrl_(), enlace = '';
    var props = PropertiesService.getScriptProperties(), todas = props.getProperties();
    Object.keys(todas).forEach(function (k) { if (!enlace && k.indexOf('inv_') === 0) { var x = inviteFrom_(k.slice(4)); if (x && x.vencida && x.correo === p.correo && x.arbol === p.arbol) enlace = u ? u + '?inv=' + k.slice(4) : ''; } });
    if (!enlace) enlace = u ? u + '?inv=' + (function () { var k = newToken_(); props.setProperty('inv_' + k, JSON.stringify({ correo: p.correo, arbol: p.arbol, vencida: true, pos: p.pos, invito: p.invito, de: d.de })); return k; })() : '';
    d.conv.forEach(function (c) {
      try {
        sendAviso_(c.correo, 'Venció la convocatoria a ' + p.correo,
          ['La convocatoria a ' + escHtml_(p.correo) + ' para la posición ' + codPos_(p.pos) + ' venció. La posición vuelve a Por convocar y se puede convocar de nuevo, también a la misma persona.'], 'Ver el árbol', function () { return accessLink_(c.correo, 0, p.arbol); });
      } catch (e) {}
    });
    try {
      var donde = d.tree && d.tree.acordado && d.tree.tema ? 'del árbol «' + escHtml_(d.tree.tema) + '» de WhatMatters' : 'semilla de un árbol nuevo de WhatMatters';
      sendMail_(p.correo, 'Venció la convocatoria a WhatMatters',
        ['Hola:', 'La convocatoria de ' + escHtml_(d.de ? conCod_(d.de, p.invito) : 'una persona') + ' a su tríada ' + donde + ' venció.', 'Para sumarse hace falta una convocatoria nueva. Puedes solicitarla aquí:'], 'Solicitar sumarme', enlace);
    } catch (e) {}
  });
  return trabajo.vencer.length;
}
// El enlace de una convocatoria que sigue vigente (el mismo del correo original, si existe).
function inviteLinkVigente_(correo, arbol) {
  var u = appUrl_(); if (!u) return '';
  var props = PropertiesService.getScriptProperties(), todas = props.getProperties(), k = '';
  Object.keys(todas).forEach(function (x) { if (!k && x.indexOf('inv_') === 0) { var d = inviteFrom_(x.slice(4)); if (d && !d.vencida && d.correo === correo && d.arbol === arbol) k = x.slice(4); } });
  return u + '?inv=' + (k || newInvite_(correo, arbol));
}

// Las funciones de mantenimiento solo corren desde el editor (o la administradora), nunca desde la app de otra persona.
function soloAdministradora_() {
  var u = ''; try { u = normMail_(Session.getActiveUser().getEmail()); } catch (e) {}
  if (!u || u !== adminMail_()) fail_('Esto solo se puede ejecutar desde el editor de Apps Script.');
}
// Para Virginia: borra a todas las personas, árboles y sesiones. Ejecutar desde el editor.
function reiniciarRed() {
  soloAdministradora_();
  withLock_(function () {
    var s = sheet_(), last = s.getLastRow();
    if (last > 1) s.deleteRows(2, last - 1);
    var a = sheetArb_();
    if (a && a.getLastRow() > 1) a.deleteRows(2, a.getLastRow() - 1);
    var q = SpreadsheetApp.getActive().getSheetByName(SHEET_SUM);
    if (q && q.getLastRow() > 1) q.deleteRows(2, q.getLastRow() - 1);
    var nv = SpreadsheetApp.getActive().getSheetByName(SHEET_NOV);
    if (nv && nv.getLastRow() > 1) nv.deleteRows(2, nv.getLastRow() - 1);
    var es = sheetEsc_();
    if (es && es.getLastRow() > 1) es.deleteRows(2, es.getLastRow() - 1);
    var pu = SpreadsheetApp.getActive().getSheetByName(SHEET_PUN);
    if (pu && pu.getLastRow() > 1) pu.deleteRows(2, pu.getLastRow() - 1);
  });
  var props = PropertiesService.getScriptProperties();
  var all = props.getProperties();
  Object.keys(all).forEach(function (k) { if (k.indexOf('tok_') === 0 || k.indexOf('inv_') === 0 || k.indexOf('acc_') === 0) props.deleteProperty(k); });
  Logger.log('Red reiniciada.');
}

// Migración de vocabulario: 'Invitada' pasa a 'Convocada' y 'Activa' a 'Aceptada' (Personas y Quieren sumarse); en Personas las cabeceras dicen Convocó y Fecha de convocatoria;
// en Árboles, Tema y Propuesta: tema (antes Nombre y Propuesta: nombre).
// El código ya lee los dos valores, así que se puede ejecutar en cualquier momento. Es seguro repetirla.
function migrarConvocadas_() {
  withLock_(function () {
    var s = sheet_();
    if (s) {
      var n = s.getLastRow() - 1;
      if (n > 0) {
        var col = s.getRange(2, physCol_(s, HEAD, 6), n, 1), vals = col.getValues();
        if (vals.some(function (r) { return r[0] !== legado_(r[0]); })) col.setValues(vals.map(function (r) { return [legado_(r[0])]; }));
      }
      s.getRange(1, physCol_(s, HEAD, 5)).setValue(HEAD[4]);
      s.getRange(1, physCol_(s, HEAD, 7)).setValue(HEAD[6]);
    }
    var a = sheetArb_();
    if (a) { a.getRange(1, physCol_(a, AHEAD, 2)).setValue(AHEAD[1]); if (physCol_(a, AHEAD, 7)) a.getRange(1, physCol_(a, AHEAD, 7)).setValue(AHEAD[6]); }
    var q = SpreadsheetApp.getActive().getSheetByName(SHEET_SUM);
    if (q) {
      var m = q.getLastRow() - 1;
      if (m > 0) {
        var cq = q.getRange(2, physCol_(q, QHEAD, 8), m, 1), vq = cq.getValues();
        if (vq.some(function (r) { return r[0] !== legado_(r[0]); })) cq.setValues(vq.map(function (r) { return [legado_(r[0])]; }));
      }
    }
  });
}
function migrarConvocadas() { soloAdministradora_(); ensureSetup_(); migrarConvocadas_(); Logger.log('Migración hecha.'); }
function migrarVocabulario() { migrarConvocadas(); }

// Deja la planilla con lo que usa la app y reescribe "Cómo se juega". Se puede ejecutar de nuevo desde el editor cuando cambian las reglas.
function ordenarPlanilla() {
  soloAdministradora_();
  ensureSetup_();
  migrarConvocadas_();
  var ss = SpreadsheetApp.getActive();
  ['Propuesta', 'Árbol', 'Decisiones', 'Apoyos', 'RCE'].forEach(function (n) { var sh = ss.getSheetByName(n); if (sh) ss.deleteSheet(sh); });
  AHEAD.forEach(function (h, i) { var c = physCol_(sheetArb_(), AHEAD, i + 1); if (c) headerStyle_(sheetArb_().getRange(1, c).setValue(h)); });
  sheetSum_();
  var g = ss.getSheetByName('Cómo se juega') || ss.insertSheet('Cómo se juega');
  g.clear(); g.getRange('A:B').breakApart();
  var rows = [
    ['WhatMatters: cómo se juega', ''],
    ['Un juego serio y emocionante que recompensa nuestra habilidad para ponernos de acuerdo en lo importante.', ''],
    ['', ''],
    ['Reglas', ''],
    ['1', 'Se requiere una invitación para empezar y que te importe algún tema.'],
    ['2', 'Se juega formando "árboles" y "bosques" que crecen multiplicando por tres.'],
    ['3', 'Se recompensa a quienes logran los mayores y mejores acuerdos.'],
    ['', ''],
    ['Cómo funciona hoy', ''],
    ['Tríada', 'Grupo de tres posiciones. La primera de cada árbol es la semilla: posiciones 1, 2 y 3.'],
    ['Entrar', 'Solo con convocatoria por correo. La primera vez, cada persona escribe su nombre y Lo que importa (al menos una palabra). Desde Mi perfil se puede cambiar y sumar hasta tres temas.'],
    ['Varios árboles', 'Cada persona puede estar en hasta tres árboles, con el mismo perfil. Cualquiera que ya esté en un árbol puede plantar uno nuevo: ocupa la posición 1 y convoca a las posiciones 2 y 3.'],
    ['Tema del árbol', 'Lo acuerdan conversando las tres personas de la semilla. Quien está en la posición 1 lo anota en la app, con su lugar, y lo puede modificar siempre. Hasta que esté anotado no se abren las tríadas siguientes.'],
    ['Quieren sumarse', 'Quien quiere sumarse a un árbol deja un pedido desde la app. La persona 1 del árbol recibe el aviso por correo y decide en qué posición se sumaría: si la posición es suya, convoca en el momento; si es de otra persona, esa persona recibe el aviso para convocar. Los pedidos vencen a los 30 días.'],
    ['Tu tríada', 'Cada persona tiene su propia tríada en la altura siguiente: sigue ocupando la primera posición (quien está en 1 también está en 1.1) y convoca a las otras dos (1.2 y 1.3).'],
    ['Tríadas siguientes', 'Las tríadas que siguen en la cadena de cada persona (1.1.1, 1.1.2, 1.1.3…) se abren cuando se completa la anterior.'],
    ['Altura', 'Cada nivel multiplica por tres las posiciones: altura 1 = 3, altura 2 = 9, altura 3 = 27, y así.'],
    ['Árbol', 'Cuando se completa la altura 2 (9 personas) ya es un árbol. Desde ahí la semilla pasa a llamarse Tronco.'],
    ['Volver a entrar', 'Desde la app se pide un correo con un botón para entrar y un código (sirven una vez y vencen en 15 minutos).'],
    ['Transparencia', 'Todas las personas de la red pueden ver todos los árboles: nombres, Lo que importa a cada quien y sus posiciones. Los correos son privados: solo los ve la administradora en esta planilla (y quien convocó, mientras la convocatoria está pendiente).'],
    ['Administradora', 'Quien creó la red. Puede corregir nombres, cancelar convocatorias y quitar a personas que no tengan a nadie en sus tríadas, en cualquier árbol.'],
    ['', ''],
    ['La pestaña Personas', ''],
    ['', 'Una fila por persona y por árbol: quien está en dos árboles tiene dos filas.'],
    ['Posición', 'Posición en su árbol: 1, 2, 1.2, 2.1.3…'],
    ['Alcance de entrada', 'En qué altura entró la persona (cuántos números tiene su posición).'],
    ['Nombre', 'Cómo la ve el resto.'],
    ['Correo', 'Con el que entra. No se muestra en la app.'],
    ['Convocada por (posición)', 'Posición de quien la convocó, en el mismo árbol.'],
    ['Estado', 'Convocada (todavía no aceptó) o Aceptada.'],
    ['Fecha de convocatoria / de entrada', 'Cuándo la convocaron y cuándo entró.'],
    ['Lo que importa', 'Hasta tres temas, separados por un punto medio: lo que la persona escribió al entrar o en Mi perfil.'],
    ['Árbol', 'El código del árbol (t1, t2…), el mismo de la pestaña Árboles.'],
    ['', ''],
    ['La pestaña Árboles', ''],
    ['Árbol', 'Código del árbol.'],
    ['Tema, Lugar', 'Lo acordado por la semilla. Vacío mientras no hay acuerdo.'],
    ['Estado', 'Sin tema o Tema acordado.'],
    ['Plantó (correo), Fecha', 'Quién plantó la semilla y cuándo.'],
    ['Propuesta', 'Columnas del mecanismo anterior para acordar el tema. Ya no se usan.'],
    ['La pestaña Quieren sumarse', 'Los pedidos para sumarse a cada árbol: quién, Lo que importa a esa persona, su mensaje, el estado (Sin confirmar, Pendiente, Asignada, Convocada o Cerrada) y la posición elegida.'],
    ['', 'La app escribe estas pestañas. Conviene no editarlas a mano: para corregir algo, usar las herramientas de administradora de la app.'],
    ['', ''],
    ['Todavía no está en la app', ''],
    ['Bosques', 'Árboles que se unen por abajo; la tríada que los une se llama micorriza.'],
    ['Recompensas', 'Para quienes logran los mayores y mejores acuerdos.']
  ];
  g.getRange(1, 1, rows.length, 2).setValues(rows).setVerticalAlignment('top').setFontFamily('Arial').setFontSize(11);
  g.setColumnWidth(1, 220); g.setColumnWidth(2, 640);
  g.getRange(1, 1, rows.length, 2).setWrap(true);
  g.getRange('A1').setFontSize(16).setFontWeight('bold');
  g.getRange('A1:B1').merge(); g.getRange('A2:B2').merge();
  rows.forEach(function (r, i) {
    if (r[0] && !r[1] && i > 1) g.getRange(i + 1, 1, 1, 2).merge().setFontWeight('bold').setBackground('#1F4E3D').setFontColor('#FFFFFF');
    else if (r[0] && r[1]) g.getRange(i + 1, 1).setFontWeight('bold');
  });
  g.setFrozenRows(0);
  Logger.log('Planilla ordenada.');
}
