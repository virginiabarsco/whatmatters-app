# WhatMatters · historial de las notas

Texto completo de `NOTAS.md` tal como estaba el 27 de diciembre de 2026, antes de acortarlo. Sirve para saber cuándo y por qué se decidió algo. **No describe lo vigente:** muchas reglas de acá fueron reemplazadas. Lo vigente está en `NOTAS.md` (la app) y en el doc de reglas que se enlaza ahí.

---

# WhatMatters · nota de traspaso

Para retomar el trabajo en una conversación nueva. Última actualización: 26 de diciembre de 2026. **La principal y la prueba están en la versión 92.** **Empezar por "PRÓXIMO PASO".** Algunas secciones de más abajo describen estados anteriores (los avisos «la principal no se toca» quedaron superados).

**Paso a la principal (26 dic, 22:15, pedido de Virginia):** la implementación principal pasó de la 70 a la **92**, la misma de la prueba; `docs/index.html` publicado; los avisos diarios llevan a la principal (`WEB_ESCRITURA = 'principal'`, guardado en el editor; las versiones implementadas no cambian por esto). Copia de la planilla en Drive: «WhatMatters planilla — copia antes de pasar a la principal (26 dic 2026)». **Quedó sin hacer, para programar y revisar en la prueba antes:** renombrar columnas de Personas («Alcance de entrada» a altura y «Un lugar que te guste» a «Un posible punto de encuentro», con los nombres viejos en `COL_ALT`); códigos «Árbol 1», «Árbol 2»…; borrar las cuatro columnas sin uso de Árboles; nombre del archivo de la planilla. Al publicar en adelante: `docs/index.html` se sube solo cuando ella pida la principal.

**Pantalla de entrada (decidido por Virginia el 27 dic; PUBLICADO EN LA PRUEBA, versión 93; la principal en la 92; falta su revisión):** vale para todas las pantallas donde entra alguien nuevo (convocatoria, convocatoria vencida, ocupar tu posición, entrar con código, solicitud para sumarse).
- Sumar «Apodo» debajo del nombre (opcional, 12 caracteres, misma explicación que en Mi perfil). Sale «Así te va a ver el resto de la red».
- «A2 P3.3» en lugar de «posición 3.3», también en el correo de la convocatoria.
- 1a: un campo de tema y un botón «Sumar otro tema», hasta tres. 2a: «Aceptar» y «Ahora no» juntos y chicos. 3a: aviso a quien convoca: «Convocatoria enviada. Si no la ve(s), puede estar en Spam.». Las solicitudes (vencida y «Quiero sumarme») no piden apodo: se pide al aceptar.
- **Planilla en dos pasos.** Paso 1 (hecho, v93): el código entiende los nombres de antes y de después (columnas, «Árbol 1», columnas sin uso ausentes). Paso 2, al pasar a la principal la misma versión: copia de seguridad, renombrar «Altura de entrada» y «Un posible punto de encuentro», pasar t1… a «Árbol 1»… en todas las pestañas con columna Árbol, y borrar las cuatro columnas sin uso de Árboles.
- El punto de encuentro queda solo en Mi perfil. El remitente propio sigue pendiente, sin apuro.
- **Versión 94 en la prueba (27 dic, 10:50):** «Lo que importa» igual al entrar, en Mi perfil y en las solicitudes (un campo a la vista y «Sumar otro tema»; «Los temas en los que quieres participar, de uno a tres. Alcanza con una palabra.»); reenviar espera 1 minuto («Se reenvió hace menos de un minuto. Puede estar en Spam.»); antes de «Aceptar»: «Una vez adentro, en el botón con tu nombre se puede cambiar todo esto y sumar un posible punto de encuentro.»

**Estética ciberpunk (oscuro) y solarpunk (claro), 22 dic 2026:** implementada en app/Index.html y probada en la simulación; **publicada en la prueba como versión 58** (la prueba ya tenía el bloque Sierpinski en la 57); falta la revisión de Virginia; la principal no se tocó. Efectos de neón y vidrio en el árbol: etapa siguiente. Ajuste posterior (borde de los botones secundarios y «Ver cómo se juega», commit 08608d1): publicado en la prueba como versión 59.

## PRÓXIMO PASO (23 dic 2026): mudanza a whatmatters.pro

**Estado:** la prueba está en la **versión 67** (22 dic 2026), igual a `app/` de este repositorio. La principal no se tocó. Virginia aprobó empezar por la mudanza y dio el sí para hacer el paso 1 en la app de prueba.

**Avance del paso 1 (23 dic 2026):** `doPost` con lista cerrada publicado en la **prueba como versión 68**; la principal sigue en la 56. Probado desde afuera de Google (example.com): `getState` responde en unos 3 segundos y una función fuera de la lista queda rechazada. La página de prueba está en `docs/conexion.html`. **Paso 1 hecho:** GitHub Pages activado (rama `main`, carpeta `/docs`); https://virginiabarsco.github.io/whatmatters-app/conexion.html funciona (4 árboles en 3,3 s). Sigue el paso 2, con el sí de Virginia.

**Paso 2 publicado en la prueba (23 dic 2026):** versión **69** en Apps Script y la página nueva en https://virginiabarsco.github.io/whatmatters-app/prueba/. La principal sigue en la 56. **Falta la revisión de Virginia.**
- La página se arma desde `app/Index.html` con `python3 web/construir.py` (deja `docs/prueba/index.html`; subirlo a `main` es publicarlo). Prueba automática: `test/regresion-web.js`.
- Decidido: los correos enviados al usar la página nueva llevan a ella (`WEBS` en `Code.gs`); los recordatorios automáticos y la app de Google siguen igual. La portada aparece sin esperar datos. Las claves de los enlaces se borran de la barra de direcciones.
- Al conectar el dominio: actualizar `WEBS` y agregar la principal en `web/construir.py` cuando Virginia lo pida.

**Paso 3, dominio conectado (24 dic 2026):** https://whatmatters.pro (principal) y https://whatmatters.pro/prueba funcionan con https ("Enforce HTTPS" activado). La implementación principal pasó a la versión **69** (la misma de la prueba; antes 56).
- DNS en DonDominio, solo dos registros cambiados: `whatmatters.pro` ANAME (antes `hostingsrv114.dondominio.com`) y `www` CNAME (antes `hostingsrv114.dondominio.com.`), los dos ahora a `virginiabarsco.github.io`. Para volver atrás, restaurar esos valores y quitar `docs/CNAME`. El correo y el resto no se tocaron.
- **Versión 70 en la prueba y en la principal (24 dic 2026):** los correos enviados desde whatmatters.pro llevan a whatmatters.pro, y los de la prueba a /prueba. Paso 3 terminado.
- **Postergado por Virginia (24 dic 2026): que los correos no salgan de su Gmail personal ni dependan de ella.** Propuesto, sin decidir: enviar con Resend desde una dirección @whatmatters.pro, con la cuenta de Google del proyecto como dueña y receptora de respuestas; más adelante pasar a esa cuenta la planilla, la app, GitHub y DonDominio. No avanzar hasta que ella lo retome.
- Después: mejoras de detalle que Virginia va anotando; luego paso 4.

**Qué se decidió**
- Las pantallas se mudan a **whatmatters.pro** (la app completa, no solo una landing; reemplaza la idea de noviembre). La planilla, los correos y las reglas siguen en Apps Script.
- Alojamiento propuesto: GitHub Pages desde este repositorio público. Dominio comprado en **DonDominio**.
- Direcciones propuestas: `whatmatters.pro` para la gente y `whatmatters.pro/prueba` para que Virginia revise los cambios.
- La app actual en Google sigue funcionando durante toda la mudanza.

**Pasos**
1. **Probar la conexión** desde afuera de Google con una página mínima, solo contra la implementación de prueba. Hoy todo pasa por `call()` en `Index.html` (`google.script.run`). La idea es agregar un `doPost` en `Code.gs` que reciba JSON como `text/plain` (Apps Script no responde OPTIONS, así que hay que evitar la consulta previa de CORS) y devuelva JSON con `ContentService`. Usar una **lista cerrada** de las funciones que llama la app; ninguna otra se puede invocar.
2. **Pasar la app** a la dirección provisoria de GitHub y que Virginia la revise ahí. Resolver: los cuatro valores que hoy pone la plantilla (`inv`, `acc`, `conf`, `arbol`) se leen de la dirección; `appUrl_()` arma los enlaces de los correos y tiene que apuntar a la dirección nueva según sea prueba o principal; los enlaces ya enviados tienen que seguir funcionando; cada persona vuelve a entrar una vez. Corregir la pantalla de carga: dice WHATMATTERS porque `.top` pasa el texto a mayúsculas; tiene que verse el logo y "WhatMatters". Conviene que la portada aparezca sin esperar los datos.
3. **Conectar el dominio** en DonDominio: lo hace Virginia con guía, o Claude en su navegador con su sesión abierta. Nunca pedirle la contraseña. Avisarle antes de cambiar nada en el dominio.
4. Seguir con las pantallas de escritura.

No pasar nada a la principal ni conectar el dominio sin su pedido explícito.

## Textos (22 y 23 dic 2026)

- **Frase de la portada (cerrada, reemplaza al lema):** "La red social y económica con recompensas que crecen cuando nos ponemos de acuerdo en lo importante." En compu, dos renglones, con corte después de "crecen"; en celular, cuatro: "La red social y económica / con recompensas que crecen / cuando nos ponemos de acuerdo / en lo importante."
- El primer botón dice "Ver cómo funciona" y la pantalla se titula "Cómo funciona" (publicado en la versión 67).
- Lo que crece con el acuerdo es lo que recibe cada persona y también el total del árbol.
- **Pendiente:** el texto de "Cómo funciona". Hay una primera propuesta en el chat del 22 dic, sin aprobar. Tiene que decir que el fruto y las recompensas todavía no están en la app. Cuando se cierre, cambiar también el lema viejo en `README.md` y en la hoja "Cómo se juega" (`Code.gs`).

## Escritura: aportes y acuerdos (23 dic 2026, en revisión)

