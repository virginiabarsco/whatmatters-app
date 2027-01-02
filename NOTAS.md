# WhatMatters · notas de la app

Para retomar el trabajo en una conversación nueva. Última actualización: 2 de enero de 2027.

- **Reglas y vocabulario de WhatMatters** (árbol, acuerdos, recompensas, bosque): doc [WhatMatters: el árbol, el bosque y cómo se decide](https://claude.ai/artifact/M23v9skuGWTJodWadzrLT1). Es la única fuente de las reglas; lo reemplazado está en [WhatMatters: historial de reglas](https://claude.ai/artifact/HbWKHASicTRXA9ThiU9YPm). Si estas notas y el doc dicen algo distinto, vale el doc.
- **Estas notas:** estado de la app, lo pendiente, cómo se ve y cómo se publica.
- **`HISTORIAL.md`:** las notas anteriores completas, con cada decisión y su fecha. No describe lo vigente; no hace falta leerlo para empezar.

## 1. Estado

| | Versión | Dirección |
|---|---|---|
| Principal | 92 | https://whatmatters.pro |
| Prueba | 104 | https://whatmatters.pro/prueba |

- La prueba y la principal comparten la planilla y los datos: **lo que se hace en la prueba es real y los correos salen**.
- **Revisado por Virginia en la prueba (1 y 2 ene):** la pestaña «Red» y las vistas; los puntos de encuentro en Mi perfil; el modo claro más verde; cada acuerdo con su altura (99); las recompensas proyectadas (97), en la app y en las reglas; la convocatoria de alguien que ya está en la red (What M, en «Familia que se elige»); la «i» de la altura y las fichas.
- **Falta revisar:**
  - La 101 a la 104 (qué falta en cada tríada y formulario de acuerdos y propuestas; quién escribe al lado de los nombres, Mi perfil, Apariencia, «Social | Económico»), y con ella el acuerdo esperando respuestas, «Respuestas que faltan» y «Acuerdos anteriores» (98).
  - La entrada de alguien que llega por primera vez (93 a 96): con la primera persona real.
  - El texto de los correos y novedades la próxima vez que se escriba un acuerdo de verdad.
- **Para revisar, «Confianza que se construye»:** What M escribió el acuerdo de la altura 2 (2 ene) y faltan respuestas; cuando estén todas queda logrado. La 103 la revisó Virginia en su mayor parte; de ahí salió la 104.
- La pestaña «Ajustes» de la planilla ya está creada.
- La 95 (30 dic) tiene: una sola pantalla para quien llega convocada (correo de convocatoria y «Tu acceso», con «Aceptar» y «Ahora no»); botón «i» en esa pantalla, en la ficha de una persona o posición y junto a la altura del árbol; la ficha muestra altura y posición («Está en A1 P1 · A2 P1.1»); «Completa»; el correo «Tu acceso» de quien todavía no aceptó. A quien llega convocada no se le ofrece «Quiero sumarme».
- La 96 (30 dic) tiene: los recuadros «i» se abren debajo de lo que explican; texto nuevo de la «i» de la altura; la convocatoria a una semilla sin tema dice que el tema y el lugar los acuerdan las tres personas; desde «Entrar», la convocatoria se ve recién después de escribir el código; «hacer tu aporte»; quien ya está en otro árbol con la sesión abierta ve los mismos datos de la convocatoria. El texto de la hoja «Cómo se juega» dice «Tronco», pero la hoja todavía no se reescribió, así que no se ve.
- El correo «todavía no respondió» nuevo ya vale para todas las personas, porque sale de la tarea diaria.
- Copia de seguridad de la planilla en Drive: «WhatMatters planilla — copia antes de pasar a la principal (26 dic 2026)».
- Hoy la usan Virginia y amistades, sobre todo con cuentas propias de ella. Ningún árbol pasa de la altura 2 completa.

## 2. Lo próximo

**Revisar la 104 en la prueba** (publicada el 2 ene): los nombres arriba al tocar, «Cancelar» y la flecha de atrás, los aportes cerrados al escribir y «Respuestas que faltan».

El permiso de Drive quedó aceptado y la primera copia automática de la planilla se hizo el 2 ene.

1. **Recompensas proyectadas (se llaman así, no «simuladas»).** En la prueba (desde la 97), revisadas por Virginia. Las reglas están en el doc, sección 5 (revisada); lo que falta definir, en la 9.
2. **«Cómo funciona»** se cierra después, porque depende de lo que se defina. El texto es de Virginia y está en un [doc de Drive](https://docs.google.com/document/d/1jZ_fQCDhLMFeybBCfuNAI2zflYVRkz4X2uSP0e1kRH0/edit). La hoja «Cómo se juega» de la planilla se reescribe con el mismo texto, más largo; hoy está atrasada. Al cerrarlo, cambiar también el lema de `README.md` y el de la hoja (`ordenarPlanilla` en `Code.gs`). **No ejecutar `ordenarPlanilla` antes.** «Tronco» y «Ramas» ya se usan en la cuenta de las recompensas (decidido el 1 ene); en el resto de la app, «Tronco» espera a ese texto. La pantalla tiene que decir que el fruto todavía no está en la app y que las recompensas son una proyección.
3. **Una tríada de personas reales** cuando estén las recompensas proyectadas, para ver si alguien nuevo entiende la app.

4. **Reglas por revisar en el doc:** la sección 9 (temas abiertos). Cuando Virginia diga «revisado», pasarla a la copia de Drive, que tiene la lista anterior. Además, ampliar las tres formas de asignar el FCI (6.2): hay un comentario abierto de Virginia en el doc.

### Decidido, sin programar

- **Planilla, paso 2.** Se hace al pasar a la principal la misma versión que la prueba, después de una copia de seguridad: renombrar en Personas «Alcance de entrada» a «Altura de entrada» y «Un lugar que te guste» a «Un posible punto de encuentro»; pasar t1… a «Árbol 1»… en todas las pestañas con columna Árbol; borrar las cuatro columnas sin uso de Árboles (Propuesta: tema, Propuesta: lugar, Propuso, De acuerdo). Los enlaces ya enviados con `arbol=t1` tienen que seguir funcionando. «Fecha del acuerdo» y «Por convocar por salida» se siguen usando.
- **Panel de administración** (solo para la administradora): personas con correo, convocatorias pendientes, solicitudes y un botón para actualizar la hoja «Cómo se juega».
- **Un solo buscador** arriba, para árboles y personas de toda la red, sin mostrar correos. Incluye el buscador de «Más árboles de la red».

### Para más adelante

- Que los correos no salgan del Gmail personal de Virginia. Propuesto: Resend con una dirección @whatmatters.pro, y pasar la planilla, la app, GitHub y DonDominio a la cuenta del proyecto. Postergado: no avanzar hasta que ella lo retome.
- Apoyos, bosques y micorrizas, financiación real.
- Mapa: tercera vista (Árbol, Lista, Mapa) con los puntos de encuentro; fondo con la zona que elija cada persona.
- Bares y otros espacios como puntos de encuentro; verificación de identidad; historial de participación.
- Qué pasa con las solicitudes cuando un árbol es grande: hoy le llegan todas a la posición 1.
- Revisar los textos de «Reunir…» y otras acciones cuando haya un caso real.
- La app tiene un tope de 10 alturas (`MAX_ALCANCE`); el máximo de las reglas es 20.
- Rediseño visual de los correos. Efectos de neón y vidrio en el árbol.

## 3. Cómo trabajamos

**Principio de Virginia, para revisar cada propuesta:** la dinámica se mantiene lo más simple posible. Se quiere fomentar el diálogo en la vida real; la app es el espacio para dejar constancia del acuerdo al que se llega ahí. Cuantos menos pasos y vueltas en la app, mejor.

- **Primero comentamos, después implementamos.** Ante cada propuesta, dar consideraciones antes de hacer nada.
- **No se publica nada sin un pedido explícito** («pasalo a la prueba», «pasala a la principal»).
- Las observaciones se juntan en una lista y salen en una sola versión. Lo que impide usar la app va enseguida. Los cambios de reglas o de pantallas se conversan antes.
- Virginia revisa en la **prueba, con sus datos reales**, no en simulaciones con nombres inventados.
- Las decisiones van numeradas, con opciones a, b, c y una recomendación. Cada respuesta termina con el enlace a lo que hay que revisar.
- Explicar en palabras simples, sin términos técnicos.
- **Un chat por bloque.** Decidir reglas, pantallas y textos: Opus. Programar lo acordado y publicar: Sonnet.
- **Docs y copia de respaldo.** Los docs de reglas y de la película dicen solo lo vigente, y la primera línea indica qué secciones revisó Virginia. En la [carpeta de respaldo](https://drive.google.com/drive/folders/15s0TkRAszdx4wM-k_4Ys90q3rgQSB_Ho) de Drive hay una copia por doc, siempre en el mismo archivo (lo anterior queda en su historial de versiones). Un cambio aprobado en una parte ya revisada se pasa al doc y a la copia en el mismo momento. Lo no revisado espera a que ella diga «revisado». Si edita el doc ella misma, avisa, y se comparan los dos textos.
  - Copia de las reglas: [WhatMatters - Reglas vigentes](https://docs.google.com/document/d/13PnZubyhoCCcCLt5RhiulbtNMZg_ewtnPrO_bp6jr5Q/edit).
  - Copia de la película: [Lo que importa - la película](https://docs.google.com/document/d/1t-oMMOLeEVCtkRbpNmiau9q5zXP4pf7XZYcAN_LXJNk/edit), del doc [Lo que importa: la película](https://claude.ai/artifact/6UFVjVvTXgf3B7ELtuaLLG).
- **Al cerrar un bloque:** si cambió una regla, actualizar el doc; si cambió la app, actualizar estas notas **reemplazando** lo viejo, no sumando debajo. Lo reemplazado que convenga recordar va a `HISTORIAL.md` con su fecha.

## 4. Textos y vocabulario de la app

- **Tú**, no «vos», en pantallas y correos. **Sin imperativos:** «Se puede pedir un código nuevo».
- Lenguaje amigable, no confrontativo. Etiquetas, estados y leyendas con mayúscula inicial. «Lo que importa» siempre con mayúscula cuando nombra el concepto.
- **Aporte** es de una persona, **propuesta** es de una tríada, **acuerdo** es del árbol. Las tríadas **acuerdan** (no «conversan» ni «deciden»): el acuerdo lo decide todo el árbol al responder. No decir «texto» en su lugar.
- **Altura** (no alcance ni nivel), **posición** (no lugar), **convocar** (no invitar), **solicitud** (no pedido), **árbol** (no dibujo), **Modificar** (no Corregir). El árbol tiene **tema** y **lugar**; el nombre es de la persona.
- Posición: Por convocar, Convocada, Aceptada. Altura: En proceso, Completa. Acuerdo: «logrado», no «hecho».
- Códigos: A = altura, T = tríada, P = posición, siempre además de los nombres. La tríada de la semilla es «A1 T1». El código completo («A2 T1 P1.1») va en la ficha, las convocatorias, los correos, Acciones y Novedades; en la ficha, un renglón por altura. En el dibujo y en la lista, donde la tríada ya se ve o hay poco lugar, va solo «P1.1». La «i» explica siempre las tres letras. Cuando «tu tríada» pueda dar duda, se nombra la altura: «tu tríada A2 T1».
- **Nunca aclarar que algo lo puede ver cualquier persona**, ni explicar lo que ya dice el botón. Sin la palabra «fork».
- Las palabras «raíces» y «cosechado» están en las reglas, no en la app. «Tronco» y «Ramas» van solo en la cuenta de las recompensas y en su «i». **Modo** es solo para social y económico (no «modalidad», en la app ni en las reglas); para claro y oscuro se dice **Apariencia**, clara u oscura (2 ene).
- Frase de la portada: «La red social y económica con recompensas que crecen cuando nos ponemos de acuerdo en lo importante.» En compu, corte después de «crecen»; en celular, cuatro renglones. Primer botón: «Ver cómo funciona».
- Contacto del proyecto: whatmatters.pro@gmail.com.

## 5. Cómo es la app

Describe la versión 104.

### Reglas de pantalla

- A la vista queda solo lo escrito y lo que se puede hacer ahora. El resto va detrás de un botoncito «i», uno por recuadro.
- El recuadro de la «i» se abre **debajo del título**. Si el renglón de la «i» es parte de los datos que explica (la altura del árbol, la ficha de una persona o posición, la convocatoria), se abre debajo de esos datos, para no partirlos (decidido el 1 ene). Si el texto es largo, ocupa hasta un tercio de la pantalla y se lee deslizando; una flechita muestra que sigue.
- **En cada pantalla nueva o que se cambie, revisar que se pueda saber qué es cada cosa y qué hay que hacer**, donde pueda hacer falta y sin cargar la pantalla: la explicación va en el botoncito «i» (criterio de Virginia, 30 dic).
- Si un botón lleva a una acción, el espacio para hacerla queda arriba del todo, debajo de lo fijo. Primero se lee y después se escribe: arriba el acuerdo actual (y las propuestas, si corresponde), debajo el recuadro para escribir.
- Fijo arriba: logo, nombre de la persona (abre el perfil), «Salir» y las pestañas **Red · Acciones · Novedades**.
- Oscuro ciberpunk y claro solarpunk, con el mismo ancho (640 px) y sin que nada se mueva al cambiar. El mapa de fondo va solo en la bienvenida. El nombre se escribe «WhatMatters», no en mayúsculas.

### El árbol

- Dos vistas: **Fractal** y **Lista**, con una «i» que explica la que se está viendo. El árbol es un triángulo de Sierpinski orientado como el símbolo de play, igual que el logo. Los triángulos que apuntan como el play son personas; los que apuntan al revés son uniones.
- Debajo, otra fila: **Social** y **Económico** (la palabra «modo» va en la «i»), con una «i» que se abre debajo de los botones en las dos. Siempre se abre en Social. Cambia solo la vista, no el árbol.
- El tamaño muestra la altura y el color, el estado: naranja pleno (Aceptada), suave con borde punteado (Convocada), solo borde (Por convocar). Cian: las posiciones propias y las de la persona que se toca.
- Se dibuja hasta la altura más alta con alguien Aceptado. Una posición vacía nunca se divide. Numeración en sentido horario: la persona que sigue queda en su esquina y .2 y .3 ocupan las otras dos.
- Orden de la pantalla: encabezado (tema · lugar, altura, personas, posiciones), Fractal | Lista, Social | Económico, árbol, leyenda, datos de lo que se toca (`#ficha`), la cuenta de las recompensas en modo económico (`#cuenta`) y «Acuerdos» (`#ayc`).
- Tocar el centro del árbol lleva al acuerdo; tocar otra unión muestra su propuesta; tocar a una persona, sus aportes.

### Recompensas proyectadas (modo económico)

- Se proyecta a la altura más alta con alguien Aceptado, como si estuviera completa. Cada persona recibe 1 RCE, más media por cada altura anterior en la que también está. Solo Pagos por colaboración.
- El valor de la RCE (USD 1.000, igual para todos los árboles) se cambia en la planilla, pestaña «Ajustes». Si la celda no tiene un número, vale 1.000.
- En el árbol, cada persona Aceptada muestra nombre y monto, sin «USD»; si no entran los dos, se ven al acercarse, y un aviso abajo del dibujo lo dice: «Con «+» se ven los nombres y los montos» (en Social, «los nombres»). En la lista, el monto va una sola vez, en la columna de la altura que se proyecta.
- El título de la cuenta lleva una «i» con la misma explicación que la de Social | Económico.
- El título dice «al lograr el acuerdo de la altura N» o, si ya está logrado, «con el acuerdo de la altura N».
- Totales para comprobar, con RCE de USD 1.000: altura 1, 3.000; altura 2, 10.500; altura 3, 33.000; altura 4, 100.500; altura 5, 303.000. Prueba: `test/regresion-recompensas.js`.

### Quién escribe y qué falta (103)

- Una persona por tríada, elegida entre las tres, en cada acuerdo. La puede cambiar cualquiera de las tres. Solo quien escribe ve «Escribir», «Mantener» y «Modificar». Se elige desde que la tríada está completa. Al elegir se ve enseguida y se guarda por detrás.
- Cada tríada dice una sola frase, con lo primero que falta, igual al tocar el triángulo y en la lista de propuestas; los botones van al lado. Orden: personas; quién escribe («¿Quién escribe…?» con tres nombres, o «Falta elegir quién escribe…»); las propuestas que faltan, por nombre («Falta la propuesta de A2 T2. Después, What escribe el acuerdo de la altura 2»); escribir; las respuestas («Faltan 8 respuestas»). Quien escribe lee «Falta que escribas…». «Cambiar» antes de escrito, «Cambiar quién escribe» después.
- En la lista la propia tríada también lleva los nombres, con «(tu tríada)». «Escribir el acuerdo» está junto a A1 T1 y al final de las propuestas. Mientras se escribe no se muestra la línea de quién escribe.
- En la planilla queda como una fila «Elige» en Escritos. Si no hay elección y ya hay un texto, quien escribe es quien lo escribió.
- «Reservas y otros caminos» se ve solo si hay alguno. Logrado el acuerdo, no se agregan reservas nuevas desde la app.

### Escribir acuerdos y propuestas (103 y 104)

- Orden: título; una frase que dice qué hay debajo; el recuadro; los enlaces; «Qué no se sumó y por qué» (cerrado; solo si alguna tríada propuso algo); avisos; botones; y debajo de los botones las propuestas o aportes a tener en cuenta, ordenados por T y con el mismo formato.
- Los aportes y las reservas vienen cerrados; las propuestas, abiertas (104).
- El acuerdo desde la altura 2 trae cargado el anterior. La propuesta empieza vacía.
- Los recuadros para escribir ocupan hasta un tercio de la pantalla, con la misma flechita que los de las «i».

### Moverse (104)

- Al tocar un triángulo o a una persona, los nombres quedan arriba, justo debajo del menú.
- Al cambiar quién escribe hay «Cancelar» y se esconden los demás botones. La flecha de atrás cierra lo que se abrió (elegir quién escribe o lo que se estaba escribiendo) sin salir de la app; con la flecha, lo escrito queda como borrador; con «Cancelar», se descarta.
- Un corte momentáneo al actualizar no muestra nada; el mensaje rojo sale si no se pudo guardar o si la conexión sigue fallando (tres veces seguidas).

### Palabras y códigos (103)

- «Cambiar» es para quién escribe; «modificar», para aportes, propuestas y acuerdos. «Agregar» para enlaces, temas y lugares; «sumar», para aportes, propuestas y sumarse a un árbol.
- Un nombre que aparece solo lleva su código («A1 T1 P1 · Impor Tantistas»; en correos y novedades, «Amanda (A2 T2 P2.3)»). No hace falta si el código de la tríada está al lado, ni dentro de frases de la app o botones. Los asuntos de los correos van sin código.
- La pantalla se actualiza apenas se vuelve a la ventana.

### El acuerdo mientras espera respuestas (1 ene)

- Orden dentro del acuerdo: el texto, la respuesta propia y «Respuestas que faltan».
- «Acuerdos anteriores»: recuadro aparte, debajo del nuevo acuerdo, cerrado. Solo los logrados, uno por altura, con fecha y texto. Los cambios de redacción intermedios no se ven en la app (quedan en la planilla). Aparece solo si hay alguno; reemplaza a «Ver el acuerdo anterior» y al historial de versiones del acuerdo.
- Sin responder: «Falta tu respuesta», las tres respuestas del mismo tamaño (en el celular, una debajo de otra) y «También puedes:» «Aportar» y «Modificar el acuerdo» (solo quien escribe).
- Después de responder: «También puedes:» «Aportar», «Cambiar mi respuesta» (las tres respuestas) y «Modificar el acuerdo» (solo quien escribe).
- «Respuestas que faltan»: una sola «i» con todo, y un nombre por renglón, todas las personas, por posición, en un recuadro de hasta un tercio de la pantalla con flechita (104). Las de la propia tríada que pasaron los 3 días van arriba, fuera del recuadro, bajo «De tu tríada, pasaron los 3 días:». A los 3 días, las otras dos personas de su tríada ven el enlace «Proponer liberar la posición», que pregunta antes. La segunda persona toca «Estoy de acuerdo» y también confirma, porque ahí sale el correo. Quién falta se dice solo ahí. Lo mismo en la ficha de quien falta.
- La «i» del acuerdo: primero quién lo escribió, después «Opciones:».
- Un acuerdo logrado no se modifica directamente: la semilla propone desde su tríada, en la altura siguiente (confirmado).

### Cada acuerdo con su altura (1 ene)

- Los títulos dicen siempre la altura: «Acuerdo logrado de la altura N», «Acuerdo de la altura N», «Tu aporte para el acuerdo de la altura N», «Propuestas para el acuerdo de la altura N». La «i» del logrado: quién lo escribió y cuándo se logró.
- Cada aporte es para el primer acuerdo sin lograr en el que participa quien lo escribe. Debajo del acuerdo logrado (y en «Acuerdos anteriores»): «Aportes para este acuerdo», cerrado.
- Logrado el acuerdo, sus aportes ya no se modifican; borrar se puede siempre (desde la ficha) y queda «Borrado el».
- El botón «Escribir el acuerdo de la altura N» aparece al final de las propuestas recién cuando llegan las tres, solo para quien escribe.
- Correos y novedades del acuerdo nombran la altura: «escribió el acuerdo de la altura N».
- Aporte es de una persona, propuesta de una tríada, acuerdo del árbol: la «i» de «Acuerdos» lo explica (propuesta, desde la altura 2).

### Personas y correos

- Al entrar: nombre, apodo opcional (hasta 12 caracteres), de uno a tres temas en «Lo que importa» y ciudad. En Mi perfil van los «Posibles puntos de encuentro», sin límite, con «Sumar otro lugar» (pestaña «Puntos de encuentro» de la planilla, un renglón por lugar; el primero sigue además en la fila de la persona, para la principal). Fuera del perfil se ve solo la ciudad.
- Un árbol está en «Tus árboles» recién al aceptar. La convocatoria se responde dentro del árbol: «Aceptar» o «Ahora no».
- «Contactar» envía un correo con el nombre y el correo de quien escribe: 5 por día, 1 por día a la misma persona, hasta 1000 caracteres. El texto no se guarda.
- Correos: enseguida, los que esperan algo de la persona. El resumen diario está sin marcar para todas. Llegan siempre: entrar, convocatorias y avisos sobre la propia posición. Reenviar espera 1 minuto.
- Mi perfil: datos, «Correos que quieres recibir», «Guardar» (guarda todo) y, debajo, Apariencia «Clara | Oscura».
- Como las personas se conocen y hablan, los correos importan menos que la conversación.

## 6. Técnico

### Piezas

- **Pantallas:** `app/Index.html`. `web/construir.py` arma `docs/index.html` (principal) y `docs/prueba/index.html` (prueba), que GitHub Pages publica desde la rama `main`, carpeta `/docs`.
- **Reglas, datos y correos:** `app/Code.gs`, en Google Apps Script. La web lo llama por `doPost`, con una lista cerrada de funciones (`API_PUBLICA`): **una función nueva para la app hay que sumarla ahí**.
- **Datos:** la [planilla](https://docs.google.com/spreadsheets/d/1RqiKrjwNhJcK7soUsX_vkRyC_eAtIi6konjOEXLU2ng/edit), pestañas Personas, Puntos de encuentro, Árboles, Quieren sumarse, Escritos (una fila por versión), Novedades, Ciudades, Ajustes y Cómo se juega. Las columnas se buscan por el nombre de su cabecera; `COL_ALT` guarda los nombres equivalentes.
- **Preferencias** en las propiedades del script: `pref_<correo>` y `resumen_<correo>`.
- **Tarea diaria** a las 9 de Montevideo: vencimientos, recordatorios, respuestas y resumen. **Usa el código guardado en el editor, no la versión implementada**, y es la misma para la prueba y la principal: lo que se guarda en el editor vale enseguida para todas las personas. Sus correos llevan a la principal (`WEB_ESCRITURA`).
- **Dominio** en DonDominio: `whatmatters.pro` (ANAME) y `www` (CNAME) apuntan a `virginiabarsco.github.io`. Antes apuntaban a `hostingsrv114.dondominio.com`.
- **Carpetas:** `app/` (código), `web/` (arma las páginas), `docs/` (lo publicado), `test/` (simulador de Google y pruebas), `mapa/` y `logo/` (programas que dibujan el fondo y el logo).

- **Copia automática de la planilla:** una vez por semana, desde la tarea diaria, en la carpeta «WhatMatters · copias automáticas» del Drive de Virginia. Quedan las últimas cuatro automáticas; las hechas a mano no se tocan.

### Enlaces

- [Editor de Apps Script](https://script.google.com/home/projects/1gRmAUtMbzsFaRUk73aswJ77SluneqjiEB3uUbEZsThEIw43tYNNjzXY4/edit)
- Implementación principal: https://script.google.com/macros/s/AKfycbz5JrZew87Yr1pVm9h6yWotEfMl3RbiGMLQRP4g3C7sBgfDi-0wMxtvPyOIA1--4N1dBQ/exec
- Implementación de prueba: https://script.google.com/macros/s/AKfycbwkovsL_-gWgo74ZszytqWGzyP2nZioPtvNda-91HYio5Bz_A5So32rmm0iJWTyJEvO4A/exec
- [Lienzo de diseño](https://claude.ai/artifact/DdxZTSB8qeDSgvs4dMrK9V) (logo, fondo, bocetos)

### Probar sin publicar

```
cd test
python3 mkharness.py      # arma test/harness.html con app/ + el simulador de Google
for f in regresion*.js; do echo "== $f"; NODE_PATH=$(npm root -g) node $f; done
```

Requiere Node con Playwright y Chromium. Todas las pruebas tienen que terminar sin errores (`ERRS []`).

### Publicar

1. **Subir el código a `main`** y anotar el commit.
2. **Pantallas.** `python3 web/construir.py` arma las dos páginas. Para la prueba, subir solo `docs/prueba/index.html` y volver atrás la principal con `git checkout docs/index.html`. `docs/index.html` se sube solo cuando Virginia pide la principal.
3. **Apps Script**, con Claude en Chrome y la sesión de Virginia. Hace falta «Permitir salida a la red» en Configuración > Capacidades. En el editor, `monaco.editor.getModels()`: `file_1.js` es Código.gs y `file_2.html` es Index.html. Leer cada archivo con `fetch` de `raw.githubusercontent.com/virginiabarsco/whatmatters-app/<commit>/app/…`, comparar la suma (`h=(h*31+c.codePointAt(0))>>>0` sobre `for…of`) con la copia local y recién entonces `setValue`. Guardar con ctrl+s, recargar y volver a comparar.
4. **Implementar → Administrar implementaciones.** Mirar la descripción para saber cuál es «principal» y cuál «prueba» (el orden cambia). Lápiz → «Nueva versión» → descripción → Implementar. Para la principal, elegir la misma versión ya probada. Si la versión nueva no aparece en la lista, recargar el editor.
5. **Verificar** en https://whatmatters.pro/prueba/?v=N y actualizar la tabla del punto 1.

Cuidados: si la pestaña del editor deja de responder, cerrarla y abrir otra. El desplegable de funciones del editor no responde bien a la automatización. Si Chrome se desconecta, avisar a Virginia: tiene que abrirlo ella.
