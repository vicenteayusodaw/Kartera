# Plan de pruebas
La fase 5 se volvió a comprobar en navegador local y contra la API activa de Render el 17/12/2026. Las pruebas de Render usaron cuentas y registros ficticios temporales, eliminados al terminar. Las secciones históricas conservan los resultados anotados en sus fechas.

| ID | Prueba | Precondiciones | Pasos | Esperado | Obtenido | Estado |
|---|---|---|---|---|---|---|
| P01 | Alta válida | Sesión y categoría existente | Crear gasto de 35,50 | Aparece y persiste | No ejecutada | Pendiente |
| P02 | Alta inválida | Formulario abierto | Probar vacío, espacios, importe cero/negativo, fecha inválida, tipo/categoría inválidos | Errores por campo; no POST | No ejecutada | Pendiente |
| P03 | Edición | Movimiento existente | Cambiar concepto e importe | PUT y datos actualizados | No ejecutada | Pendiente |
| P04 | Persistencia | Alta realizada | Recargar y reiniciar servidor | Registro sigue presente | No ejecutada | Pendiente |
| P05 | Borrado confirmado | Registro existente | Aceptar borrado | DELETE y refresco | No ejecutada | Pendiente |
| P06 | Borrado cancelado | Registro existente | Cancelar confirmación | Sin DELETE | No ejecutada | Pendiente |
| P07 | Búsqueda positiva | Datos con gasolina | Buscar gasolina | Coincidencias | No ejecutada | Pendiente |
| P08 | Búsqueda vacía | Datos de prueba | Buscar texto inexistente | Mensaje sin resultados | No ejecutada | Pendiente |
| P09 | Orden | Fechas distintas | Cambiar asc/desc | Orden correcto | No ejecutada | Pendiente |
| P10 | Paginación | Más de 5 registros | Avanzar y volver | 5 por página salvo última | No ejecutada | Pendiente |
| P11 | Borrado en página | Página 2 con varios registros | Borrar uno | Conserva página 2 | No ejecutada | Pendiente |
| P12 | Última página vacía | Página 2 con un registro | Borrar último | Retrocede a página 1 | No ejecutada | Pendiente |
| P13 | Fechas | Movimientos en límites | Buscar rango inclusivo y rango invertido | Incluye límites; rechaza invertido | No ejecutada | Pendiente |
| P14 | Categorías | Varias categorías | Seleccionar una | Solo sus movimientos y totales | No ejecutada | Pendiente |
| P15 | Relación | Categoría existente | Crear movimiento y abrir selector en otra página | Relación y selector correctos | No ejecutada | Pendiente |
| P16 | Categoría en uso | Movimiento asociado | Intentar borrar categoría | Bloqueo sin DELETE | No ejecutada | Pendiente |
| P17 | CRUD categorías | Sesión iniciada | Crear, editar, borrar libre; intentar duplicado | CRUD correcto y duplicado rechazado | No ejecutada | Pendiente |
| P18 | Red | API disponible | Detener API y consultar | Mensaje de error, sin éxito falso | No ejecutada | Pendiente |
| P19 | HTTP | API activa | Consultar recurso inexistente | Gestiona 404 | No ejecutada | Pendiente |
| P20 | Login | Cuenta ficticia creada | Probar clave errónea y válida | Error y acceso con token válido | No ejecutada | Pendiente |
| P21 | Permisos | API JWT activa | GET/POST/PUT/DELETE sin token y con token válido | Sin token denegado; con token autorizado según reglas | No ejecutada | Pendiente |
| P22 | Expiración | Token expirado | Consultar recurso | Denegación y retorno a login | No ejecutada | Pendiente |
| P23 | Logout | Sesión iniciada | Cerrar y volver atrás | Token eliminado; interfaz vuelve a inicio público | No ejecutada | Pendiente |
| P24 | Responsive | Interfaz disponible | Probar 375/768/1440 px | Menú y contenido utilizables | No ejecutada | Pendiente |
| P25 | Dashboard | Datos ficticios conocidos | Añadir, editar y borrar; probar sin datos | Totales históricos y barras correctos, sin división por cero | Pruebas locales documentadas en P117–P124 | Superada localmente |

## Comprobaciones de fase 2

