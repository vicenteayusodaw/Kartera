# Estado a 19/12/2026

Realizado: definición de idea, revisión del ZIP docente, documentación inicial, interfaz Mobile First de fase 2, configuración de GitHub Pages, preparación de `dev` desde `main`, API REST de fase 3 y servicios Fetch preparados.

La fase 7 se publicó desde `dev` a `main` por avance rápido mediante el commit `3b6a249`; GitHub Actions #10 terminó correctamente. El dashboard se comprobó desde GitHub Pages contra Render, incluida la actualización inmediata de indicadores, los periodos de gráficas, el aislamiento y la caché versionada. Render sigue activo en `https://kartera-api.onrender.com`.

La fase 9 está en curso en `dev`, sin commit ni publicación. Se guardó el enunciado original, se cubrieron los requisitos pendientes de movimientos/listados, se reforzaron las validaciones de dominio en el servidor y se completó una ronda local con datos efímeros. El detalle está en P132–P141 de [pruebas.md](pruebas.md). Pages y Render se comprobaron solo con solicitudes de lectura; siguen sirviendo la versión ya publicada. Se mantienen intactos JWT, dependencias, el modelo de datos, `pages.yml` y `back/db.json`. No se ha comenzado la fase 10.

## Fase 3 completada

- `back/` usa JSON Server 0.17.4 y JSON Server Auth 2.1.0.
- `db.json` contiene categorías y movimientos ficticios, además de una cuenta de demostración registrada por API.
- `routes.json` aplica permisos `660` a movimientos/categorías y `600` a usuarios.
- Los endpoints protegidos se comprobaron sin token, con token válido y con token inválido.
- Se probaron GET, POST, PUT y DELETE de movimientos y categorías.
- Se comprobaron orden, paginación, filtros, búsqueda, cabecera `X-Total-Count` y CORS.
- `http.mjs`, `environment.js` y los servicios de movimientos, categorías y auth están preparados.

## Pendiente
- Revisar y aprobar el cierre de fase 9 antes de cualquier commit o publicación.
- Preparar plantilla adicional y guía de defensa cuando estén disponibles.
- La fase 10 (defensa individual) permanece pendiente y no se ha iniciado.

## Fase 4 completada

- Los movimientos se cargan desde la API y sustituyen al contenido estático.
- Las categorías se cargan en el selector del modal.
- Se implementaron alta, edición y borrado con confirmación.
- La validación muestra errores por campo y evita peticiones inválidas.
- Los errores HTTP/red se muestran sin éxito falso.
- Después de cada operación se recarga la lista desde la API.
- Durante la fase 4 el token se obtenía manualmente; la fase 8 publicada sustituyó ese flujo por autenticación visual.
- Se comprobaron persistencia, cancelación de borrado, 401, 404, error de red y responsive.

## Fase 5 completada

- Las categorías se cargan desde la API y sustituyen al contenido estático.
- Se implementaron alta, edición y borrado con confirmación.
- El nombre se valida tras trim y no admite duplicados sin distinguir mayúsculas.
- Una categoría con movimientos asociados no se elimina; se muestra un mensaje explicativo.
- Después de cada operación se recarga la lista desde la API.
- Una categoría creada o editada aparece en el selector de movimientos mediante un evento interno.
- En las comprobaciones del 17/12 se verificaron alta, edición, duplicado sin distinción de mayúsculas, cancelación, bloqueo en uso, errores 401/red y selector actualizado.
- La interfaz consulta los movimientos y bloquea el borrado en uso; el servidor repite la comprobación y devuelve HTTP 409 para evitar borrados en cascada por API.
- El servidor rechaza nombres duplicados por usuario (HTTP 409) en alta y edición; JSON Server no ofrece un índice único nativo.

## Preparación de despliegue