Las reglas están en el doc "WhatMatters: el árbol, el bosque y cómo se decide" (https://claude.ai/artifact/M23v9skuGWTJodWadzrLT1), sección "Acuerdos del 23 de diciembre de 2026". Resumen: cada persona escribe un **aporte** por árbol, al entrar; cada tríada tiene un **acuerdo**, que una persona escribe y las otras dos aceptan. En el dibujo, el aporte va en el triángulo de la persona y el acuerdo en la unión. Las pantallas se diseñan después de la mudanza, con Opus.

**Decidido por Virginia el 24 dic 2026 (diseño, sin implementar):**
- El aporte se escribe ya adentro del árbol, en una tarjeta arriba del dibujo, y se puede dejar para después. Antes del campo se ve el acuerdo de la tríada de la que viene.
- Aportes y acuerdos los puede leer cualquiera que vea la red.
- El aporte se puede modificar siempre. Se muestra el historial y si cambió después de haber acordado.
- El acuerdo lo escribe cualquiera de las tres, la primera que empieza; queda hecho cuando las otras dos lo aceptan. Se ve al tocar la unión, que se ilumina cuando está hecho.
- Sin límite de largo, con un aviso que recomienda la mayor brevedad y concreción posible. Hay un espacio para material complementario (enlaces a documentos, videos, etc.).
- La primera versión no permite cambiar un acuerdo al que ya se sumaron otras personas.

**Publicado solo en la prueba, versión 71 (24 dic 2026); falta la revisión de Virginia** (en `app/`; prueba: `test/regresion-escritura.js`):
- También decidido: se lee sin haber entrado; si alguien modifica su aporte después del acuerdo, las otras dos reciben un correo (uno por hora como máximo); al irse, el aporte queda con su nombre y «Ya no está en el árbol», y la administradora puede quitarlo con su historial.
- Pestaña nueva `Escritos` (se crea sola con el primer texto): una fila por versión. El acuerdo de una tríada espera al de la tríada de la que viene. Un acuerdo hecho queda fijo desde que otras personas se suman, escriben o acuerdan a partir de él. Correo a las otras dos cuando se escribe o se propone un cambio en el acuerdo.
- **Al publicar en la prueba:** `web/construir.py` arma las dos páginas; subir solo `docs/prueba/index.html` y volver atrás `docs/index.html` (`git checkout docs/index.html`) hasta que Virginia pida la principal.

**Correcciones de Virginia a la versión 71 (en `app/`, sin publicar; se suben todas juntas):**
- Sin la recomendación de brevedad, sin «Lo que las tres personas comparten…» y sin «Para que se puedan abrir tienen que estar compartidos».
- Orden pedido: Modificar el tema o el lugar; Árbol | Lista (con el dibujo); leyenda del árbol; y recién después la sección «Aportes y Acuerdos». Hoy lo nuevo quedó en el medio y confunde. En conversación: qué se ve ahí al tocar el dibujo y cómo se nombran las tríadas. Sin programar.
- Sin «Qué te importa de este tema y qué te gustaría que pase» ni «Lo puede leer cualquiera que vea la red»: el botón ya se entiende y ninguna red social aclara que lo publicado se ve. Que todo es público va en «Cómo funciona» (todavía en redacción).

**La regla del acuerdo (cerrada con Virginia el 24 dic 2026). Reemplaza lo de la versión 71. Publicada solo en la prueba, versión 72; falta la revisión de Virginia:**
- El acuerdo es **uno solo por árbol y está vivo**: lo empiezan las tres primeras personas y los aportes de quienes se suman lo enriquecen. No se congela al sumarse gente, y no hay un acuerdo por tríada.
- Cada tríada nueva reúne sus tres aportes en una **propuesta para enriquecer el acuerdo**, que pasa de tríada en tríada hasta la base del tronco.
- Sin acuerdo todavía, se puede convocar solo un alcance más.
- Lo que no se integra queda visible, con el motivo. Se decide por consentimiento: cada persona tiene un espacio para decir que algo debería incluirse, sin que eso sea una objeción que frene el acuerdo.
- **Regla del alcance (decidido):** la convocatoria va, como máximo, un alcance por delante del acuerdo, siempre. Hoy ningún árbol pasa del alcance 2 (revisado el 24 dic).
- **Quien no responde (decidido):** no cuenta como consentimiento. Las otras personas de la tríada lo hablan con ella y deciden juntas si sigue o si la posición vuelve a Por convocar. Principio de Virginia: son acuerdos entre seres humanos que hablan cara a cara y están porque les importa algo; por eso hay cupos, para mantener la cercanía y el diálogo.
- **Objeciones (decidido):** no se votan. Quien tiene una objeción que le impide seguir la deja escrita y puede irse o hacer un fork.
- **Dos tercios:** a revisar, Virginia no está segura de que cierre con esta dinámica. Venía del documento de reglas, para decisiones estructurales como unir árboles. No usarlo en los acuerdos.
- **El acuerdo espera (decidido)** a que cada tríada resuelva sus respuestas pendientes: cuando está hecho, es de todas las personas.
- **Persona que no se logra ubicar (decidido):** las otras dos de su tríada, de común acuerdo, liberan la posición; antes le llega un correo y tiene 7 días para decir que sigue.
- **Punto 7, reformulado por Virginia:** cada árbol tiene un espacio de objeciones de dos tipos: las de quien sigue a pesar de su objeción y las de quien no sigue, que se va sin más o se va y hace un fork. Nombres por definir (propuestos: «Reservas» y «Otros caminos»). Reemplaza lo de «Ya lo conversamos».
- **La idea, en palabras de Virginia (encabeza la regla; sirve también para «Cómo funciona»):** «El objetivo de WhatMatters es llegar a los mayores y mejores acuerdos posibles, con los aportes de personas que se organizan en grupos de tres, interconectados exponencialmente.»
- **Punto 7 (decidido):** tres respuestas: «De acuerdo»; «Sigo, con una reserva» (qué cambiaría o qué falta; se tiene en cuenta para la próxima versión); «Tomo otro camino» (escribe por qué; se va sin más o hace un fork). Quedan a la vista en el espacio de objeciones, en dos grupos: **Reservas** y **Otros caminos**. Ninguna frena el acuerdo. Ante «Tomo otro camino» la tríada recibe un aviso y la persona sale recién cuando lo confirma. El fork queda enlazado.
- **Tríada incompleta (decidido):** espera a completarse para enviar su propuesta.
- **Cuándo cambia el texto (decidido):** la «próxima versión» se actualiza siempre, a la vista, con cada propuesta que llega; las respuestas de todo el árbol se piden una vez por alcance, cuando están integradas todas.
- **Pantalla:** Modificar el tema; Árbol | Lista; dibujo; leyenda; y la sección «Aportes y Acuerdos» (`#ayc`), donde también se ve lo que se toca en el dibujo. Las tríadas se nombran «Alcance N · nombres».
- **Correcciones de Virginia a la versión 72 (24 dic, publicadas en whatmatters.pro/prueba; incluidas también en la versión 73):** los datos de lo que se toca y la convocatoria van pegados al dibujo (`#ficha`), después la leyenda y después Aportes y Acuerdos. «Irme de este árbol» sale del pie del árbol y queda en la ficha propia (decidido). El pedido de ciudad queda solo con «Tu ciudad», el campo, Buscar y Guardar. **Nunca aclarar que algo lo puede ver cualquier persona**, en ningún texto.
- La leyenda del dibujo queda sin frases (publicado en /prueba).
- **Arreglado (24 dic, guardado en el editor; prueba en la versión 73, principal en la 70):** los correos de la tarea diaria (recordatorios y vencimientos) llevaban a una dirección de Google que ya no existe (`getUrl()` en una tarea automática no devuelve la implementación actual). Ahora llevan a whatmatters.pro. La tarea usa el código guardado en el editor: alcanza con guardar ahí para que valga.
- **Pendiente de publicar:** la pantalla de convocatoria vencida ya no repite el título y, con la solicitud enviada, dice solo eso.
- La persona de la posición 1.2 de «Confianza que se construye» salió a pedido de Virginia (sin correo, desde la planilla).
- **Técnico:** todo en la pestaña `Escritos` (tipos y estados al comienzo del bloque «escritura» de `Code.gs`). La tarea diaria también corre `revisarRespuestas_`; sus correos llevan a `WEB_ESCRITURA` («prueba»): **cambiarlo a «principal» al publicar ahí**. Ojo: la tarea diaria usa el código guardado en el editor, no la versión implementada.
- Prueba: `test/regresion-escritura.js`.

**Acciones, Novedades y correos (decidido con Virginia el 24 dic 2026; programado y en la prueba desde la versión 74; prueba automática: `test/regresion-acciones.js`):**
- Tres pestañas al mismo nivel: **Tus árboles · Acciones · Novedades**. Nada de «Pendientes». Acciones: «Lo que te toca» y «Se espera a» (las personas de las propias tríadas). Novedades: lo de las propias tríadas y lo del acuerdo de cada árbol propio; 30 días en la app, 90 en la planilla.
- «Se espera a» incluye las solicitudes que tiene que responder otra persona de la propia tríada (decidido el 24 dic; en la prueba desde la versión 75).
- Las tres pestañas quedan fijas arriba al bajar (decidido el 24 dic; en la prueba desde la versión 75). Virginia prefirió no poner una marca «Prueba» junto al logo.
- **Buscador de ciudad (24 dic, en la prueba desde la versión 75):** «la paloma» no aparecía porque Google daba solo una sala de Barcelona. Ahora se busca también en los dos países con más personas en la red (`paisesRed_`) y se muestra el departamento o la provincia. Se sacó «dejarlo escrito así»; la ciudad se guarda solo si se eligió en la lista (decidido por Virginia el 24 dic); si el buscador de Google no responde, la app lo dice y hay que volver a intentar.
- **Lista de árboles (decidido el 24 dic; publicado solo en la prueba, whatmatters.pro/prueba; falta la revisión de Virginia):** en Tus árboles, solo el nombre (y el botón para aceptar si hay convocatoria pendiente); en Más árboles de la red, nombre y lugar. Se sacó «Todos los árboles están a la vista…».
- Correos: enseguida los que esperan algo de la persona; un resumen por día con las novedades, si las hay y no las vio en la app. Cada persona elige las dos cosas en Mi perfil. Llegan siempre: entrar, convocatorias y avisos sobre el lugar en un árbol.
- Técnico: pestaña `Novedades` en la planilla (se crea sola; antes de existir se arma con entradas y aportes). Preferencias en las propiedades `pref_<correo>`. El resumen sale con la tarea diaria, **que usa el código guardado en el editor: al guardar empieza para todas las personas**, con enlaces a `WEB_ESCRITURA`.

**Publicado en la prueba el 25 dic 2026 (whatmatters.pro/prueba; solo pantallas, Apps Script no cambió; falta la revisión de Virginia):** logo de carga con barras de tubo; atrás y adelante; alcance y personas en la ficha del árbol; leyenda pegada al árbol; frase de Aportes y Acuerdos; textos al tocar una tríada («Completa» o «En proceso»).
- **Centro del árbol (idea de Virginia):** al tocarlo se lee «El acuerdo del árbol», que es el de todas las personas, sin los nombres de la semilla ni los aportes. Al tocar el centro de otra tríada, primero su propuesta y después los aportes.
- Atrás y adelante: bloque «atrás y adelante» al final de `Index.html` (`paso`, `irALugar`). Solo funciona en la web de afuera. Prueba: `test/regresion-historial.js`.

**Encabezado del árbol (diseño de Virginia, 25 dic; publicado en la prueba el 25 dic; falta su revisión):** renglón 1: tema · lugar y Modificar; renglón 2: Alcance; renglón 3: «Personas: 9 de 9 | Posiciones: 12 de 12 | Tu posición: 1». El total de posiciones es 3 + 9 + 27… hasta el alcance más alto con alguien. Al publicar: `python3 web/construir.py` y volver atrás `docs/index.html`.

**Responder, aportar y modificar (decidido por Virginia el 25 dic, conversado con Opus; PROGRAMADO y PUBLICADO EN LA PRUEBA, versión 77, 25 dic; falta que Virginia lo revise; la principal sin tocar; con Sonnet, cuando ella lo pida):**
- **Quien escribió no responde:** ve «Escribiste el acuerdo el …» y el botón «Modificar» (no «Modificar el texto»). Sin «Respondiste que estás de acuerdo», sin reserva ni otro camino, y no se cuenta entre quienes respondieron.
- **Solo modifica quien escribió** (primer acuerdo y propuestas de las tríadas). Si ya había respuestas o aceptaciones, se piden de nuevo. Si quien escribió se fue del árbol, puede modificar cualquiera de las otras dos. La próxima versión, mientras se suman propuestas, la sigue actualizando cualquiera de la semilla.
- **Quienes no escribieron, cuatro botones en dos renglones:** «De acuerdo» | «Aportar» / «Sigo, con una reserva» | «Tomo otro camino». Iguales en el primer acuerdo y en las versiones siguientes. En las propuestas de las tríadas: «Aceptar» y «Aportar» (sale «Proponer un cambio»).
- **Después de responder:** «Respondiste que estás de acuerdo», «Aportar» y un enlace «Cambiar mi respuesta» que vuelve a mostrar los botones.
- **Quién falta:** «Faltan tu respuesta y la de Impor.»; quien ya no falta lee «Faltan las respuestas de Virginia e Impor.»
- **Acciones:** «Responder al acuerdo» (sin «primer»).
- **Historial de aportes:** «Aportar» suma siempre un aporte nuevo, sin pisar los anteriores. Al tocar a la persona se leen todos, con fecha, el más nuevo arriba. Quien escribió el acuerdo recibe un aviso y decide si lo modifica. Aportar no cuenta como respuesta. Si el texto ya está fijo, el aporte lo lee su tríada del alcance siguiente.
- **Un aporte se puede modificar o borrar siempre;** solo queda constancia de que fue modificado o borrado, con la fecha. Nadie tiene que mantener algo en su historial si no quiere.
- **La reserva** es para cuando ya se conversó y se decidió no incluir algo: la persona acepta para no frenar y deja constancia de su matiz.
- **Textos de la reserva:** título «Tu reserva», pregunta «¿Qué convendría tener en cuenta más adelante?». La sección «Objeciones» pasa a llamarse **«Reservas y otros caminos»** (una reserva no frena).
- **La reserva se puede modificar o borrar siempre,** como los aportes. **Borrar la reserva es pasar a «De acuerdo»** (decidido por Virginia el 25 dic), también con el acuerdo ya hecho: el recuento cambia (de «2 de acuerdo · 1 sigue con una reserva» a «3 de acuerdo») y queda constancia de que la reserva fue borrada. Antes de borrar se avisa: «Al borrar tu reserva, pasás a estar de acuerdo». Quien quiera mantenerla con otro texto, la modifica.

**Varias reservas (decidido por Virginia el 25 dic, después de ver la versión 77; PUBLICADO EN LA PRUEBA, versión 78, 25 dic; la principal sin tocar):** «Dejar una reserva» suma una nueva y no reemplaza las anteriores; cada una se modifica o borra por separado. El conteo es de personas, no de reservas, y dice «1 sigue con reservas» (en plural siempre). El aviso «Al borrar tu reserva, pasás a estar de acuerdo» sale solo al borrar la última. Si, mientras se juntan las respuestas, quien tiene reservas elige «De acuerdo», se borran todas (queda la constancia), con aviso antes: «Al pasar a estar de acuerdo, se borran tus reservas».

**Textos del acuerdo (decidido por Virginia el 25 dic; PUBLICADO EN LA PRUEBA, versión 78, 25 dic; la principal sin tocar):**
- Sacar «Respondieron 0 de 2.»; queda solo la frase de quiénes faltan.
- «El primer acuerdo» pasa a «El acuerdo» en todos lados: título, botón («Escribir el acuerdo»), acciones, novedades, correos y mensajes de error.
- «La propuesta se escribe cuando esté hecho el primer acuerdo» pasa a «La propuesta se escribe cuando estén todas las respuestas al acuerdo.»; en los alcances siguientes, «…al acuerdo del alcance 2.» Motivo: «hecho» se entendía como «escrito».
- Cuando faltan más de seis personas (sin contar a quien mira), los cinco nombres que aparecen son primero los de sus tríadas y después los demás; el resto, «y N más».
- «Tu tríada» / «Tus tríadas»: ya cambia sola según haya una o más; queda así.

**Retoques de Aportes y Acuerdos (decidido por Virginia el 25 dic, después de ver la versión 78; PUBLICADO EN LA PRUEBA (versión 79), pendiente de revisión; la principal no se toca, cuando ella lo pida):**
- Leyenda: sale «Ya acordaron». El color en el árbol queda.
- Tocar el centro del árbol lleva directo a la sección, sin vista aparte ni «Volver» (con eso desaparece «9 personas» debajo de «El acuerdo del árbol»). Al tocar una persona u otra tríada, el enlace dice solo «← Volver».
- Centro del árbol: solo «A1 de 2», sin la cantidad de personas.
- «Acuerdo del alcance 1 logrado el 25/12/2026» (en lugar de «, hecho el»); «logrado» también en novedades y avisos.
- Recuadro del acuerdo en dos partes separadas por una línea: el texto y, solo si hay, «Enlaces a material complementario» (enlaces con título, sin texto adicional).
- «El acuerdo» y «La próxima versión»: del mismo tamaño entre sí, un poco más chicos que «Aportes y Acuerdos».
- Aporte pendiente: «Escribir mi aporte» y «Me sumo al acuerdo» van dentro de «La próxima versión», debajo de «Se escribe con las propuestas del alcance…», y no se repiten en «Tu aporte».
- Líneas finas de los recuadros: más gruesas y con más contraste, en modo claro y oscuro.
- Arriba, dos botones: el nombre de pila («Virginia»), que abre el perfil, y «Salir». Reemplazan a «Mi perfil» y a «Virginia Barsco · salir».
- Acciones: «Escribir tu aporte en el árbol» y «Su aporte en el árbol» (plural «Sus aportes en el árbol»); debajo sigue el nombre del árbol.
- Acciones sobre el acuerdo: «Escribir el acuerdo del árbol», «Responder al acuerdo del árbol», «Su respuesta al acuerdo del árbol».
- Orden de la sección (pedido por Virginia): recuadro del acuerdo · Tu aporte · Propuestas para enriquecerlo (sin un renglón por tríada: se leen tocando el árbol) · Reservas y otros caminos. Detalles en conversación.

**Sección, orden y detalles (decidido por Virginia el 25 dic; PUBLICADO EN LA PRUEBA (versión 79), pendiente de revisión; la principal no se toca):** «Escribir mi aporte» y «Me sumo al acuerdo» van en «Tu aporte», debajo del acuerdo (reemplaza lo de ponerlos en «La próxima versión»). «Propuestas para enriquecerlo»: un renglón que resume («Llegaron 2 de 9 propuestas del alcance 3») y un botón solo cuando a la persona le toca algo. «La próxima versión» va dentro de «Propuestas»; no aparece hasta que se escribe; cuando espera respuestas, sube debajo del acuerdo. En el formulario de la reserva sale «Seguís en el árbol».

**Tomar otro camino (decidido por Virginia el 25 dic; PUBLICADO EN LA PRUEBA (versión 79), pendiente de revisión; la principal no se toca; reemplaza lo de avisar a la tríada y confirmar después):**
- Se escribe cuando ya se habló: un solo paso, sin aviso previo, sin «Me quedo» ni etapa de espera. Sin la palabra «fork» en ningún lado.
- Pantalla «Tomar otro camino»: dos opciones para elegir, «Irme de este árbol» («Mi posición queda libre para otra persona.») y «Plantar otro árbol con el mismo tema» («Convoco a dos personas para empezar el nuevo.»); después «¿Qué te lleva a tomar otro camino?» (opcional); botones «Confirmar» («Continuar» si eligió plantar) y «Cancelar». Sin pedir correos ahí.
- «Continuar» lleva a la página de siempre para plantar, con el tema ya puesto («Con el mismo tema: …») y la casilla «Seguir también en …», marcada. Quien ya está en tres árboles ve, en su lugar, que su posición en este queda libre. Nada cambia hasta «Plantar y convocar»; si cancela, todo sigue igual.
- En «Otros caminos»: «Plantó otro árbol», con el enlace. Quien planta y sigue en este no dio su respuesta: falta como la de cualquiera.
- Al salir alguien, su tríada se entera por correo y en Novedades.
- El enlace «Irme de este árbol» de la ficha propia abre esta misma pantalla.

**Sin respuesta (decidido por Virginia el 25 dic; PUBLICADO EN LA PRUEBA (versión 79), pendiente de revisión; la principal no se toca):** los plazos pasan de 7 a 3 días: 3 días sin responder para que la tríada pueda proponer liberar la posición (las otras dos, de acuerdo) y 3 días más desde el correo. Para seguir hay que responder al acuerdo: en lugar de «Sigo en el árbol» se ve el acuerdo con sus botones, y «De acuerdo» o «Sigo, con una reserva» conserva la posición. Las convocatorias siguen venciendo a los 7 días.

**Revisión de la versión 79 (decidido por Virginia el 25 dic; PUBLICADO EN LA PRUEBA, versión 80; la principal no se toca):**
- Acuerdo logrado: una sola frase, arriba de los enlaces: «Acuerdo del alcance 1 logrado el 25/12/2026», y solo si hubo reservas «· 2 con reservas». Sale «3 de acuerdo».
- «Tu aporte»: se lee ahí mismo, con Modificar y Borrar y el botón «Sumar otro aporte»; salen «Ver» y «Aportar». Con varios, se ve el último y el resto con «Ver los anteriores». Los datos de la persona solo aparecen al tocar su posición.
- Sale «← Volver» de Aportes y Acuerdos.
- Propuestas: después de la cantidad, qué falta en la propia tríada («En tu tríada faltan los aportes de…»). Aclarar la diferencia entre aporte (personal) y propuesta (de la tríada): texto por acordar.
- Un aporte anterior al acuerdo sigue contando para la propuesta del alcance siguiente.
- «Enlaces a material complementario» también en los aportes.
- Títulos «Tu aporte personal» y «Propuestas de las tríadas», con la frase «Cada tríada reúne los aportes de sus tres personas en una propuesta para enriquecer el acuerdo» y un renglón sobre la propia tríada.
- Al final de lo que se toca, «Ver el acuerdo del árbol».
- En la Lista, tocar un nombre lee su aporte ahí mismo (con «Ver en el árbol»). Debajo del aporte de cada persona, la propuesta de su tríada del alcance en curso.

**Retoques a la versión 80 (decidido por Virginia el 25 dic; PUBLICADO EN LA PRUEBA, versión 81; la principal no se toca):**
- Bajo «Aportes y Acuerdos», el texto de cómo se lee cada cosa, con cada frase solo cuando ya hay algo para leer; en la Lista, «Al tocar un nombre en la lista se leen su aporte y la propuesta de su tríada».
- En la propia posición no se muestran «Lo que importa» ni la ubicación (están en el perfil). En la de otra persona, sí.
- «Sumar otro aporte» junto a «Modificar» y «Borrar», en el aporte más nuevo.
- «Ver el acuerdo del árbol» lleva al comienzo de la sección.
- Tres recuadros: «Tu aporte», «Propuestas de las tríadas» y «Reservas y otros caminos»; «La próxima versión» va separada con una línea dentro de Propuestas.
- En Propuestas: «Tu tríada: …» y «Todo el árbol: N de M tríadas ya enviaron su propuesta».

**Revisión de la versión 81 (decidido por Virginia el 25 dic; PUBLICADO EN LA PRUEBA, versión 82; la principal no se toca):**
- Convocar en la propia tríada: sale «Está en la tríada de…». En las de otras personas sigue.
- Centro de una tríada de un alcance que todavía no tiene a nadie: «A2», no «A2 de 1».
- Propuestas, «Tu tríada» incompleta: «falta convocar a dos personas» con el botón «Convocar» (a la primera posición libre) si le toca; «falta que Amanda convoque a una persona» o «falta que una persona acepte la convocatoria», sin botón.
- Al tocar a otra persona: salen «Lo que importa» y el lugar; enlace «Ver perfil» que lleva a una pantalla con su perfil.
- «Está en 3.2. Entró en la tríada de Amanda.»: en la propia tríada queda solo «Está en 3.2.»

**Responder la convocatoria (26 dic, 21:48; PUBLICADO EN LA PRUEBA, versión 92; la principal no se toca):**
- Un árbol está en «Tus árboles» recién al aceptar (mientras tanto se ve en «Más árboles de la red» y en Acciones, que lleva adentro). Sin el botón grande en la lista.
- Adentro del árbol: «Te convocaron a la posición P2.2» · «Aceptar» · «Ahora no». También en la pantalla a la que lleva el correo.
- «Ahora no» pide una confirmación («¿Dejar libre la posición?»; quedó la opción a porque no eligió), libera la posición y avisa en Novedades a la tríada.
- La convocatoria pendiente sigue ocupando uno de los tres lugares; si no queda lugar para plantar: «Tienes una convocatoria esperando respuesta».

**Regla para convocar (26 dic, 21:28; PUBLICADO EN LA PRUEBA, versión 91; la principal no se toca):**
- Regla para convocar. Árbol: hasta dos alturas por encima del último acuerdo logrado (como está). Persona: puede convocar en una altura cuando su tríada de la altura anterior está completa, es decir, con las otras dos personas ACEPTADAS (no alcanza con convocadas). Otras personas con su tríada completa avanzan igual.
- La posición cerrada no muestra «+»; al tocarla: «Se abre cuando tu tríada A2 T2 esté completa.» Tampoco aparece como acción pendiente.
- Si alguien se va de la tríada, quienes ya entraron más arriba se quedan; solo las convocatorias nuevas esperan. Cubrir una posición que alguien dejó libre no cambia.
- Consecuencia conversada: quien entra como P2.2 depende de que P2.1 convoque a P2.3.

**Corrección del 26 dic, 20:40 (PUBLICADO EN LA PRUEBA, versión 90):** una posición vacía nunca se divide en el árbol, tampoco al acercarse para convocar; «A3 T…» no aparece hasta que haya alguien. Apenas alguien acepta una posición, esa puede dividirse.

**Tanda del 26 dic, noche (PUBLICADO EN LA PRUEBA, versión 89; la principal no se toca):**
1. Propuestas de las tríadas: tres renglones, uno por tríada, cada uno con su estado y sin repetir la propia. «A2 T1 · Albert: Faltan 2 personas», «A2 T2 · Tu tríada: Faltan 2 personas · Convocar», «A2 T3 · Amanda y Trailer: Falta 1 persona». Completa: «Propuesta por escribir»; después se lee la propuesta, o «Mantiene el acuerdo». Se va «Todavía no escribieron».
2. Triángulos del medio del árbol: «A2 T1», en dos renglones si no entra en uno; el centro sigue diciendo «A1»; en los muy chicos aparece al acercarse.
3. Mi perfil: «Cerrar» arriba a la derecha del título; los datos y justo debajo «Guardar mis datos»; después los correos; después Apariencia, con el botón al lado de la palabra. Los árboles de la persona siguen abajo.
4. Título arriba de los árboles de la persona: «Tus árboles» («Tu árbol» si es uno solo).
5. Perfil de otras personas: un recuadro por árbol (primero los compartidos) con altura, posición, tríada, su último aporte, la propuesta de su tríada si ya la escribió, y «Ver en el árbol», que va directo a su posición. No se muestran sus tareas pendientes. El perfil propio queda igual.

**Observaciones de Virginia desde el celular, 26 dic (PUBLICADO EN LA PRUEBA, versión 88; la principal no se toca):**
Se sumaron dos columnas al final de la pestaña Personas: «Apodo» y «Nombre del lugar». Las columnas «Alcance de entrada» y «Un lugar que te guste» conservan su nombre hasta pasar a la principal. Los correos automáticos diarios son compartidos, así que ya dicen «altura».
- «El nuevo acuerdo» una sola vez (título, sin repetirlo sobre el recuadro).
- Las líneas «Borrado el…» no van en «Para tener en cuenta»; solo al tocar a la persona.
- Punto de encuentro: «Nombre del lugar» (Café Brasilero) y «Dirección» (Ituzaingó 1447). En el perfil: «Café Brasilero · Ituzaingó 1447».
- Frase de los correos: «Estos correos llegan siempre: el enlace para entrar, las convocatorias y los avisos si tu posición en un árbol está por quedar libre.»
- Dos botones distintos para la semilla: «Modificar el acuerdo» mientras no esté logrado; «Escribir el nuevo acuerdo» cuando ya está logrado y se reescribe después de las propuestas. Si todavía faltan propuestas, el segundo se ve igual y explica cuáles faltan (confirmado).
- Tus aportes: se ve el último y «Ver historial» abre los anteriores, cada uno con su fecha (opción a). Salen las fechas de la «i».
- Códigos (opción a): A = altura, T = tríada, P = posición. Ej.: «A2 T1 · Virginia, Fabiana y Mercedes», «A2 P1.1». En el árbol: A2 en el centro y P1.1 en cada persona. Siempre además de los nombres.
- Parte de arriba fija: logo, botones y pestañas. El nombre que abre el perfil queda arriba. El botón de modo claro/oscuro sale de ahí y pasa a Mi perfil.
- Apodo opcional (opción a): se ve en el árbol, las listas y el botón de arriba; el nombre real queda en el perfil y en las convocatorias. Hasta 12 caracteres (confirmado).
- «Más árboles de la red» en un renglón y sin contador.
- Regla general: siempre que un botón lleve a una acción, el espacio para hacerla queda arriba del todo, debajo de lo fijo.
- **«Alcance» pasa a «altura»** en toda la app y los correos (decidido el 26 dic). En redes, alcance es a cuánta gente se llega, sin compromiso. Ej.: «Altura: A2 Completo», «Acuerdo de la altura 2, logrado el…». La altura es del árbol, no de una persona. Todas las personas están en la altura máxima del árbol; quienes coordinan (enlaces) están además más abajo, hacia el tronco: no es una jerarquía. Las columnas de la planilla se renombran al pasar a la principal.
- Sale el «de 2» del centro del árbol. Las posiciones vacías se siguen dibujando divididas (Virginia no quiere cambiarlo).

**Pendientes para otro momento (26 dic):**
- Que bares y otros espacios se sumen a la app como posibles puntos de encuentro (quién los suma y cómo).
- Un buscador dentro de «Más árboles de la red».
- Verificación de identidad.

**Escribir primero, consultar después (opciones 1a, 2a y 3a de Virginia, 26 dic; PUBLICADO EN LA PRUEBA, versión 87; la principal no se toca):**
- Propuesta: título «Escribir la propuesta de tu tríada A<k>», los nombres debajo, el recuadro, enlaces y botones. Abajo, siempre visible, «Para tener en cuenta»: el acuerdo del árbol y los aportes de la tríada (o las tres propuestas que llegaron).
- Mismo orden al escribir el aporte y el nuevo acuerdo (abajo, las tres propuestas y las reservas).
- «(vos)» pasa a «(tú)» en toda la app, y se revisan las demás frases con voseo.
- El aviso al plantar con el correo propio pasa a «Ese es tu correo. Aquí va el de otra persona.»
- El resumen diario pasa a estar sin marcar para todas las personas, las que ya están y las que entren (1a y 2a, 26 dic). «Cuando se espera algo de mí» y «Mensajes» no cambian. Técnico: `setPref_` guarda `r: true` aunque nadie lo haya elegido (por ejemplo al marcar novedades vistas), así que no alcanza con cambiar el valor de entrada: usar una clave nueva para el resumen. La tarea diaria es compartida: el resumen deja de salir también para quienes usan la principal, cuya pantalla lo sigue mostrando marcado hasta que se actualice.
- Cómo quedó: el resumen diario se guarda en la propiedad `resumen_<correo>` (solo si se elige). En la reserva, el acuerdo se sigue mostrando arriba del recuadro.
- Más frases con voseo: «Seguís», «Podés solicitarla acá», «Pensás», «ocupás», «pasás», «acá» (revisar a mano, no solo con la lista de verbos).

**Propuestas de las tríadas a la vista (decidido por Virginia el 26 dic; PUBLICADO EN LA PRUEBA, versión 86; la principal no se toca):**
- El recuadro muestra cada propuesta que llegó, con los nombres de su tríada, y «Todavía no escribieron:» con las que faltan. Reemplaza a «N de 3 tríadas ya envió su propuesta». Siempre son tres como máximo: las que le llegan al acuerdo o, en alcances siguientes, a la tríada que las reúne.
- El botón de la semilla aparece solo cuando llegaron las tres, debajo de ellas: «Escribir el nuevo acuerdo». Ya no se guarda un acuerdo a medias. Reemplaza a «Sumar la(s) N propuesta(s) al acuerdo» y a «Guardar» mientras falten propuestas.
- Consecuencias avisadas a Virginia: salen los tildes «Sumarla al acuerdo» al escribir (lo que no se incluye va en «Qué no se sumó y por qué»); guardar siempre pregunta a todas las personas; la acción pasa a «Escribir el nuevo acuerdo del árbol» y aparece cuando están las tres.
- Sale la «i» de los aportes ajenos (solo tenía la fecha).
- Cómo quedó: `guardarAcuerdo` exige las tres propuestas después del alcance 1. Con el nuevo acuerdo esperando respuestas, el recuadro de propuestas no se muestra (se leen tocando cada tríada). Con varias tríadas para convocar, hay una acción por tríada.
- **Nombrar el alcance de la tríada, siempre (opciones 1a y 2a, 26 dic):** «Propuesta de tu tríada A2 (Virginia, Fabiana y Mercedes)», «Escribir la propuesta de tu tríada A2 en el árbol», «Convocar a 2 personas para tu tríada A3 en el árbol» y «A2 · nombres» en el recuadro de propuestas. Motivo: una persona puede estar en dos tríadas a la vez. Vale para todo lugar donde «tu/su tríada» pueda dar duda.

**Pantallas más livianas (decidido por Virginia el 26 dic; PUBLICADO EN LA PRUEBA, versión 85; la principal no se toca):** a la vista queda solo lo escrito y lo que se puede hacer ahora; el resto va detrás de un botoncito «i» que abre una ventanita.
- «i» junto al título «Aportes y Acuerdos» (el texto «Al tocar a una persona…») y una sola «i» por recuadro, junto a su título: explica sus botones y lleva quién escribió, la fecha y «Ver versiones anteriores».
- Al tocar una tríada: queda «Alcance 2 · nombres»; salen «Completa» y los recuadros con los nombres.
- «Mantener el acuerdo» solo cuando la tríada todavía no escribió su propuesta. Los aportes no se muestran debajo de la propuesta ya escrita (se leen al tocar a cada persona).
- «Tu aporte»: el recuadro se ve mientras la tríada no escribió su propuesta; después, solo al tocarse en el árbol.
- Con un acuerdo nuevo esperando respuestas, se ve solo ese; el anterior se abre con un enlace.
- Salen: «Tenés N posiciones por convocar…», la explicación de qué es una propuesta y «Tu tríada: la propuesta ya llegó», «Actualizó…», «Reúne las propuestas de…», «Entró en…» (queda la posición) y «1 de 3 árboles». Reservas: cerrado, con el número. La leyenda queda.
- Cómo quedó: a la vista «Faltan N respuestas» y los nombres en la «i». La línea «Tu tríada…» tampoco se ve cuando ya está el botón para escribir. Las ventanitas se cierran al pasar a mirar otra cosa. Después de guardar un aporte con el recuadro oculto, el aviso dice que se lee al tocarse en el árbol.

**Simplificar el camino del acuerdo (26 dic; PUBLICADO EN LA PRUEBA, versión 84; la principal no se toca):** 1) aporte personal opcional para todas las personas, también en la semilla: la tríada (o la semilla) escribe directo **(DECIDIDO por Virginia el 26 dic: opción a)**; sale «Me sumo al acuerdo» y «Escribir tu aporte» deja de estar en Acciones; 2) la propuesta de la tríada le llega a la semilla al guardarla, sin aceptaciones; las otras dos personas reciben un aviso y la pueden corregir hasta que se sume; dice «Escrita por Albert» **(DECIDIDO, 26 dic, opción a)**; 3) las respuestas se piden solas al guardar el acuerdo que suma todas las propuestas; el botón dice «Guardar y preguntar a las N personas» y, mientras falten propuestas, «Guardar» **(DECIDIDO, 26 dic, opción a)**. 4) **DECIDIDO (26 dic, opción a):** ya pedidas las respuestas y mientras el acuerdo no esté logrado, la semilla lo puede cambiar y se les pregunta de nuevo a quienes habían respondido; antes de guardar, la app avisa a cuántas personas. La propuesta se corrige hasta que la semilla la suma; después se cambia el acuerdo, conversándolo; ya logrado, va en la propuesta del alcance siguiente. Palabras fijas: aporte (persona), propuesta (tríada), acuerdo (árbol); no decir «texto». «Mantener el acuerdo» (nombre elegido por Virginia): botón para la tríada que no quiere cambiar nada; un toque de una persona. 5) **DECIDIDO (26 dic, opción a):** una sola regla para todo: lo escrito lo puede cambiar cualquiera de las tres personas que lo conversaron (propuesta, acuerdo y también el primer acuerdo; reemplaza lo decidido el 25 dic para el primero, que era solo quien lo escribió). Sigue la respuesta de cada persona al acuerdo. Si se acepta, cambian los textos de acciones de abajo.