| ID | Prueba | Resultado observado | Estado |
|---|---|---|---|
| P26 | Responsive móvil | 320, 375, 390, 414 y 768 px mantienen navegación inferior y no producen desbordamiento | Superada |
| P27 | Responsive escritorio | 1024 y 1440 px muestran menú lateral y no producen desbordamiento | Superada |
| P28 | Workspace | Inicio, Movimientos, Listados, Más y Categorías cargan por jQuery `.load()` | Superada |
| P29 | Modal móvil | En 320 px ocupa 320 x 900 px y usa `modal-fullscreen-sm-down` | Superada |
| P30 | Acceso desde Más (fase 2) | Categorías es accesible; el cierre de sesión queda temporalmente deshabilitado hasta implementar la autenticación visual | Superada en fase 2 |
| P31 | Sintaxis JavaScript | `app.js` y `karteraApp.mjs` pasan `node --check` | Superada |
| P32 | Servidor local | `index.html` y `paginas/inicio.html` responden 200 en el servidor local | Superada |

## Comprobaciones de fase 3

| ID | Prueba | Resultado observado | Estado |
|---|---|---|---|
| P33 | Permiso público | GET `/movimientos` sin token responde 401 con `Missing authorization header` | Superada |
| P34 | Login | Cuenta ficticia válida responde 200 y devuelve accessToken | Superada |
| P35 | CRUD movimientos | POST 201, PUT 200 y DELETE 200; el registro temporal queda eliminado | Superada |
| P36 | CRUD categorías | POST 201, PUT 200 y DELETE 200; el registro temporal queda eliminado | Superada |
| P37 | Consultas | Orden/paginación, categoría, rango de fechas y búsqueda responden 200; `X-Total-Count` es 5 | Superada |
| P38 | CORS | GET con Origin `http://127.0.0.1:5500` devuelve el origen permitido y credenciales | Superada |
| P39 | Token inválido | GET con `Bearer token-invalido` responde 401 con `jwt malformed` | Superada |
| P40 | Librería HTTP | `http.mjs` obtiene 5 movimientos con token válido mediante Fetch | Superada |
| P41 | Sintaxis JS | Los módulos nuevos pasan `node --check` | Superada |
| P42 | Auditoría npm | `npm audit` informa 2 vulnerabilidades de jsonwebtoken mediante json-server-auth 2.1.0; no hay corrección compatible | Observada |

## Comprobaciones de fase 4

| ID | Prueba | Resultado observado | Estado |
|---|---|---|---|
| P01 | Alta válida | POST 201; el movimiento aparece en móvil y tabla | Superada |
| P02 | Alta inválida | Concepto vacío, importe cero, tipo/fecha/categoría vacíos muestran errores; no hay POST | Superada |
| P03 | Edición | PUT 200; el concepto actualizado aparece en la lista | Superada |
| P04 | Persistencia | Tras recargar, el movimiento creado sigue visible | Superada |
| P05 | Borrado confirmado | DELETE 200; la lista vuelve a 5 movimientos | Superada |
| P06 | Borrado cancelado | Cancelar el diálogo conserva el movimiento | Superada |
| P18 | Red | API detenida muestra `No se pudo conectar con la API.` | Superada |
| P19 | HTTP | Recurso inexistente responde 404; la respuesta se gestiona como error | Superada |
| P21 | Permisos | Token inválido responde 401 y muestra `jwt malformed` | Superada |
| P24 | Responsive | 390 px mantiene lista móvil y navegación inferior; 1440 px mantiene tabla y sidebar sin desbordamiento | Superada |

## Comprobaciones de fase 5

| ID | Prueba | Resultado observado | Estado |
|---|---|---|---|
| P43 | Alta categoría | POST 201; la categoría aparece en móvil y tabla | Superada |
| P44 | Validación categoría | Nombre vacío y duplicado muestran errores; no hay POST | Superada |
| P45 | Edición categoría | PUT 200; el nombre actualizado aparece en la lista | Superada |
| P46 | Persistencia categoría | Tras recargar, la categoría creada sigue visible | Superada |
| P47 | Borrado categoría libre | Cancelar conserva; aceptar ejecuta DELETE y recarga | Superada |
| P48 | Categoría en uso | Alimentación queda intacta y muestra mensaje explicativo; no hay DELETE | Superada |
| P49 | Selector sincronizado | La categoría creada aparece en el selector de movimientos | Superada |
| P50 | Errores categoría | 401, 404 y API detenida muestran errores sin éxito falso | Superada |
| P51 | Responsive categorías | 390 px muestra tarjetas; 1440 px muestra tabla sin desbordamiento | Superada |

### Revalidación de fase 5 (17/12/2026)