- Se mantiene Pages desde `main`; no se cambió `.github/workflows/pages.yml`.
- `dev` contiene preparación de API con `PORT`, configuración de CORS por origen, URL de backend local/Render y aislamiento de datos por usuario.
- Los datos de muestra siguen siendo ficticios; no se incorporaron credenciales ni transacciones reales.
- Pages respondió HTTP 200 y Render respondió desde el origen Pages con CORS permitido y HTTP 401 sin token, como corresponde al recurso protegido.
- En Render se probaron CRUD de categorías y aislamiento entre dos cuentas ficticias temporales; se eliminaron las cuentas y categorías de prueba.
- Render Free no garantiza persistencia de `db.json`; no se deben introducir datos reales.
- La fase 5 está publicada en Pages; la fase 8 también está publicada mediante `43e1c32`.
- Se sustituyó la clave JWT fija de JSON Server Auth con un parche reproducible que lee `JWT_SECRET`; `jsonwebtoken` 9.0.3 se fija mediante override sin cambiar JSON Server 0.17.4 ni JSON Server Auth 2.1.0.
- `npm ci --include=dev`, pruebas JWT/CRUD/CORS y `npm audit` (cero vulnerabilidades) se comprobaron en local. El arranque de producción exige una clave segura; el arranque local conserva `npm run api`.

## Fase 8 adelantada — autenticación visual

- Registro y login reutilizan los servicios Fetch existentes. El registro satisfactorio inicia sesión automáticamente.
- `karteraToken`, identificador y email se guardan en `sessionStorage`; no se guardan contraseñas. Al iniciar, la API valida el perfil antes de mostrar vistas privadas.
- Logout elimina los datos locales de sesión. La navegación privada se bloquea en cliente; el servidor sigue siendo la autoridad de permisos.
- Un 401 en una petición autenticada elimina la sesión y devuelve a login. Los errores de credenciales se muestran en el formulario.
- El nombre del usuario se presenta mediante su email, el único dato de identidad disponible en el modelo existente. No se modifica el modelo.
- Pruebas locales de registro, login, validación, persistencia, logout, ruta privada, tokens inválidos/caducados e aislamiento entre dos usuarios superadas. Pruebas de API y CORS con Render también superadas; los datos ficticios temporales se eliminaron.
- La interfaz publicada se probó con dos cuentas ficticias: A vio sus categorías y movimientos; B no vio los datos de A. La creación, edición, borrado, errores esperados y vistas responsive se comprobaron desde Pages. Las cuentas y registros temporales se eliminaron. En ese cierre de fase 8, las fases 6 y 7 todavía no se habían iniciado.

## Fase 6 — Listados y filtros (publicada)

- El listado carga categorías y movimientos con la sesión autenticada, y combina búsqueda, tipo, categoría y fechas mediante parámetros de JSON Server.
- Orden y paginación se ejecutan en el servidor con cinco resultados por página; el recuento completo viene de `X-Total-Count`.
- El resumen se calcula con todas las coincidencias; el balance por categoría se muestra como ingresos menos gastos, según decisión aprobada.
- El backend actual no necesitó cambios funcionales. Se ampliaron las pruebas de integración para ordenar, combinar filtros, paginar y comprobar aislamiento ante `userId` falsificado.
- Pruebas locales y publicadas de API, UI, aislamiento, errores y responsive superadas. La fase 6 está publicada. En el momento de ese cierre, la fase 7 aún no se había iniciado.

## Fase 7 completada y publicada (19/12/2026)

- Inicio reemplaza los datos económicos de muestra por datos de la API autenticada.
- Saldo disponible, ingresos y gastos suman todo el histórico del usuario. La tarjeta explicita «Histórico completo» y no se reinicia al cambiar de mes.
- La gráfica comparativa muestra los seis meses naturales más recientes; la distribución agrupa gastos del mes actual; la actividad muestra los cinco movimientos más recientes.
- Los importes se acumulan en céntimos enteros. Las cuentas nuevas muestran 0,00 € y las pérdidas conservan el signo negativo.
- Los eventos posteriores al CRUD actualizan el dashboard; logout y cambio de token invalidan el estado anterior.
- Pruebas locales con base efímera y pruebas publicadas en Pages con dos cuentas ficticias; se eliminaron todos los datos temporales y no se modificó `back/db.json`.
- Actions #10 publicó el commit `3b6a249`; Render devolvió 401 sin token y 204 al preflight CORS de Pages. Resultados y cifras exactas en `doc/pruebas.md`.
- No se inició la fase 9.