- Cómo quedó: `enviarPropuesta_`, `mantenerAcuerdo` y `guardarAcuerdo` en `Code.gs`; salieron `aceptarPropuesta`, `retirarPropuesta`, `pedirRespuestas`, `sumarseAlAcuerdo` y las adhesiones. Una propuesta `Propuesto` que venga de la principal se lee como enviada. Al reunir tres propuestas, esas tres pasan a `Integrada`. Correos: al escribir la propuesta, a la tríada y a quienes la reciben; al cambiarla, solo a la tríada.
- Con esto, lo que dicen más abajo las reglas anteriores sobre aportes obligatorios, aceptaciones, «Me sumo al acuerdo» y «Pedir las respuestas» ya no vale.

**Acciones: textos y flechita (26 dic; PUBLICADO EN LA PRUEBA, versión 84):**
- La flechita de «Convocar…» (y el enlace «Convocar» de Propuestas) lleva al recuadro para convocar (`#ficha`), a la vista, con el árbol encuadrado en su tríada y no en el interior de la posición vacía.
- Textos: Convocar a N personas para tu tríada en el árbol · Convocar a una persona para la posición X en el árbol · Escribir la propuesta de tu tríada en el árbol · Responder a la propuesta de tu tríada en el árbol · Su(s) respuesta(s) a la propuesta de su tríada en el árbol · Su(s) respuesta(s) a la convocatoria en el árbol · Responder a la convocatoria en el árbol · Anotar el tema y el lugar del árbol · Responder a la solicitud de X para sumarse al árbol.
- Los botones de adentro del árbol quedan sin «en el árbol» (decidido por Virginia).
- «Reunir…», «Sumar N propuestas…», «Pedir las respuestas…» y «Decidir si te quedás…»: Virginia los revisa cuando haya un caso real. Caso: en t1 faltan los aportes de Trailer (tríada 3), Primi (tríada 2), Fabiana y Mercedes (tríada 1).