| ID | Prueba | Resultado observado | Estado |
|---|---|---|---|
| P72 | Backend local | `npm test`: 2 pruebas, 2 pasadas, 0 fallidas; incluye propiedad, lectura/escritura ajena y propietario asignado por servidor | Superada |
| P73 | Alta, edición y duplicado | Alta POST 201; PUT actualiza nombre/descripción; `FASE 5 TEMPORAL` se rechaza frente a `Fase 5 temporal`; solo se envió un POST | Superada en navegador local |
| P74 | Selector sincronizado | La categoría editada aparece como opción habilitada; al borrar la categoría libre desaparece del selector | Superada en navegador local |
| P75 | Categoría en uso | Se creó un movimiento ficticio asociado; la interfaz mostró el bloqueo, mantuvo la categoría y no abrió confirmación de borrado | Superada en navegador local |
| P76 | Confirmación y limpieza | Cancelar conserva la categoría; aceptar la elimina. Se borraron el movimiento temporal y la categoría de prueba | Superada en navegador local |
| P77 | Errores HTTP y conexión | JWT inválido mostró `jwt malformed`; API detenida mostró `No se pudo conectar con la API.` | Superada en navegador local |
| P78 | Responsive categorías | A 320/390 px se muestran tarjetas y navegación inferior; a 1440 px tabla y sidebar; ancho de documento igual al viewport | Superada |
| P79 | Sitios desplegados y CORS | Pages respondió 200; desde su origen, Fetch a Render recibió el 401 esperado sin token; preflight 204 con origen Pages | Superada en vivo |
| P80 | CRUD autenticado en Render | Desde el origen Pages: registro ficticio 201, categoría POST 201, PUT 200, DELETE 200 y borrado de cuenta temporal 200 | Superada; limpieza confirmada |
| P81 | Aislamiento en Render | Usuario B no listó la categoría A; GET/PUT/DELETE ajenos respondieron 404; cada usuario listó solo su categoría | Superada; dos cuentas y categorías eliminadas |
| P82 | Restauración de datos locales | Tras las pruebas: `db.json` mantiene 1 usuario, 4 categorías y 5 movimientos; no quedan registros temporales | Superada |
| P83 | Límite de integridad en Render | DELETE directo de categoría con movimiento asociado respondió 200; el bloqueo era exclusivo de la interfaz en esa versión. Al eliminar la cuenta temporal, GET de movimientos quedó vacío | Resultado histórico; corregido localmente en P134 |

## Preparación de despliegue (16/12/2026)

| ID | Prueba | Resultado observado | Estado |
|---|---|---|---|
| P52 | Aislamiento por cuenta | Usuario 2 no lista, lee, edita ni borra la categoría del usuario 1 | Superada en API local |
| P53 | Propietario en altas | `userId` falsificado se reemplaza por el usuario del token | Superada en API local |
| P54 | Relación entre cuentas | Se rechaza un movimiento asociado a la categoría de otro usuario | Superada en API local |
| P55 | Exposición de datos | `GET /db` devuelve 404; `userId` no se acepta como filtro del cliente | Superada en API local |
| P56 | CORS | Preflight permitido devuelve 204 y origen exacto; origen distinto recibe 403 | Superada en API local |
| P57 | Puerto configurable | Servidor en `PORT=3117` respondió al preflight CORS | Superada en API local |
| P58 | Bloqueo de producción anterior | `npm start` con `NODE_ENV=production` terminaba con código 1 por la clave JWT fija | Histórico; sustituido por P67/P68 |
| P59 | Auditoría anterior | `jsonwebtoken` 8.5.1: tres avisos (uno alto y dos moderados); `fixAvailable: false` | Histórico; mitigado por override, ver P70 |
| P60 | Expansión de recursos | `_expand` en colección y recurso individual responde 400 | Superada en API local |

## Preparación segura de Render (16/12/2026)

| ID | Prueba | Resultado observado | Estado |
|---|---|---|---|
| P61 | Instalación limpia y parche | `npm ci --include=dev` ejecuta `postinstall`; `patch-package` aplica el parche de `json-server-auth@2.1.0` | Superada |
| P62 | Versiones | `json-server@0.17.4`, `json-server-auth@2.1.0`, `jsonwebtoken@9.0.3` (override) y `patch-package@8.0.1` verificados con `npm ls` | Superada |
| P63 | Registro y login | Dos cuentas ficticias se registran; `/login` devuelve token verificable con la clave configurada | Superada con `npm test` |
| P64 | JWT inválido | Un token firmado con la clave anterior, uno manipulado y uno caducado reciben 401 | Superada con `npm test` |
| P65 | Aislamiento y CRUD | Pruebas entre dos usuarios cubren lectura, altas, ediciones y borrados de categorías/movimientos, propietario falsificado y categoría ajena | Superada con `npm test` |
| P66 | CORS | Preflight con origen Pages simulado devuelve 204 y el origen exacto; otro origen recibe 403 | Superada en API local |
| P67 | Producción sin clave o con formato inválido | `npm start` termina con código 1 y mensaje explícito en ambos casos | Superada |
| P68 | Producción con clave válida | `npm start` arranca en puerto configurable; preflight devuelve 204 y origen exacto | Superada en API local; no es prueba de TLS público |
| P69 | Comando local | `npm run api` inicia sin clave persistente; `PORT=32178` respondió 401 a una solicitud protegida sin token | Superada |
| P70 | Auditoría | `npm audit` informa 0 vulnerabilidades (info, low, moderate, high y critical) | Superada |
| P71 | HTTPS del servicio | Al 16/12 Render aún no estaba creado; se revalidó el 17/12, véanse P79 y P80 | Histórico |

