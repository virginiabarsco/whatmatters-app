# Arma la versión de la app que vive fuera de Google (GitHub Pages) a partir de app/Index.html.
# Uso: python3 web/construir.py  → docs/index.html (implementación principal) y docs/prueba/index.html (prueba)
import os
RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SITIOS = {
    'principal': 'https://script.google.com/macros/s/AKfycbz5JrZew87Yr1pVm9h6yWotEfMl3RbiGMLQRP4g3C7sBgfDi-0wMxtvPyOIA1--4N1dBQ/exec',
    'prueba': 'https://script.google.com/macros/s/AKfycbwkovsL_-gWgo74ZszytqWGzyP2nZioPtvNda-91HYio5Bz_A5So32rmm0iJWTyJEvO4A/exec',
}
# Los valores que dentro de Google pone la plantilla, leídos de la dirección y con la misma limpieza que doGet.
PARAMS = {'inv': ('inv', 'a-f0-9', 40), 'acc': ('acc', 'a-f0-9', 40), 'conf': ('conf', 'a-f0-9', 40), 'arb': ('arbol', 'a-z0-9', 12)}

# Las claves de los enlaces se borran de la barra apenas se leen. Quedan en el historial de esa pestaña,
# así que recargar la página no pierde la convocatoria.
CLAVES = """var CLAVES = (function () {
  var q = new URLSearchParams(location.search), c = {}, hay = false;
  ['inv', 'acc', 'conf'].forEach(function (k) { if (q.has(k)) { c[k] = q.get(k); q.delete(k); hay = true; } });
  if (!hay) return (history.state && history.state.wm) || {};
  var r = q.toString();
  try { history.replaceState({ wm: c }, '', location.pathname + (r ? '?' + r : '') + location.hash); } catch (e) {}
  return c;
})();
"""

def cambiar(s, viejo, nuevo):
    assert s.count(viejo) == 1, 'No se encontró (o está repetido): ' + viejo
    return s.replace(viejo, nuevo)

fuente = open(os.path.join(RAIZ, 'app', 'Index.html'), encoding='utf-8').read()
for web, api in SITIOS.items():
    s = fuente
    s = cambiar(s, 'var INV = ', CLAVES + 'var INV = ')
    for var, (nombre, letras, largo) in PARAMS.items():
        origen = "new URLSearchParams(location.search).get('arbol')" if nombre == 'arbol' else 'CLAVES.%s' % nombre
        s = cambiar(s, '<?!= JSON.stringify(%s) ?>' % var,
                    "(%s || '').replace(/[^%s]/g, '').slice(0, %d)" % (origen, letras, largo))
    s = cambiar(s, "var API_URL = '', WEB = '';", "var API_URL = '%s', WEB = '%s';" % (api, web))
    s = cambiar(s, '<base target="_top">\n', '' if web == 'principal' else '<meta name="robots" content="noindex">\n')
    assert '<?' not in s
    destino = os.path.join(RAIZ, 'docs') if web == 'principal' else os.path.join(RAIZ, 'docs', web)
    os.makedirs(destino, exist_ok=True)
    open(os.path.join(destino, 'index.html'), 'w', encoding='utf-8').write(s)
    print('Listo:', os.path.relpath(os.path.join(destino, 'index.html'), RAIZ))