**Revisión de la versión 82 (decidido por Virginia el 25 dic; PUBLICADO EN LA PRUEBA, versión 83; la principal no se toca):**
- Encabezado: «WhatMatters» más grande (de 17 a 22) y el logo a la par; en el celular, que siga entrando en un renglón con los botones.
- Pestaña «Tus árboles» → «Árboles».
- «Convocar» en Propuestas: enlace (`xlink`) como Modificar, Borrar y Sumar otro aporte, no botón.
- «Corregir nombre» y «Quitar del árbol» (solo administradora): en un renglón aparte con el título «Administración».
- Contactar: contador debajo del recuadro, «0 de 1000 caracteres» (decir caracteres, no letras, también en el error del servidor).
- Después de enviar: en el perfil queda «Le escribiste el 25/12/2026»; ese día, en lugar del botón, «Mañana se puede volver a escribir». En Mi perfil, lista «Personas contactadas» con nombre, fecha y enlace a cada perfil.
- El texto del mensaje no se guarda en la app; quien escribe recibe una copia en su correo.
- Perfil: siempre todos los renglones; donde falte el dato, «Todavía sin completar».

**Perfil de otra persona y «Contactar» (decidido por Virginia el 25 dic; en la versión 82 de la prueba):**
- Pantalla propia: «← Volver al árbol», nombre, Lo que importa, Ciudad, Un posible punto de encuentro, «Contactar», «Árboles que compartimos» y después los demás. Nunca el correo ni qué correos recibe. Lo no cargado no se muestra.
- Contactar: se escribe en la app y llega por correo con el nombre y el correo de quien escribe; se contesta respondiendo ese correo. Antes de enviar se avisa que la otra persona va a ver el correo propio.
- Puede contactar quien haya entrado a la app. Límite: 5 mensajes por día por persona y 1 por día a la misma persona. Hasta 1000 letras. El correo no lleva enlace para entrar (al responder se citaría).
- «Correos que querés recibir»: «Mensajes de otras personas de la red», marcado por defecto; sin marcar, el perfil no tiene «Contactar».
- Cómo quedó: `perfilDe` y `contactar` en `Code.gs`; pruebas en `test/regresion-contacto.js`.