La revalidación visual se ejecutó en navegador con viewport CSS de 320, 390 y 1440 px. No se afirma compatibilidad con otros navegadores ni pruebas de accesibilidad completas.

## Comprobaciones de fase 8 adelantada (17/12/2026)

La primera ronda verificó la interfaz en local y las rutas de API/CORS contra Render y desde el origen de Pages. En ese momento la interfaz aún no estaba publicada; las pruebas posteriores de esta matriz registran la validación del frontend ya desplegado.

| ID | Prueba | Resultado observado | Estado |
|---|---|---|---|
| P84 | Validación de formularios | Login vacío muestra errores por campo; registro rechaza contraseñas distintas | Superada en navegador local |
| P85 | Registro y login | Registro ficticio crea la sesión automáticamente; login válido abre la aplicación; login inválido y email duplicado muestran mensajes en español | Superada en navegador local |
| P86 | Persistencia e identidad | `karteraToken` y email/ID se guardan en `sessionStorage`; no se guarda la contraseña. Tras recargar, el perfil se valida en API y el email se muestra en el shell y en Más | Superada en navegador local |
| P87 | Logout y rutas privadas | Logout elimina token e identidad, vacía el workspace privado y devuelve a login; la carga directa de una ruta privada se bloquea. Logout disponible desde Más móvil y lateral de escritorio | Superada en navegador local |
| P88 | Token inválido/caducado | Token manipulado y JWT firmado con expiración pasada reciben 401; la sesión se elimina y se muestra login | Superada en API local con clave de prueba temporal |
| P89 | Aislamiento local | Cuenta A creó una categoría y un movimiento; B no vio ninguno; A volvió a ver sus propios datos. Registros y cuentas temporales eliminados (DELETE 200) | Superada en navegador local |
| P90 | Auth y aislamiento en Render | Registro A/B 201, login 200, perfil 200, categoría y movimiento A 201; A vio sus registros y B obtuvo colecciones vacías. Ambas cuentas temporales eliminadas (200) | Superada |
| P91 | CORS desde Pages | Desde el origen Pages: dos registros 201, login 200, perfil 200, categoría 201; usuario B vio cero categorías. Cuentas temporales eliminadas (200) | Superada |
| P92 | Responsive de autenticación | Viewports CSS 320, 390, 768 y 1440 px sin desbordamiento; tarjeta de 288, 358, 480 y 480 px | Superada en navegador |
| P93 | Regresión y formato | `npm test`: 2/2; `node --check` de los módulos modificados y `git diff --check` sin errores | Superada |
| P94 | Publicación fase 5 | Workflow Pages #3 del commit `da1e622` terminó correctamente; CRUD probado desde Pages con usuario temporal y limpieza confirmada | Superada en vivo |
| P95 | Error de conexión en autenticación | Fetch de login interrumpido muestra `No se pudo conectar con la API.` sin guardar sesión | Superada en navegador local |

Las respuestas 400 de credenciales/registro duplicado y 401 de tokens inválidos/caducados son rechazos esperados de la API; la interfaz muestra mensajes comprensibles. Las pruebas publicadas posteriores completan la matriz de fase 8:

## Pruebas de fase 8 publicada (17/12/2026)

| ID | Prueba | Resultado observado | Estado |
|---|---|---|---|
| P96 | Flujo de autenticación en Pages | Registro ficticio con inicio automático, logout, login, recarga con sesión persistente, ruta privada sin sesión y credenciales incorrectas con mensaje comprensible | Superada desde Pages |
| P97 | CRUD publicado | Alta/edición de categoría, rechazo de nombre duplicado, categoría disponible en el selector, alta/edición/borrado de movimiento, bloqueo de categoría en uso y borrado al quedar libre | Superada desde Pages |
| P98 | Aislamiento publicado | A creó una categoría y un movimiento y pudo verlos; B no vio ninguno. Solo datos ficticios temporales | Superada desde Pages |
| P99 | Responsive publicado | Anchuras CSS 320, 390, 768 y 1440 px sin desbordamiento horizontal; barra inferior en móvil y lateral en escritorio | Superada |
| P100 | Limpieza de pruebas | Categoría y movimiento eliminados desde la interfaz; cuentas temporales A/B eliminadas con HTTP 200 y se cerraron ambas sesiones locales | Superada |
| P101 | Despliegue | Actions #4 para `43e1c32` terminó correctamente; Pages respondió HTTP 200 y Render `/categorias` sin token respondió HTTP 401 esperado | Superada |