**«Me sumo al acuerdo» (reglas decididas por Virginia el 25 dic; PUBLICADO EN LA PRUEBA el 25 dic, versión 76; la principal no se tocó; falta su revisión):** para quien no quiere aportar nada y está de acuerdo con lo que ya está. Hoy la app exige los tres aportes y esa persona frena a su tríada.
- Botón «Me sumo al acuerdo», segundo y menos visible que «Escribir mi aporte». Solo **desde el alcance 2** y solo si el árbol ya tiene un acuerdo hecho. La semilla escribe siempre sus tres aportes.
- Cuenta como su parte: la tríada puede escribir su propuesta. Al tocar a la persona se lee «Se sumó al acuerdo del alcance N». Puede escribir un aporte más adelante y lo reemplaza.
- Vale para el acuerdo que leyó: ante una versión nueva se le pide su respuesta como a todas.
- Si las tres personas de una tríada se suman y ninguna aporta, la propuesta **se envía sola** como «De acuerdo, sin cambios», y no pide aceptaciones.
- Cómo quedó: fila de tipo `Adhesión` en `Escritos`; `sumarseAlAcuerdo` y `revisarSinCambios_` en `Code.gs`; pruebas en `test/regresion-sumarme.js`. Como cada tríada del alcance 2 incluye a una persona de la semilla (que siempre aporta), el envío solo «sin cambios» puede darse recién desde el alcance 3.
- Ojo: la principal (versión 70) todavía no conoce las adhesiones; en ella quien se sumó figura sin aporte.
- Para cuando haya recompensas: si quien solo se suma cobra lo mismo que quien aporta.

**Próxima tanda de cambios (25 dic 2026; decidido por Virginia, sin programar; se hace todo junto con otras correcciones, con Sonnet, cuando ella lo pida):**
- **Código de los árboles:** «Árbol 1», «Árbol 2»… en lugar de t1, t2… (después, igual para «Bosque 1»). Cambiarlo en todas las pestañas de la planilla y en el código (`nextTreeId_`, los `'t1'` por defecto, la limpieza del parámetro `arbol`, las convocatorias guardadas en las propiedades). Los enlaces ya enviados con `arbol=t1` tienen que seguir funcionando.
- **Pestaña Árboles:** borrar las cuatro columnas sin uso (Propuesta: tema, Propuesta: lugar, Propuso, De acuerdo). «Fecha del acuerdo» y «Por convocar por salida» se siguen usando. Ojo: si la app no encuentra una cabecera, usa el número de orden; ajustar `AHEAD`, `ACOLS` y los índices antes de borrar.
- **Pestaña Personas:** la columna «Un lugar que te guste» pasa a «Un posible punto de encuentro», cuando prueba y principal tengan la misma versión, porque la app busca las columnas por su nombre (agregar el nombre viejo a `COL_ALT`).
- **Nombre del archivo de la planilla:** «WhatMatters» (hoy «Tablero del árbol de prueba»).
- La prueba y la principal comparten la planilla: el código de los árboles y las columnas borradas van cuando las dos pasen a la misma versión. Antes, copia de seguridad.
- **«Cómo se juega»** se escribe junto con «Cómo funciona», como un solo texto (corto en la app, largo en la planilla). Con Opus, conversado con Virginia. La versión de `ordenarPlanilla` también está atrasada: no ejecutarla.
- **[Publicado en la prueba] Logo de la pantalla de carga** (`pantallaCarga`): usa el simple agrandado; tiene que ser el de barras de tubo de la bienvenida. Va **quieto** (decidido el 25 dic).
- **[Publicado en la prueba] Atrás y adelante (decidido el 25 dic):** que funcionen las flechas del navegador y el gesto o botón del celular (`history.pushState` y `popstate`); sin flechitas propias en la app por ahora. Hoy la app no anota nada en el historial y por eso están en gris.
  - Cuentan como paso: Tus árboles, Acciones y Novedades (`NAV`); abrir otro árbol (`ARBOL`); Árbol o Lista (`TAB`); Mi perfil (`PERFIL`); portada, «Cómo funciona» y entrar (`VISTA`).
  - Tocar a una persona o una unión (`MSEL`) cuenta como **un solo paso**, aunque se toquen varias seguidas: el primer toque agrega un paso y los siguientes lo reemplazan. Atrás vuelve al árbol sin nadie elegido.
  - No cuentan: acercar o mover el dibujo, plegar grupos, filtros, modo claro u oscuro. Atrás nunca deshace algo guardado o enviado; los borradores se conservan.
  - Cuidados: `CLAVES` (en `web/construir.py`) ya guarda las claves de los enlaces en `history.state.wm`, no pisarlas y que no vuelvan a la barra de direcciones; al salir de la sesión, atrás no debe mostrar pantallas de adentro. Sumar una prueba automática.
- **[Publicado en la prueba] Alcance y personas en la ficha del árbol (25 dic, idea de Virginia; `subtituloHtml` y `cifrasArbol_`):** hoy «En proceso» repite el alcance completo. Pasa a un solo renglón de alcance, con su estado, y personas sobre el total del alcance más alto con alguien Aceptado:
  - «Alcance: A2 Completo · Personas: 9 de 9» si está completo el más alto con gente.
  - «Alcance: A2 En proceso · Personas: 4 de 9» si falta gente; los alcances ya completos no se nombran.
  - «Alcance: A2 y A3 En proceso · Personas: 14 de 27» si hay más de uno sin completar: se nombran todos los incompletos hasta el más alto con gente.
  - «Posiciones» y «Tu posición» quedan igual. Reemplaza la regla 4 del 4 nov.
- **[Publicado en la prueba] Frase de Aportes y Acuerdos (decidido el 25 dic; `panelHtml`, variable `pista`):** «Al tocar a una persona en el árbol se lee su aporte. Al tocar el centro de una tríada, los de las tres.» Solo en la vista Árbol y cuando ya hay algún aporte. En los textos de la app se dice «árbol», no «dibujo».
- **[Publicado en la prueba] Leyenda (decidido el 25 dic):** siempre pegada abajo del árbol, antes de los datos de lo que se toca. Orden: árbol, leyenda, `#ficha`, Aportes y Acuerdos. Reemplaza el orden del 24 dic. Hoy `#ficha` está dentro de `mapHtml` y `mlegend` va después.
- **[Publicado en la prueba] Datos al tocar una tríada (`fichaHtml`):** sacar «De ella cuelgan…» y «a medias». Falta que Virginia elija el texto (propuesto: solo «Completa» o «En proceso»).
- **Qué va cuándo:** el logo de carga, atrás/adelante y los textos y el orden de la pantalla no tocan la planilla y pueden ir antes a la prueba.
- Para revisar: en las filas de Virginia, el punto del mapa guardado es el de Plaza Independencia y no el de la dirección que figura como lugar.

**Forma de publicar acordada (24 dic):** los arreglos chicos se juntan y suben a la prueba cuando Virginia dice «pasalo», con una lista corta de cambios; lo que frena el recorrido va enseguida; los cambios de reglas o de pantallas se conversan antes y van solos.

**Orden de trabajo:** 1) mudanza con "Cómo funciona"; 2) espacios para escribir; 3) presupuesto y recompensas simuladas; 4) financiación real. Entre 2 y 3, una prueba con 9 personas.

## Cómo trabajamos

**Principio de Virginia (26 dic 2026), para revisar cada propuesta:** la dinámica de WhatMatters se mantiene lo más simple posible. Se quiere fomentar el diálogo en la vida real; la app es el espacio para dejar constancia del acuerdo al que se llega ahí. Cuantos menos pasos y vueltas en la app, mejor.

- **Primero comentamos, después implementamos.** Ante cada propuesta, dar consideraciones antes de hacer nada.
- **No se publica nada sin un pedido explícito** ("pasalo a la prueba", "pasala a la principal").
- Etapas: **simulación → copia local → implementación de prueba → implementación principal**.
  - La simulación es una página de muestra (no es la app): sirve para decidir diseño y es lo más barato.
  - La copia local es el código en este repositorio, probado con el simulador de Google (`test/`).
  - La prueba y la principal son la misma app publicada con dos enlaces; **comparten la misma planilla y los mismos datos** (lo que se hace en la prueba es real: los correos salen).
- Publicar cuesta muchos pasos: juntar cambios y subir una vez. Para pasar a la principal se apunta a la **misma versión** ya probada.
- Llevar una lista de cambios acordados y mostrarla antes de cada subida.
- **Revisión antes de subir (decidido el 4 nov):** la copia local (test/harness.html, código real + simulador de Google) se publica como página privada y Virginia la recorre en compu y celular. Lleva un panel que muestra los correos simulados y un botón que arma un árbol de ejemplo desparejo (ramas hasta A5 y otras en A2). Capturas solo si ella pide que Claude mire algo.
- Textos de la app sin imperativos. Terminar las respuestas con el enlace relevante.
- Modelos: decidir reglas y diseño → Opus, esfuerzo alto. Aplicar cambios acordados y probar → Sonnet, medio. Publicar → Sonnet, bajo o medio. Abrir una conversación nueva por bloque.


## Bloque Sierpinski · el árbol como el logo (acordado el 18 nov 2026; implementado y revisado por Virginia en la simulación con datos reales el 18 nov; listo para pasar a la prueba como versión 57)