## Comprobaciones de fase 6 (17/12/2026)

Las pruebas de interfaz se hicieron en localhost contra un servidor API temporal con una base efímera. Se usaron dos cuentas y categorías/movimientos ficticios; no se modificó `back/db.json`. El servidor temporal se detuvo y su base se eliminó al terminar.

| ID | Prueba | Resultado observado | Estado |
|---|---|---|---|
| P102 | Integración de consulta | `npm test` comprueba búsqueda literal con caracteres especiales, tipo, categoría, rango de fechas, orden descendente, páginas de dos filas, `X-Total-Count` y `userId` falso; 2/2 pruebas pasaron | Superada |
| P103 | Carga y paginación de UI | Categorías del usuario aparecen en el selector; ocho movimientos ficticios se presentan en páginas de 5 y 3; anterior/siguiente y etiqueta de página correctos | Superada en navegador local |
| P104 | Orden y filtros combinados | Orden descendente coloca la fecha más reciente primero. Concepto con paréntesis + tipo + categoría + fechas inclusivas devolvió las tres coincidencias esperadas | Superada en navegador local |
| P105 | Totales | Ocho resultados muestran ingresos 300,30 €, gastos 240,24 € y balance neto 60,06 €. Filtro por categoría de gastos muestra balance -240,24 € | Superada en navegador local |
| P106 | Validación, vacío y reset | Rango invertido se rechaza; búsqueda sin coincidencias muestra mensaje; Restablecer vuelve a ocho resultados, orden ascendente y página 1 | Superada en navegador local |
| P107 | Errores HTTP y conexión | Error de conexión muestra `No se pudo conectar con la API.`; HTTP 503 muestra el mensaje de API y no conserva cifras de éxito | Superada con respuestas simuladas en navegador |
| P108 | Aislamiento y cambio de cuenta | A ve categorías y movimientos propios; B recibe opciones de categoría solo propias y cero movimientos. Al cambiar de sesión se limpian los filtros previos | Superada en navegador local |
| P109 | Responsive Listados | Viewports CSS 320, 390, 768, 1024 y 1440 px sin overflow horizontal; tarjetas y navegación inferior en móvil/tablet, tabla y sidebar en escritorio | Superada |
| P110 | Regresión y configuración | `back/db.json` conserva 1 usuario, 4 categorías y 5 movimientos; no se cambió servidor, JWT, modelo, dependencias ni `pages.yml` | Superada |

## Verificación publicada de fase 6 (19/12/2026)

Se probó la versión `29e4ff3` desde GitHub Pages contra Render usando únicamente dos cuentas ficticias temporales. Los datos se eliminaron al finalizar; no se alteró el `db.json` local.

| ID | Prueba | Resultado observado | Estado |
|---|---|---|---|
| P111 | Despliegues | GitHub Actions #6 para `29e4ff3` concluyó `success`; Pages respondió HTTP 200; Render `/` respondió 200 y `/categorias`/`/movimientos` sin token respondieron 401 | Superada |
| P112 | Listado completo y totales | A creó 8 movimientos: 2 ingresos por 300,30 € y 6 gastos por 210,21 €. Con búsqueda y fechas inclusivas, el resumen mostró 8, 300,30 €, 210,21 € y balance 90,09 €; página 1 mostró 5 filas y página 2, 3. Los mismos totales permanecieron en ambas páginas | Superada desde Pages |
| P113 | Búsqueda, filtros combinados, rango y orden | Concepto `F6 Pub gasto`, tipo gasto, categoría de gastos y fechas 01–06/12 devolvieron 6 movimientos, en orden ascendente; el primero fue el día 01 y el último el 06, confirmando extremos inclusivos. Páginas de 5 y 1 fila; total de gastos 210,21 € y neto -210,21 € en ambas | Superada desde Pages |
| P114 | Aislamiento publicado | A consultó 2 categorías y 8 movimientos propios. B solo recibió su categoría y cero movimientos; B solicitó además `userId=2` y siguió recibiendo cero movimientos | Superada desde Pages/Render |
| P115 | Limpieza de pruebas publicadas | Se eliminaron los 8 movimientos y 2 categorías de A, la categoría de B y ambas cuentas. Todas las respuestas DELETE fueron HTTP 200; se cerró la sesión y se borraron las claves de sesión locales de prueba | Superada |
| P116 | Caché y módulos versionados | Sin desactivar la caché del navegador, una pestaña nueva cargó el entry, Listados, el servicio de movimientos y `http.mjs` con `v=29e4ff3`; el registro ficticio abrió Listados, cargó categorías/movimientos (HTTP 200) y mostró estado vacío. Se eliminó la cuenta sin registros (HTTP 200) y se cerró sesión | Superada desde Pages |