Decidido con Opus el 18 nov. Los acuerdos de fondo (una sola estructura, el fruto, la RCE, la materialización) están en el doc "WhatMatters: el árbol, el bosque y cómo se decide" (https://claude.ai/artifact/M23v9skuGWTJodWadzrLT1), sección "Acuerdos del 18 de noviembre de 2026". Este bloque solo cambia **cómo se dibuja el árbol** en la app; las reglas, las posiciones y la planilla no cambian.

**Revisión:** Virginia prefiere revisar en la **implementación de prueba con sus datos reales**, no en simulaciones con árboles o nombres inventados. Probar en la copia local con el simulador (regresión sin errores) y **publicar en la prueba solo cuando ella lo diga**. Mostrarle antes la lista de cambios.

**Estado:** implementado en `app/Index.html` (solo la copia local; la planilla, `Code.gs` y las reglas no cambian). Probado con `test/regresion-sierpinski.js` (nuevo: numeración en sentido horario, 3^N personas y (3^N−1)/2 uniones, toque, Acercar, "A1 de N") y las tres regresiones anteriores, todas sin errores. Falta que Virginia lo revise en la prueba con sus datos reales; publicar solo cuando lo pida. Detalles de la implementación:
- **Profundidad (decidido el 18 nov al revisar, reemplaza el punto 4):** se dibuja hasta el alcance N, el mismo de "A1 de N" (el más alto con alguien Aceptado). Al "Acercar" una región se ve un alcance más (por ejemplo la tríada del alcance siguiente con sus "+"). Las regiones con alguien Convocado más allá de N se subdividen hasta esa posición (el dibujo queda desparejo, pero se ve dónde algo está creciendo). Tus triángulos con posiciones por convocar escondidas llevan un "+" chico en la esquina; tocarlos acerca a esa región.
- Las posiciones de alcances anteriores de una persona (la misma persona, una dentro de otra) se ven al tocarla o en las tuyas, como bordes cian anidados.
- Nombres: se prueba el nombre completo y, si no entra, el primer nombre.
- Textos (18 nov): "Al tocar a una persona se muestran sus posiciones. Al tocar una unión se muestra quiénes la forman." y en la leyenda "El tamaño muestra el alcance. El color muestra el estado de cada posición:" con las cuatro muestras en un renglón (en celular no entran a 14 px: van en dos renglones de dos). Leyenda y ficha del árbol a 14 px. En la Lista, "+ Convocar" en cian.
- Ficha de la persona: se sacaron las etiquetas de tríadas con borde ("Tríada base del tronco · A1", "Tríada 1 · A2"…). La leyenda (y las demás leyendas) pasa de 12 a 13 px.
- **Fondos (decidido el 18 nov):** la vista Árbol va **sin mapa** (recuadro liso, del color de las tarjetas; se sacó el `<use href="#mvdCiudad">` que se movía con el zoom). El fondo de la página queda **solo con el mapa de Montevideo**: se sacaron los moños (`mapa/fondo_sierpinski.py sin`; sin "sin" pone cinco Sierpinskis decorativos, que se probaron y se descartaron). Más adelante: de fondo, el mapa de la zona que cada persona quiera, tipo Google Earth, y la vista Mapa (Árbol, Lista, Mapa) con los puntos de cada persona unidos por tríadas.
- **Modo claro más cálido (decidido el 18 nov):** el árbol elegido en "Tus árboles" con fondo naranja suave y borde naranja; etiqueta "Árbol" naranja, "Semilla" naranja claro; línea del árbol elegido en naranja; mapa de fondo en crema y turquesa. Solo en modo claro (clase `claro` en `<html>`, que pone `aplicarModo`). Se probó y se descartó un Sierpinski chico en cada tarjeta. Naranja del modo claro: `--sap: #EE8400`, el mismo del logo (antes `#C96A00`); la etiqueta "Árbol" lleva letra oscura (`--on-tag`).
- **Orden de la pantalla (decidido el 18 nov):** Mi perfil (si está abierto) → Tus árboles (hasta tres) → **Más árboles de la red** (desplegable solo con los árboles que no son de la persona; quien no entró sigue viendo "Árboles de la red" con todos) → el árbol elegido: su tema como título (y "No estás en este árbol" si corresponde), las cifras, Quiero sumarme, acordar el tema, solicitudes, Árbol o Lista e Irme de este árbol. Al elegir un árbol de cualquiera de las dos listas, el desplegable se cierra y la pantalla baja hasta el árbol elegido.
- Las uniones no llevan relleno: dejan ver el fondo de Montevideo (que se queda por ahora) y llevan borde fino solo cuando la tríada está completa.
- Se agregó el token `--on-sap` (texto sobre el naranja, claro y oscuro) para que las letras tengan contraste sobre las posiciones Aceptadas.
- Textos cambiados: pestaña "Árbol", "Ver en el árbol" (Lista), el desplegable de árboles y la ficha; la leyenda nueva conserva "+ Podés convocar" cuando hay posiciones para convocar.
- Página de revisión con los datos reales (sin correos, no está en el repositorio porque tiene nombres): https://claude.ai/artifact/G2uJYVx8oUVrDjLkSc8UVJ

Lista de cambios acordada:

1. **La pestaña "Mapa" pasa a llamarse "Árbol"** y dibuja el triángulo de Sierpinski **como el símbolo de play** (apunta a la derecha), igual que el logo. Es la vista del árbol desde el cielo. Quedan dos vistas: Árbol y Lista. **El fondo de Montevideo se queda por ahora** (se revisa después).
2. **Las personas son los triángulos que apuntan como el play; las uniones (tríadas) son los que apuntan al revés.** Cada alcance subdivide el triángulo de cada posición en tres (la misma persona y las dos que convoca) con la unión en el medio. El árbol ocupa siempre el mismo triángulo: crecer es llenarlo de detalle. Ejemplo: alcance 2 = 9 personas y 4 uniones.
3. **Numeración:** la semilla va 1 arriba a la izquierda, 2 en la punta, 3 abajo (sentido horario). En cada tríada, la persona que sigue (p.1) queda en la misma esquina de la región, y p.2 y p.3 ocupan las otras dos esquinas **en sentido horario** a partir de ella. Imagen de referencia: `mapa/sierpinski-referencia.png` (alcances 1, 2 y 3).
4. **Profundidad:** se dibuja hasta el alcance más alto que esté abierto (con el freno del tema y el límite de tres alcances). Las posiciones Por convocar se dibujan como triángulos vacíos.
   - **Para revisar al probar:** con el árbol t1 (alcance 2 completo, alcance 3 vacío) esto achica a las 9 personas para dibujar las 18 posiciones vacías, y los nombres dejan de entrar. Si se lee peor, la alternativa es dibujar hasta el alcance más alto con gente y mostrar el siguiente al tocar el propio triángulo. Lo decide Virginia al revisar.
5. **Colores** (usar los tokens que ya existen, en modo claro y oscuro):
   - Personas, un solo color: naranja `--sap`, con tres intensidades por estado: **Aceptada** relleno pleno; **Convocada** relleno suave y borde punteado; **Por convocar** solo borde tenue, sin relleno.
   - Uniones: del color del fondo (son los huecos, como en el logo), con un borde fino cuando su tríada está completa (las tres posiciones Aceptadas).
   - Cian `--accent`: borde en **tus posiciones** (siempre se ve dónde estás) y en las posiciones de la persona que se toca.
   - El color **ya no muestra el alcance** (lo muestra el tamaño): la paleta de 10 colores por alcance deja de usarse en el árbol.
   - Materialización (más adelante): un segundo color, solo en el anillo de afuera.
6. **La unión central dice "A1 de N · X personas"**, con N = el alcance más alto con al menos una persona Aceptada. Las demás uniones muestran "A2", "A3"… mientras el texto entra. Al acercarse a una persona, la unión central de esa vista dice por ejemplo "A2 de 4".
7. **Etiquetas según el tamaño:** posición y nombre; después solo la posición; después nada. Como referencia, en un celular (triángulo de unos 340 px) cada persona mide 170 px en el alcance 1, 85 en el 2, 42 en el 3, 21 en el 4.
8. **Tocar:** al tocar a una persona se encienden en cian todas sus posiciones (la misma persona en cada alcance), aparece su tarjeta y un botón **"Acercar"** que lleva a lo que creció desde ella (su región, que es otro Sierpinski con un alcance menos). "Todo" vuelve al árbol entero. Al tocar una unión se ve quiénes la forman. Convocar sigue igual: en tus posiciones Por convocar hay un "+" para convocar.
9. **Leyenda:** "El tamaño muestra el alcance y el color, el estado de cada posición." con las muestras Aceptada, Convocada, Por convocar y Tus posiciones. Reemplaza "El color muestra el alcance y el borde muestra el estado de la posición".
10. **La Lista no cambia.**

Geometría (reemplaza `mgroup`/`mpoint`/`OFF` del moño en `app/Index.html`):

```js
// Triángulo exterior como play (y hacia abajo): esquinas 0 = arriba izq, 1 = punta, 2 = abajo izq.
var h = s * Math.sqrt(3) / 2, T = [[0, 0], [h, s / 2], [0, s]];
function mid(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }
function horario(a, b, c) { return (b[0]-a[0])*(c[1]-a[1]) - (b[1]-a[1])*(c[0]-a[0]) > 0; } // y hacia abajo
// region(slot): triángulo de una posición; k = esquina donde sigue esa persona.
// Semilla: la posición i (1, 2, 3) es la esquina i-1 de T, con k = i-1.
// Subdividir la región P (esquinas P0, P1, P2) de la posición `slot` con persona en la esquina k:
//   sub[i] = [P[i], mid(P[i], P[(i+1)%3]), mid(P[i], P[(i+2)%3])]  reordenado para que sub[i][i] = P[i]
//   unión = [mid(P0,P1), mid(P1,P2), mid(P0,P2)]   (rótulo "A" + alcance de la subdivisión)
//   slot+'.1' -> sub[k] (misma persona, misma esquina k)
//   slot+'.2', slot+'.3' -> las otras dos esquinas, en el orden en que (P[k], P[a], P[b]) es horario
// La persona de una posición es pidOfSlot(slot) (sin los .1 del final), como hoy.
```

Una versión en Python que dibuja la imagen de referencia está en la conversación de diseño del 18 nov; la regla de arriba alcanza para reproducirla.

## Enlaces

- App principal: https://script.google.com/macros/s/AKfycbz5JrZew87Yr1pVm9h6yWotEfMl3RbiGMLQRP4g3C7sBgfDi-0wMxtvPyOIA1--4N1dBQ/exec
- App de prueba: https://script.google.com/macros/s/AKfycbwkovsL_-gWgo74ZszytqWGzyP2nZioPtvNda-91HYio5Bz_A5So32rmm0iJWTyJEvO4A/exec
- Editor de Apps Script: https://script.google.com/home/projects/1gRmAUtMbzsFaRUk73aswJ77SluneqjiEB3uUbEZsThEIw43tYNNjzXY4/edit
- Planilla: https://docs.google.com/spreadsheets/d/1RqiKrjwNhJcK7soUsX_vkRyC_eAtIi6konjOEXLU2ng/edit (pestañas Personas, Árboles, Quieren sumarse, Cómo se juega)
- Simulación (página privada de Claude): https://claude.ai/artifact/XUPqUD4o2AahCveaH1YzD9
- Lienzo de diseño (logo, fondo, bocetos): https://claude.ai/artifact/DdxZTSB8qeDSgvs4dMrK9V

## Estado al cierre

- **Principal y prueba:** versión 50 = este repositorio (`app/`). Incluye los bloques 1, 1b y 1c (ver abajo) sobre el diseño anterior: inicio con tres puertas, "Ver la red" con desplegable de árboles + mapa + lista, fondo de Montevideo con datos abiertos, modo claro/oscuro.
- **Migración hecha** (3 nov 2026): en la planilla "Invitada" pasó a "Convocada" (Personas y Quieren sumarse) y las columnas se llaman "Convocó (posición)" y "Fecha de convocatoria". El código sigue leyendo "Invitada" por si aparece alguna fila vieja.
- **Pendiente:** ejecutar `ordenarPlanilla` desde el editor para reescribir la hoja "Cómo se juega". Se decidió hacerlo **después del bloque 2**, para no hacerlo dos veces; la hoja todavía muestra el texto viejo (lema "entrena", "invitación"). Antes, repasar con Opus el texto de la hoja: hay filas que contradicen reglas del bloque 2 (Árbol, Tríadas siguientes, Nombre del árbol/tipo, vencimiento de convocatorias), "Alcance" usa la palabra "nivel", faltan los estados de posición, el estado del árbol dice "nombre" en vez de "tema", y conviene separar lo del juego de lo de las pestañas. En el editor, el selector de funciones: abrirlo y elegir la opción con la herramienta de búsqueda de elementos (find + clic por referencia); hacer scroll dentro de la lista congeló la pestaña.
- Regla de texto: todo con mayúscula inicial en etiquetas y leyendas. La regla 1 del texto de bienvenida ("Se requiere una invitación para empezar") se deja como está.

## Bloque 1c · Aceptada, cifras de la red y Lo que importa (IMPLEMENTADO y publicado, versión 50)

Acordado el 4 nov 2026, implementado y probado en el simulador (regresión sin errores). **Publicado el 4 nov 2026 en la prueba y la principal (versión 50); migrarConvocadas ya se ejecutó ("Activa" pasó a "Aceptada").**

1. Estado de posición **Aceptada** en lugar de Ocupada: leyenda, filtro "Aceptadas", "Todavía no hay posiciones aceptadas". En la planilla el estado "Activa" pasa a "Aceptada" (el código lee los dos).
2. La red hoy: "N personas en M posiciones" (una persona puede estar en varios árboles).
3. Al plantar: "El tema del árbol lo acuerdan las tres personas de la semilla cuando entren. Esta semilla cuenta como uno de tus tres árboles."
4. Tarjeta: "Acordar el tema" / "El tema es Lo que importa a quienes forman el árbol."
5. Tercer árbol (opción A): "Esa persona ya está en tres árboles, que es el máximo. Puede sumarse a este cuando libere uno." (y la variante al plantar).
6. Error al convocar una posición que alguien convocó un instante antes: "Alguien ya convocó a esa posición."
7. **Lo que importa siempre con mayúscula** cuando nombra el concepto; las frases conjugadas se reescriben para usar el nombre ("tu nombre y Lo que importa"). Corregido en la pantalla del código y en la hoja (Entrar, Transparencia, Quieren sumarse). Falta el texto oculto de "Cómo funciona" (se revisa con ese texto).

Pendientes nuevos (4 nov):
- **Botón para irse de un árbol** (bloque 2). Decidido el 4 nov: a las tríadas que convocó se les avisa que esa persona salió y ellas deciden qué hacen; la posición vuelve a "Por convocar" y el grupo se reorganiza para convocarla de nuevo; alguien de la semilla puede irse antes de que se acuerde el tema. Es lo que hace que "Puede sumarse a este cuando libere uno" se pueda cumplir. Reglas aprobadas el 4 nov (propuestas de Claude, aceptadas todas):
  1. Quién convoca la posición vacía: las otras dos personas de la tríada donde está esa posición (si se va la 2, convocan la 1 y la 3). Si se va la persona de una posición, quedan por convocar esa posición y toda su cadena (2.1, 2.1.1…), porque es la misma persona en cada alcance; quien la acepte hereda la cadena.
  2. Convocatorias pendientes que había hecho: siguen valiendo (son convocatorias al árbol, no a la persona).
  3. Si se va la persona 1: la tarea de coordinar los pedidos para sumarse pasa a quien acepte la posición 1 y, mientras tanto, a las otras dos personas de la semilla.
  4. Si se va alguien de la semilla antes de acordar el tema: se borra su acuerdo; la propuesta de tema sigue en pie si la hizo otra persona y se borra si era suya. El tema necesita el acuerdo de las tres personas, incluida la nueva.
  5. Confirmación antes de irse (irse no tiene vuelta atrás; para volver hace falta una convocatoria nueva): "¿Irte de este árbol? Tu posición vuelve a Por convocar."
  6. La restricción actual de la administradora (solo quitar personas sin nadie en sus tríadas) deja de tener sentido y se reemplaza por esta misma lógica.
- **Carga de la persona 1:** hoy todas las solicitudes nuevas le llegan a ella; con árboles grandes puede ser demasiado. Revisarlo cuando se discutan las solicitudes.
- **Alcance máximo:** el juego llega hasta el alcance 20 (3²⁰ ≈ 3.500 millones de personas; el 21 superaría la población mundial). La app tiene hoy un tope de 10, que viene del MVP.
- **Historial de participación de cada persona** (bloque 3 o 4): definir cómo funciona. Las convocatorias vencidas o canceladas hoy se borran de la planilla.
- Tercer árbol, opción C (más adelante): que la persona apoye el árbol con un cupo de apoyo en lugar de ocupar una posición, cuando existan los apoyos.

## Bloque 1b · tema del árbol y textos de convocatoria (IMPLEMENTADO y publicado, versión 49)

Acordados y publicados el 3 nov 2026. La migración de columnas de Árboles ya se ejecutó.

1. Correo de convocatoria: "X te convocó a su tríada semilla de un árbol nuevo de WhatMatters, en la posición N." + "El tema de este árbol lo acuerdan las tres personas de la semilla." / con tema: "X te convocó a su tríada del árbol «T» de WhatMatters, en la posición N." Después: "Con el botón podés ver la convocatoria." Se sacaron "Si es tu primera vez…" y "Este enlace es personal…".
2. Página de aceptar: título "X te convocó a su tríada"; párrafo "Es la tríada semilla de un árbol nuevo de WhatMatters. Vas a ocupar la posición N con el correo C. El tema de este árbol lo acuerdan las tres personas de la semilla." Si ya está en otro árbol: "Ya estás en otro árbol, así que entrás con los mismos datos que ya están en tu perfil."
3. Ya no aparece "Quiero sumarme a este árbol" cuando hay una convocatoria pendiente a ese árbol.
4. Árbol: **tema** en lugar de nombre en toda la app (inventario de 21 puntos aprobado). Acordar el tema es **de cero**: sin propuesta inicial, campo vacío, lo que importa a cada persona de la semilla se ve como texto. Debajo del título de la tarjeta: "El tema es lo que importa a quienes forman el árbol."
5. Ayuda de Lo que importa: "Al menos una palabra, luego se puede cambiar o ampliar. Puede ser cualquier tema: una idea, una causa, un lugar…"
6. "Ver cómo funciona": la puerta se queda, pero solo muestra "Este espacio está en proceso de redacción. Las dudas y los comentarios son bienvenidos por correo a whatmatters.pro@gmail.com." El texto anterior (reglas, semilla, avisos de privacidad) queda para revisar junto con la hoja "Cómo se juega".
7. Planilla: columnas de Árboles "Nombre" → "Tema" y "Propuesta: nombre" → "Propuesta: tema" (hecho con migrarConvocadas, que hace las dos migraciones y se puede repetir).
8. Código: etiquetas internas acordes al vocabulario: el árbol tiene `tema` (y `titulo` para lo que se muestra, que puede ser "Semilla de…"), la persona `loQueImporta`, la convocatoria `arbolTema`; el modo claro/oscuro se llama `modo`.

Pendientes nuevos:
- Frase que explique que el botón del correo entra sin clave (por ahora no va ninguna).
- **Cambiar el tema y el lugar de un árbol** (bloque futuro; los árboles temáticos existentes quedan sin lugar hasta entonces): quién propone, qué umbral (probablemente decisión estructural: dos tercios, persona por persona) y el fork para quien no esté de acuerdo.
- Revisar el texto de "Cómo funciona" y de la hoja "Cómo se juega" como una sola fuente (versión corta y larga).

## Vocabulario acordado

- **Posición** (nunca "lugar" para una posición). Estados: **Aceptada** (antes Ocupada), **Convocada**, **Por convocar**. No se usa "libre" ni "vacía".
- **Alcance:** **En proceso** o **Completo**.
- **Convocar** en todos lados (acción y estado), también en correos y en la planilla.
- **Lo que importa** se escribe siempre con mayúscula cuando nombra el concepto (es también el nombre de la app en castellano).
- **Tema del árbol** = lo que importa a quienes forman el árbol (lo acuerdan las tres personas de la semilla). El árbol no tiene "nombre": el nombre es de la persona. **Lo que importa** = el tema de cada persona.
- **Lugar** = geográfico (lugar del árbol, ciudad, lugar que te gusta). No "zona".
- **Semilla** = alcance 1. **Árbol** = desde que hay al menos una persona en el alcance 2. La semilla pasa a llamarse **tríada base del tronco** cuando se completa el alcance 2.
- **Tronco (decidido por Virginia el 27 dic; SIN PROGRAMAR):** la semilla pasa a llamarse «Tronco» (ya no «tríada base del tronco») cuando se completa A2. Son las mismas posiciones 1, 2 y 3, que escriben siempre el acuerdo. Las tríadas intermedias no se llaman tronco: van con su código. Cambiar en `triName` (Index.html) y en la hoja «Cómo se juega» (Code.gs).
- Lema (reemplazado el 22 dic 2026 por la frase de la portada; ver "Textos"): "Un juego serio y emocionante que recompensa nuestra habilidad para ponernos de acuerdo en lo importante." (en compu dos renglones, corte después de "habilidad"; en celular cuatro: "Un juego serio y emocionante / que recompensa nuestra habilidad / para ponernos de acuerdo / en lo importante."). Es una intención del juego, no una promesa inmediata.

## Bloque 1 · textos, colores y filtros (IMPLEMENTADO y publicado, versión 48)

1. Lema nuevo (app y hoja "Cómo se juega").
2. Estados de posición en leyenda, tarjetas, lista y mensajes: Ocupada · Convocada · Por convocar.
3. Filtros de la lista: Todas · Ocupadas · Convocadas · Por convocar.
4. Leyenda: título "Alcance de las posiciones de cada árbol"; frase "El color muestra el alcance y el borde muestra el estado de la posición"; aro punteado "podés convocar".
5. "Tenés N posiciones por convocar" (sin "invitar").
6. Identificador de posición (P1, P2.3…): blanco igual que el nombre cuando la posición está ocupada; gris cuando no (convocadas y por convocar), en mapa y lista.
7. Convocar en todos lados: botón "Convocar", correos ("… te convoca a su tríada en WhatMatters"), hoja.
8. **Migración en la misma subida:** en la planilla, estado "Invitada" → "Convocada" (Personas y Quieren sumarse) y columna "Invitó (posición)" → "Convocó (posición)". El código tiene que leer los dos valores durante la migración.
9. El aviso "Este enlace es personal: conviene no reenviarlo" en el correo de convocatoria queda como está.

## Bloque 2 · reglas del juego (reglas cerradas el 4 nov, sin implementar; implementar con Sonnet)

El botón para irse de un árbol (ver pendientes del bloque 1c, seis reglas aprobadas) **entra en este bloque** (decidido el 4 nov).

0. Con el cambio a tema: "el freno del nombre" pasa a ser **el freno del tema**, y "acordar el nombre pide nombre y lugar" pasa a **tema y lugar**.
1. **Convocar sin esperar:** cada persona puede llenar su propia tríada del alcance siguiente apenas entra, sin esperar a que se complete la tríada por la que entró.
   - Se mantiene el **freno del nombre**: hasta que la semilla acuerda el nombre no se abren tríadas siguientes.
   - **Límite de tres alcances:** el alcance N se abre solo si el alcance N−3 está completo (el 4 necesita el 1 completo; el 5, el 2; etc.). Con el freno del nombre, el primer límite que frena de verdad es el 5.
   - Quien quiera convocar en una tríada todavía bloqueada ve por qué ("Se abre cuando se complete el alcance 2").
   - **Decidido el 4 nov:** hoy la primera tríada propia ya se abre apenas se entra; lo que cambia es que se saca la espera entre las tríadas propias de cada persona (hoy la siguiente espera a que la anterior esté completa). Los únicos frenos son el del tema y el límite de tres alcances.
   - **Decidido el 4 nov:** si un alcance completo deja de estarlo (alguien se va o vence una convocatoria), el límite solo frena convocatorias nuevas; las posiciones aceptadas y las convocatorias pendientes de alcances más altos siguen valiendo.
   - **Textos decididos el 4 nov:** "Se abre cuando la semilla acuerde el tema." y "Se abre cuando se complete el alcance N." Reemplazan los mensajes actuales ("se abre cuando se complete la que tenés en el alcance anterior").
   - Probar que el mapa siga legible con árboles desparejos (ramas hasta A5 y otras en A2), en celular y compu. Virginia lo revisa en la copia local publicada como página (ver "Cómo trabajamos").
2. **Vencimiento de convocatorias:** vencen a los **7 días**; recordatorio automático al **5.º día**; al vencer la posición vuelve a "Por convocar" y quien convocó recibe un aviso (puede convocar de nuevo, incluso a la misma persona). Necesita una tarea programada diaria en Apps Script (se instala ejecutando una función una vez desde el editor). La convocatoria existente a la posición 3.3 es a un correo de Virginia: sirve para probar que vence apenas se active la regla.
   - **Decidido el 4 nov:**
     - Recordatorio del 5.º día: a la persona convocada (el correo de convocatoria con la línea "Esta convocatoria vence el [fecha].") y también a quien convocó.
     - Aviso al vencer: a quien convocó ("La convocatoria a [correo] para la posición N venció. La posición vuelve a Por convocar y se puede convocar de nuevo, también a la misma persona.") y también a la convocada.
     - Al vencer se borra la fila de la planilla, igual que al cancelar.
     - Convocatorias pendientes al activar la regla: el plazo cuenta desde su fecha original; las que ya pasaron el 5.º día reciben el recordatorio al activarse y vencen 2 días después (la de 3.3 prueba las dos cosas).
     - Tarea diaria a las 9 (hora de Montevideo) para los correos; además, al abrir la app, una convocatoria con más de 7 días se muestra como Por convocar.
     - Recordatorio a quien convocó: "Tu convocatoria a [correo] para la posición N vence el [fecha]. Se puede reenviar desde la app." Aviso de vencimiento a la convocada: "La convocatoria de X a su tríada del árbol «T» venció. Para sumarse hace falta una convocatoria nueva. Podés solicitarla acá:" + botón.
     - "Reenviar convocatoria" reinicia los 7 días y el correo dice la fecha nueva.
     - Si vence una convocatoria que salió de una solicitud, la solicitud no se reabre (opción A): la persona recibe el aviso con el botón para solicitar de nuevo.
     - Página de convocatoria vencida: "Esta convocatoria venció. Para sumarse hace falta una convocatoria nueva. Podés solicitarla acá:" + botón "Solicitar sumarme". Si la persona ya está en tres árboles, el botón no aparece y se muestra el mensaje de los tres árboles.
     - La solicitud que sale de una convocatoria vencida llega a quien convocó, ya asignada a la misma posición. Pasa a la persona 1, como cualquier otra, si quien convocó se fue del árbol o si la posición ya no está Por convocar.
     - Los textos del ingreso con código ("Si no lo pediste…", "Se puede pedir uno nuevo", "Se puede pedir un código nuevo") quedan con "pedir".
   - Vocabulario (4 nov): "solicitud" en lugar de "pedido" y "solicitar" en lugar de "pedir" cuando se trata de sumarse a un árbol (unos quince textos: mostrar la lista antes de implementar). "Quieren sumarse" y "Quiero sumarme" quedan como están.
3. **Árbol / semilla:** nueva definición (ver vocabulario). Hoy el código marca árbol al completar el alcance 2: cambiarlo.
4. **Subtítulo de cada árbol:** sacar el tipo (temático/geográfico). Mostrar: **alcance completo** (el más alto con todas sus posiciones ocupadas), **alcance en proceso** (el más alto con al menos una persona activa o convocada), **personas** (activas) y **tu posición** (solo si estás en ese árbol). Ejemplo: "Completo: 2 · En proceso: 4 · 12 personas · Tu posición: 1.2".
5. **Lugar del árbol:** sin tipo; nombre y lugar para todos (acordar el nombre pide nombre y lugar). Ajustar las columnas Tipo/Lugar de la hoja Árboles.
6. **Ciudad y lugar de cada persona** (al entrar y en Mi perfil), con el buscador de lugares incorporado de Apps Script (Maps.newGeocoder), sin pegar enlaces de Google Maps:
   - **Ciudad: obligatoria.**
   - **Un lugar que te guste: opcional.** Texto acordado (actualizado el 4 nov): "Un lugar que te guste, solo a los efectos de dibujar el mapa del juego, que es público. Puede ser una plaza, un parque, una cafetería, etc. No es obligatorio: si preferís no elegir uno, el mapa marca un punto central de la ciudad que elijas, por ejemplo Plaza Independencia si es Montevideo. Siempre se puede cambiar desde Mi perfil."
   - **Punto por defecto:** una lista propia con la plaza principal de cada ciudad donde ya hay gente (Montevideo → Plaza Independencia; Punta del Este → Plaza Artigas), que crece con las ciudades nuevas. Para las demás ciudades, el punto que da el buscador de Google (no siempre es una plaza; verificar dónde cae el de Montevideo).
   - Idea de fondo: que cada persona quede georreferenciada a un lugar donde estaría dispuesta a encontrarse, para que el juego potencie el encuentro virtual y presencial.

### Decisiones del 4 nov (reglas 3 a 6 e irse)

- Regla 3: "al menos una persona en el alcance 2" = una persona Aceptada (Convocada no alcanza). "Tríada base del tronco" solo aparece en la hoja "Cómo se juega" por ahora.
- Regla 4: formato "Lugar · Completo: A2 · En proceso: A4 · 12 personas · X posiciones · Tu posición: 1.2", siempre con la A de Alcance y con personas y posiciones. Sin alcance completo no va "Completo" (ej.: "En proceso: A1 · 2 personas · 2 posiciones"); sin alcance en proceso por encima del completo no va "En proceso". Solo cuentan las Aceptadas. **Posiciones** se cuentan entrelazadas (quien está en 1 ocupa también 1.1, 1.1.1…), hasta el alcance más alto del árbol con alguien Aceptado: con el alcance 2 completo son 9 personas en 12 posiciones. Va en la tarjeta de cada árbol y arriba del árbol que se mira (reemplaza "N personas · árbol A5 · alcance 2 completo"). El lugar va al principio.
- La red hoy: "X personas · X posiciones · X árboles" (sin "en"), con las posiciones contadas igual que en el subtítulo; una persona en varios árboles cuenta una vez. Se cuenta igual en todos lados.
- Regla 5: el lugar del árbol se elige con el mismo buscador que la ciudad (ciudad, región o país) más la opción "Todo el planeta". Árboles existentes: los geográficos conservan su lugar; los temáticos quedan sin lugar. En la planilla se sacan las columnas de tipo y "Lugar (si es geográfico)" pasa a "Lugar".
- Regla 6: a quienes ya están y no tienen ciudad se les pide una sola vez al entrar. Todas las personas participantes ven ciudad y lugar de todas. En este bloque se muestran en Mi perfil y en la tarjeta de cada persona ("Montevideo · Café Brasilero"). Plazas por defecto: pestaña "Ciudades" en la planilla (opción C), que arranca con Montevideo → Plaza Independencia y Punta del Este → Plaza Artigas; cada ciudad nueva se agrega sola con el punto de Google y la administradora lo puede cambiar por una plaza. Buscador: hasta cinco resultados por nombre o dirección, primero los de la ciudad elegida (puede no encontrar lugares chicos por nombre: se escribe la dirección). Quien todavía no entró ve todo, igual que quien entró (opción B).
- Irse: los avisos de vencimiento de las convocatorias de quien se fue llegan a las otras dos personas de su tríada. Aviso: "[Nombre] se fue del árbol «T» y la posición N vuelve a Por convocar. La pueden convocar [A] y [B]." (a las otras dos de su tríada y a quienes estaban en las tríadas que convocó). Botón "Irme de este árbol" al pie del árbol. Se puede uno ir del único árbol; para volver hace falta una convocatoria nueva. Cuando la administradora quita a alguien salen los mismos avisos; la persona quitada recibe: "Tu posición en el árbol «T» volvió a Por convocar. Si querés saber más, se puede escribir a whatmatters.pro@gmail.com." + "Seguís participando en tus otros árboles." o, si era su único árbol, "Para volver hace falta una convocatoria nueva."
- Vocabulario: "grupo apartado" y "grupo compartido" ya no se usan. Hay personas convocadas y aceptadas; siempre lenguaje amigable, no confrontativo.

## Bloque 3 · administración y búsqueda (acordado, sin implementar)

1. **Panel de administración** (solo para la administradora = la cuenta que publicó la app): personas con correo (corregir nombre, quitar de un árbol), convocatorias pendientes (reenviar, cancelar), pedidos de sumarse, y un botón para actualizar la hoja "Cómo se juega" (reemplaza el paso por el editor). Hoy esas herramientas solo aparecen al tocar a una persona en la pestaña Mapa, y no se encuentran fácil.
2. **Un solo buscador** arriba, siempre visible, que busque árboles y personas de toda la red. Resultados agrupados: Árboles (abre el árbol) y Personas (nombre · posición · árbol; abre el árbol y lleva a la persona). Reemplaza "Buscar un árbol" y "Buscar a una persona". El servidor suma un índice con nombre, árbol y posición de cada persona, **sin correos**. Si la red crece a miles de personas, la búsqueda pasa al servidor.

## Para más adelante

- Rediseño visual de los correos.
- Landing en whatmatters.pro (la app de Apps Script no puede usar un dominio propio: landing estática en el dominio + la app sigue en Apps Script). Ícono de la pestaña y crédito a los datos abiertos, ahí.
- Mapa del lugar real de cada árbol (hoy todos muestran Montevideo).
- Mapa con todos los árboles juntos; conversación por árbol; Apoyos; Bosques y micorrizas; Recompensas.

## Cómo probar sin publicar

```
cd test
python3 mkharness.py          # arma test/harness.html con app/ + el simulador de Google
node regresion.js             # prueba de regresión: debe terminar en "ERRS []"
node capturas-visitante.js    # capturas de las pantallas para quien no entró
```
Requiere Node con Playwright y Chromium.

## Cómo publicar en Apps Script (con Claude en Chrome)

Atajo que funcionó el 3 nov: subir el código a una rama temporal del repositorio y, desde la consola del editor, leerlo con `fetch` de `raw.githubusercontent.com` (funciona desde la página del editor), para no pasar los archivos por la conversación. Hace falta activar "Permitir salida a la red" en Configuración > Capacidades. La lista de versiones del diálogo de implementaciones puede no mostrar la versión recién creada: recargar el editor y volver a abrir el diálogo. Mejor aún: subir los cambios directo a `main` y leerlos desde el editor con la dirección del envío (`raw.githubusercontent.com/…/<commit>/app/…`), así no quedan ramas temporales (desde aquí no se pueden borrar ramas). Pasos completos:

1. Abrir el editor. Con JavaScript, agregar un `<input type="file">` oculto (aria-label "wm upload") que guarde el texto del archivo en `window.__wmfile`.
2. Subir el archivo con la herramienta de subida (la ruta tiene que estar bajo el directorio de trabajo).
3. `monaco.editor.getModels()`: `file_1.js` es Código.gs y `file_2.html` es Index.html. Hacer `setValue(window.__wmfile)` en el modelo que corresponde y verificar la suma (`h=(h*31+c.codePointAt(0))>>>0` sobre `for…of`) contra la copia local.
4. Guardar con ctrl+s (si aparece "¿Salir del sitio?", guardar de nuevo); recargar y volver a verificar las sumas.
5. Implementar → Administrar implementaciones. **Fijarse en la descripción** cuál es "principal" y cuál "prueba" (el orden puede cambiar). Lápiz → Versión → "Nueva versión" (o elegir la versión ya probada para la principal) → descripción → Implementar.
6. Verificar el enlace con `?v=N`.

Cuidados: si la pestaña del editor deja de responder a las capturas, cerrarla y abrir otra; el desplegable de funciones del editor no responde bien a la automatización.

## Estructura del repositorio

- `app/` — el código de la app (Código.gs e Index.html), igual al publicado en la prueba.
- `test/` — simulador de los servicios de Google y pruebas automáticas.
- `mapa/` — programas que dibujan el fondo de Montevideo y arman la simulación (`construir.sh`).
- `logo/` — programas del logo.


## Planilla: columnas (decidido y publicado el 6 nov: versión 56 en prueba y en principal)
- Personas: **Árbol** va antes de **Posición**; "Convocó (posición)" pasa a **Convocada por (posición)**.
- Quieren sumarse: "Lugar" pasa a **Posición elegida**; "Asignado a (posición)" pasa a **Decide (posición)**; **Id** y **Clave** se ocultan (la app las sigue usando).
- Árboles: "Posiciones por convocar por salida" pasa a **Por convocar por salida**.
- La app lee y escribe cada columna **por el nombre de su cabecera** (`colsOf_`, `readTable_`, `putRow_`, `putCells_`), así que las columnas se pueden reordenar a mano sin tocar el código; reconoce también los nombres viejos (`COL_ALT`).
- Migración automática y repetible (`migrarColumnas_`, bandera `setup_columnas_v1`): corrió en el primer arranque con el código nuevo (v56, 6 nov). Se publicó en prueba y principal seguidas. Copia de seguridad previa en Drive: "WhatMatters planilla — copia antes de columnas por nombre (6 nov 2026)".
- Pendiente: la hoja "Cómo se juega" todavía describe las columnas con el orden y los nombres viejos (solo se cambió el rótulo de Convocada por); se reescribe con la revisión de Opus.
- Pruebas: `test/regresion-columnas.js`.

## Tema del árbol · mecanismo simplificado (decidido e implementado el 22 dic 2026)
- El tema lo acuerdan conversando las tres personas de la semilla, por fuera de la app. **La posición 1 lo anota** (tema y lugar) cuando entraron las tres, y **lo puede corregir siempre**. A las otras dos les llega un correo cuando se anota o se corrige.
- Se sacaron la propuesta, "Estoy de acuerdo" y "Propongo otro tema". El alcance 2 sigue esperando a que haya tema. La tarjeta no muestra Lo que importa de cada persona.
- Las columnas de propuesta de la hoja Árboles quedan sin uso. Reemplaza lo decidido antes sobre acordar y cambiar el tema.
- **Pendiente de conversar:** Lo que importa en el perfil: hoy es uno por persona, pero cada una puede estar en hasta tres árboles.
- **Publicado en la prueba como versión 60 (22 dic 2026):** este mecanismo, el título «Tema y Lugar», «los anota P1: nombre», la ficha del árbol por renglones (alcance en uno solo; las tarjetas de «Tus árboles» quedan compactas), letras más grandes, bordes en los campos, señal al abrir un árbol y textos sin imperativos. Falta la revisión de Virginia; la principal no se tocó.
- **Versión 61 en la prueba (22 dic 2026):** para el tema y el lugar se dice «Modificar» y no «Corregir» (enlace, aviso, correo y texto de «Cómo se juega»). «Corregir nombre», de la administradora, queda igual.

## Mi perfil · temas, ciudad y punto de encuentro (decidido e implementado el 22 dic 2026, versión 62 en la prueba)
- **Lo que importa:** de uno a tres temas, que no van atados a los árboles. Se guardan en la misma celda, separados por « · » (hasta 80 caracteres cada uno).
- **Al entrar** se piden nombre, un tema y ciudad; el resto se completa en Mi perfil.
- **«Un posible punto de encuentro»** (antes «Un lugar que te guste»): uno, opcional, un lugar público. La columna de la planilla conserva su nombre.
- **Mapa:** los puntos se siguen guardando; el dibujo queda para más adelante, como tercera vista (Árbol, Lista, Mapa). La app ya no lo nombra al pedir los datos.
- Se sacó la posición del perfil (cambia en cada árbol).
- La principal, mientras siga con la versión anterior, muestra los temas en un solo campo y recorta a 120 caracteres al guardar.
- Falta la revisión de Virginia.
- **Versión 63 en la prueba (22 dic 2026):** se sacó el botón «Acercar» de la ficha de cada persona (decidido por Virginia: alcanza con +, −, Yo y Todo).
- **Versión 64 en la prueba (22 dic 2026):** modo claro más legible adentro de la app: texto casi negro, verde y verde azulado más oscuros, sin halo, campos blancos; hoja clara con el paisaje a los costados en pantallas anchas y fondo suave en el celular. La bienvenida y el modo oscuro no cambian. Falta la revisión de Virginia.
- **Versión 65 en la prueba (22 dic 2026):** mismo ancho en los dos modos, con 640 px de contenido (a Virginia le gusta más grande).
- **Versión 66 en la prueba (22 dic 2026):** al cambiar de modo nada se mueve (mismo margen de 18 px arriba en pantallas anchas y botón de modo de ancho fijo).

## Reemplazado el 2 de enero de 2027
- **Quién escribe.** Hasta la 100, la propuesta la podía escribir o modificar cualquiera de las tres personas de la tríada, y el acuerdo, cualquiera de las posiciones 1, 2 y 3. El botón les aparecía a las tres y no se sabía a quién le tocaba. Se descartó asignar de antemano a quien convocó a la tríada: la tarea recaería siempre en la misma persona. También se descartó elegir antes de empezar, porque suma un paso.
- **«Para tener en cuenta»**, debajo del formulario: no se entendía y desaparecía al guardar.
- **«Modo claro / Modo oscuro»** pasa a Apariencia, y **«Económica»**, a «Económico».
- **Casillas de correos** que se guardaban solas al tocarlas: pasan a guardarse con «Guardar».
- **Reglas:** «modalidad» pasa a «modo»; los árboles de una micorriza ya no deciden si suman altura: la suman siempre. Detalle en el historial de reglas.