## Comprobaciones de fase 7 (19/12/2026)

Pruebas realizadas en el navegador local contra una API local con una base efímera. Se usaron dos cuentas y categorías/movimientos ficticios; no se alteró `back/db.json`. La fecha se simuló en navegador para comprobar el cambio de mes.

| ID | Prueba | Resultado observado | Estado |
|---|---|---|---|
| P117 | Cuenta nueva y estados vacíos | La cuenta B mostró saldo, ingresos y gastos históricos de 0,00 €, seis meses con importes cero y mensajes de ausencia de movimientos/gastos; no se generaron valores `NaN` | Superada localmente |
| P118 | Totales de todo el histórico | Con datos de 2024, junio, julio, noviembre y diciembre de 2026, ingresos = 1.507,28 €, gastos = 32,02 € y saldo = 1.475,26 €. El ingreso de 2024 y el gasto de junio cuentan aunque sean anteriores a la gráfica de seis meses | Superada localmente |
| P119 | Periodos de las gráficas y último movimiento | En diciembre, la gráfica incluyó julio–diciembre y excluyó junio y 2024; mostró los importes mensuales esperados. La distribución solo sumó el gasto de diciembre. La lista se ordenó por fecha y limitó a cinco; incluyó junio y excluyó el movimiento antiguo de 2024 | Superada localmente |
| P120 | Cambio de mes | Con el reloj del navegador en 01/01/2027, los totales históricos siguieron en 1.507,28 €, 32,02 € y 1.475,26 €. La gráfica cambió a agosto–enero y la distribución de enero quedó vacía | Superada localmente |
| P121 | Alta, edición y borrado | Alta de 50,25 € actualizó Inicio inmediatamente (saldo 1.425,01 €, gastos 82,27 €); edición a 51,26 € mostró saldo 1.424,00 € y gastos 83,28 €; borrado restauró saldo 1.475,26 € y gastos 32,02 € sin recargar manualmente el navegador | Superada localmente |
| P122 | Céntimos y saldo negativo | La suma de importes con céntimos produjo 1.507,28 € y 32,02 €. Un gasto adicional de 2.000,00 € mostró saldo negativo de -524,74 €; una prueba de 0,10 € se presentó exactamente como 0,10 € | Superada localmente |
| P123 | Categorías y cambio de cuenta | Renombrar la categoría actualizó su nombre en la gráfica y en los movimientos. Logout eliminó `karteraToken`; la cuenta B no vio datos de A y conservó ceros. Volver a A recuperó sus propios datos | Superada localmente |
| P124 | Errores HTTP, conexión y responsive | HTTP 503 mostró el mensaje de API y guiones en vez de cifras antiguas; fallo de red mostró «No se pudo conectar con la API». En anchos CSS 320, 390, 768, 1024 y 1440 px no hubo overflow; navegación inferior en móvil/tablet y menú lateral/tabla en escritorio | Superada localmente |
| P125 | Regresión, caché y limpieza | `npm test` en `back/`: 2/2; `node --check` de los módulos cambiados y `git diff --check` correctos. Tras recargar, el entry, CSS, cargador, fragmentos y módulos usan la versión `fase7-dashboard-1`. La API usó una base temporal, eliminada al terminar; `db.json` original permaneció intacto | Superada localmente |
| P126 | Respuesta retrasada al cambiar de cuenta | Se retuvo la respuesta de movimientos de A; al iniciar sesión en B, el dashboard mostró 222,22 € y el movimiento de B. Tras liberar la respuesta antigua, se mantuvieron el saldo, la actividad reciente y la identidad de B; no apareció ningún dato de A. Se cerró sesión y se eliminó la base efímera de ambas cuentas | Superada localmente |

## Comprobaciones de publicación de fase 7 (19/12/2026)

La versión publicada corresponde al commit `3b6a249`. Se probaron Pages y Render con dos cuentas y datos ficticios temporales; se eliminaron al finalizar.

| ID | Prueba | Resultado observado | Estado |
|---|---|---|---|
| P127 | Publicación y caché | GitHub Actions #10 terminó `success`. Una carga nueva de Pages recibió HTTP 200 para CSS, entrada, cargador, `inicio.mjs`, `movimientos.mjs` y el fragmento de login; todos usaron `v=fase7-dashboard-1`. El registro abrió el dashboard publicado | Superada desde Pages |
| P128 | Render y CORS | `/660/categorias` sin token devolvió HTTP 401; el preflight `OPTIONS` con el origen de Pages devolvió HTTP 204 y el origen permitido exacto. Las llamadas autenticadas de registro, categorías y movimientos desde Pages respondieron correctamente | Superada desde Pages/Render |
| P129 | Totales, periodos y CRUD del dashboard | Cuenta A empezó en 0,00 €. Un ingreso de 1.000,20 € de junio de 2024 y un gasto de 25,15 € del 19/12/2026 mostraron ingresos 1.000,20 €, gastos 25,15 € y saldo 975,05 €. La gráfica julio–diciembre mostró el gasto de diciembre; categorías mostró 25,15 € (100 %) y los recientes quedaron ordenados por fecha. Editar el ingreso a 1.100,30 € cambió el saldo a 1.075,15 €; editar el gasto a 30,20 € lo cambió a 1.070,10 €. Borrar el ingreso mostró -30,20 € y borrar el gasto devolvió todos los totales a cero | Superada desde Pages |
| P130 | Aislamiento y categorías | A vio su ingreso ficticio de 700,70 €. B solo vio su propio gasto de 12,34 €, saldo -12,34 €, categoría y movimiento; no recibió datos de A. Al volver a A reaparecieron solo sus datos. Renombrar la categoría de A actualizó su nombre en el movimiento reciente | Superada desde Pages/Render |
| P131 | Limpieza de datos publicados | Se eliminaron los movimientos, categorías y cuentas temporales de A y B; las respuestas DELETE fueron HTTP 200. Se cerró sesión, `karteraToken` quedó vacío y los dos logins posteriores devolvieron HTTP 400, confirmando que las cuentas temporales ya no existen | Superada |

## Fase 9 — auditoría, correcciones y publicación (19/12/2026)

P132–P141 registran la auditoría y las pruebas locales con base efímera. P142–P149 registran la publicación y las pruebas adicionales desde GitHub Pages contra Render, utilizando únicamente las cuentas `fase9-a-1797703917781@example.test` y `fase9-b-1797704111076@example.test` y registros ficticios temporales. Las dos cuentas, sus categorías y sus movimientos se eliminaron al finalizar. `back/db.json` del repositorio no se modificó.

P83 es un resultado histórico del 17/12/2026: en ese momento la API permitía borrar directamente una categoría en uso. En fase 9 se añadió una validación de servidor para evitar la cascada; el resultado actual está en P134.

| ID | Prueba | Resultado observado | Estado |
|---|---|---|---|
| P132 | Revisión del enunciado | Se guardó el enunciado original en `doc/enunciado-profesor.md` y se contrastaron uno por uno sus requisitos. Se identificaron como faltantes el orden/paginación de Movimientos, conservar la página al borrar, una segunda vista independiente y el selector insertable reutilizable | Completada |
| P133 | CRUD principal: orden y paginación | Se crearon 12 movimientos ficticios desde la interfaz, 5 por página. Ascendente mostró el movimiento 01 primero; descendente mostró el 12. Se borró uno de dos elementos en la página 3 y se conservó esa página; al borrar su último elemento, la vista pasó a la última página disponible (2 de 2) | Superada en navegador local |
| P134 | Categorías y validación de dominio | Alta y edición reflejadas en la lista y en el selector de movimientos. Alta duplicada y edición duplicada mostraron error por campo. La interfaz bloqueó el borrado de una categoría usada sin confirmación. `npm test` comprobó que la API responde 409 para duplicados en alta/edición y para DELETE de categoría en uso; el movimiento asociado siguió existiendo | Superada localmente |
| P135 | Dos listados y totales | La vista por fecha combinó concepto, tipo, categoría y fechas; mostró 2 coincidencias, ingresos/neto 20,50 € y gastos 0,00 €. La vista por categoría mostró 5 ingresos por 51,25 € y 5 gastos por 21,25 €. Sin filtro, el resumen incluyó los 10 resultados (ingresos 51,25 €, gastos 21,25 €, neto 30,00 €), no solo las 5 filas visibles | Superada en navegador local |
| P136 | Aislamiento A/B | A vio sus categorías y movimientos; B se registró e inició sesión con resumen 0,00 €, cero categorías y cero movimientos. Las pruebas API de `npm test` también verificaron lecturas/ediciones/borrados ajenos, propietario falso y categoría de otro usuario | Superada localmente |
| P137 | Respuesta de red retrasada al cambiar de cuenta | Se retuvo durante 12 segundos la respuesta GET de movimientos de A. Tras logout e inicio de sesión de B, su lista quedó vacía; después de liberar la respuesta retrasada siguió vacía y no apareció el movimiento de A | Superada en navegador local |
| P138 | Responsive | En anchuras CSS 320, 375, 390, 768, 1024 y 1440 px `scrollWidth` no superó el ancho visible. Barra inferior a 320/375/390/768 px; menú lateral a 1024/1440 px. La prueba detectó un `min-width:320px` que provocaba desbordamiento en el viewport de 320 px y se eliminó | Superada tras corrección local |
| P139 | Regresión y sintaxis | `npm test` en `back/`: 3 pruebas, 3 pasadas, 0 fallidas. `node --check` pasó en los 16 archivos JavaScript frontend. `git diff --check` pasó después de actualizar la documentación; Git solo informó avisos de conversión LF/CRLF en dos documentos | Superada |
| P140 | Servicios publicados y semilla | Consultas de solo lectura: GitHub Pages HTTP 200 y Render `/categorias` sin token HTTP 401 esperado. `back/db.json` conserva 1 usuario, 4 categorías y 5 movimientos; el archivo no figura modificado en Git | Superada |
| P141 | Alternativas de persistencia | Se revisó documentación oficial de Render, Supabase y Neon. Render Free no permite disco persistente y su Postgres gratuito vence a 30 días; Supabase Free pausa tras una semana inactivo; Neon Free ofrece Postgres con cuota y scale-to-zero. No se crearon cuentas ni se modificó la arquitectura | Investigación documental completada |
| P142 | Publicación | `60b422a` se envió a `origin/dev` y se incorporó a `main` por fast-forward. GitHub Actions «Desplegar Kartera» #12 concluyó `success`. Pages root y el nuevo fragmento por categoría respondieron HTTP 200 | Superada |
| P143 | Categorías y componente reutilizable | Desde Pages se creó y renombró una categoría; el nombre actualizado apareció en el selector del formulario de movimientos. La duplicación sin distinguir mayúsculas mostró error por campo y el borrado en uso quedó bloqueado en la interfaz con mensaje explicativo | Superada |
| P144 | Orden, paginación y borrado en Movimientos | Se consultaron 12 registros ficticios en páginas de cinco, en orden ascendente y descendente. Borrar uno en página 3 dejó la vista en página 3 de 3; borrar el último registro de esa página la retrocedió a 2 de 2 | Superada |
| P145 | Listado independiente por fecha | Se verificaron dos páginas y orden asc/desc. El resumen incluyó los 10 resultados: ingresos 90,00 €, gastos 5,02 €, balance 84,98 €. Filtros combinados de concepto, tipo, categoría y fechas devolvieron 7 coincidencias, ingresos 70,00 € y gastos 0,00 € | Superada |
| P146 | Listado independiente por categoría | La categoría de prueba mostró 10 coincidencias, ingresos 90,00 €, gastos 5,02 € y balance 84,98 €, en dos páginas. Se comprobó orden ascendente y descendente | Superada |
| P147 | Validaciones e aislamiento en Render | El API devolvió 409 para categoría duplicada y categoría en uso; 400 para importe/fecha inválidos y movimiento con categoría ajena. B no vio categorías ni movimientos de A; `userId=2` falsificado no amplió resultados, GET de categoría ajena devolvió 404 y B pudo crear un nombre de categoría igual al de A (201) | Superada |
| P148 | Dashboard y autenticación en Pages | Registro inició sesión automáticamente; logout/login, sesión al recargar y dashboard funcionaron. Al editar un ingreso de 10,00 € a 11,50 €, el dashboard se actualizó sin recarga: ingresos 91,50 €, gastos 5,02 €, saldo 86,48 €. En 1440 px se mostró menú lateral/tabla; en 390 px barra inferior/tarjetas sin overflow | Superada |
| P149 | Limpieza de pruebas publicadas | Se eliminaron los 10 movimientos y la categoría de A (DELETE 200), la categoría de B (DELETE 200) y ambas cuentas (DELETE 200). Las colecciones de ambos usuarios quedaron vacías; después del logout, el token no estaba en `sessionStorage` y ambos intentos de login devolvieron HTTP 400 | Superada |
