# Registro de cambios
| Fecha | Versión | Cambio | Verificación |
|---|---|---|---|
| 10/12/2026 | 0.1.0 | Documentación inicial y decisiones confirmadas; revisión de archivos docentes | Revisión documental; sin pruebas de aplicación |

Futuros cambios: indicar archivos afectados, motivo, pruebas ejecutadas y commit real si existe.

## 11/12/2026 — 0.1.1
Actualización de diseño, reglas Git, prompt inicial y copia de referencia docente. Repositorio local inicializado en `main` y commit inicial de documentación creado con esta actualización. Sin código ni pruebas funcionales.

## 11/12/2026 — 0.2.0
Creada la fase 2 Mobile First en la rama `dev`: shell responsive, navegación por workspace, páginas de demostración, logo SVG, modal visual y estilos móvil/escritorio. Actualizadas arquitectura, estructura, diseño, planificación y pruebas. Validaciones realizadas en navegador para 320, 375, 390, 414, 768, 1024 y 1440 px. Sin API, CRUD, persistencia ni autenticación.

## 15/12/2026 — 0.3.0
Preparada la rama `dev` desde `main`. Creada la infraestructura de API en `back/` con JSON Server 0.17.4, JSON Server Auth 2.1.0, `db.json`, permisos JWT y datos ficticios. Añadidos `environment.js`, `http.mjs` y servicios Fetch separados sin conectar la interfaz. Probados login/register, permisos, CRUD, consultas, CORS y sintaxis. `npm audit` observa vulnerabilidades de jsonwebtoken sin corrección compatible para la versión exigida.

## 15/12/2026 — 0.4.0
Implementado el CRUD visual de movimientos en `dev`. La página carga movimientos y categorías reales, reutiliza el modal, valida campos, confirma borrados y actualiza la lista. Se añadió una autenticación provisional mediante `sessionStorage` sin credenciales ni tokens en el código. Probados alta, edición, borrado, cancelación, persistencia, validación, 401, 404, error de red y responsive.

## 15/12/2026 — 0.5.0
Implementado el CRUD visual de categorías en `dev`. La página carga categorías reales, valida nombres y duplicados, confirma borrados y bloquea categorías con movimientos asociados. Los cambios se sincronizan con el selector de movimientos mediante un evento interno. Probados alta, edición, borrado, cancelación, persistencia, bloqueo en uso, 401, 404, error de red y responsive.

## 16/12/2026 — Preparación de despliegue (sin publicar)
Se conserva GitHub Pages y se prepara el servidor JSON para `PORT`, CORS restringido y separación de datos por usuario. `environment.js` diferencia localhost del endpoint HTTPS previsto de Render. Añadidas pruebas de propiedad, rutas de datos, CORS y puerto. `npm test`, sintaxis y prueba local de `PORT=3117` superadas; el arranque en producción falla intencionadamente por la clave JWT fija. `npm audit` lista tres avisos (uno alto y dos moderados) sin arreglo compatible. No se cambian las dependencias, no se crea servicio Render, no hay commit ni push.

## 16/12/2026 — Corrección JWT para Render (sin publicar)
Se mantiene JSON Server 0.17.4 y JSON Server Auth 2.1.0. Se fijó `jsonwebtoken` 9.0.3 con override y se añadió `patch-package` 8.0.1, aplicado automáticamente por `postinstall`, para que la clave proceda de `JWT_SECRET`. El servidor genera una clave efímera en local y rechaza en producción secretos ausentes o con formato hexadecimal inválido. `npm ci --include=dev`, `npm test`, `npm audit` (0 vulnerabilidades), aislamiento, CRUD, CORS y arranques de producción válidos/inválidos comprobados. Se actualizaron los valores documentados para Render. El servicio sigue sin crearse; HTTPS público no probado. No se modificó el workflow de Pages.

## 17/12/2026 — Verificación de fase 5 y despliegue
Revisados y preservados los cambios locales del CRUD de categorías. En navegador local se comprobaron alta, edición, rechazo de duplicado sin distinguir mayúsculas, sincronización del selector, creación de un movimiento vinculado, bloqueo del borrado en uso sin confirmación, cancelación y borrado confirmado. Se probaron errores 401 y de conexión, y vistas Mobile First a 320/390 px y escritorio a 1440 px. `npm test` pasó (2/2); las pruebas cubren aislamiento local. En Render se comprobaron CRUD autenticado desde el origen real de Pages y aislamiento entre dos cuentas ficticias; los datos temporales se eliminaron. `db.json` local conserva 1 usuario de demostración, 4 categorías y 5 movimientos. Documentación de despliegue y persistencia Free actualizada. Sin cambios en JWT, dependencias ni `pages.yml`; sin commit, push ni merge.

## 17/12/2026 — Publicación de fase 5
El alumno publicó `da1e622` en `dev`; `main` avanzó por fast-forward. La ejecución #3 de GitHub Actions terminó correctamente. Desde Pages se comprobó alta/edición, rechazo de duplicados, actualización del selector, bloqueo de categoría en uso y eliminación confirmada al quedar libre. La cuenta, el movimiento y la categoría ficticios temporales se eliminaron.

## 17/12/2026 — Fase 8 adelantada: autenticación visual
En `dev` se añadieron pantallas de login y registro, alta con inicio automático, almacenamiento/validación del JWT, rutas privadas, identidad dinámica y logout. Se reutilizan Fetch, jQuery y la API existente; no se modificaron modelo, JWT, dependencias ni `pages.yml`. `npm test` (2/2), sintaxis JavaScript, `git diff --check`, pruebas de interfaz local, expiración e aislamiento local/Render superadas. Se probaron registros, perfiles y CORS desde el origen de Pages; todos los usuarios y registros ficticios se eliminaron. Cambios aún sin commit ni push.

## 17/12/2026 — Cierre y publicación de fase 8
El commit `43e1c32` (`feat(auth): implementar login, registro y cierre de sesión`) se publicó en `dev` y se incorporó a `main` por avance rápido. GitHub Actions #4 terminó con éxito. Desde Pages se probaron registro con inicio automático, logout, login, persistencia al recargar, protección de vistas, credenciales incorrectas, CRUD de categorías y movimientos, rechazo de duplicados, selector actualizado, bloqueo de categoría en uso, aislamiento A/B y anchuras CSS de 320/390/768/1440 px. Las cuentas, categorías y movimientos ficticios temporales se eliminaron; las dos cuentas devolvieron HTTP 200 al borrarse y ambas sesiones se cerraron. Pages respondió HTTP 200 y Render devolvió el 401 esperado para `/categorias` sin token. `db.json` conserva 1 usuario de demostración, 4 categorías y 5 movimientos. Sin cambios en JWT, dependencias ni `pages.yml`; las fases 6 y 7 siguen pendientes.

## 17/12/2026 — Fase 6: Listados y filtros
En `dev` se conectó Listados a los servicios autenticados. La búsqueda literal, tipo, categoría y fechas combinan parámetros de JSON Server; el servidor ordena y pagina a cinco filas y `X-Total-Count` informa el total. El resumen recorre todas las coincidencias y muestra ingresos, gastos y balance neto; el alumno aprobó usar neto para la categoría. El backend funcional no requirió cambios; se amplió `server.test.js` para asegurar filtros combinados, orden, paginación y aislamiento. Pruebas `npm test` (2/2), interfaz con API efímera, errores, aislamiento A/B y responsive superadas. Los datos temporales se descartaron al detener el servidor efímero; `db.json` sigue intacto. Sin commit ni push; fase 7 no iniciada.

## 19/12/2026 — Cierre y publicación de fase 6
El commit `29e4ff3` (`feat(listados): implementar filtros, ordenación y paginación`) se publicó en `dev` y se incorporó a `main` mediante fast-forward. GitHub Actions #6 terminó con éxito. Desde Pages se probaron búsqueda, filtros combinados, fechas inclusivas, orden ascendente/descendente, páginas 5+3 y 5+1, y totales invariantes entre páginas. El resumen de 8 coincidencias fue ingresos 300,30 €, gastos 210,21 € y neto 90,09 €; el filtro combinado de gastos devolvió 6 y neto -210,21 €. Dos cuentas temporales comprobaron aislamiento: B solo vio su categoría, cero movimientos y no pudo ampliar su consulta con `userId=2`. Se borraron los 8 movimientos, las 3 categorías y las dos cuentas (DELETE 200), y se cerraron las sesiones. Pages respondió 200; Render respondió 200 en `/` y 401 esperado en recursos protegidos sin token. `db.json` local sigue sin cambios. La fase 7 no se ha iniciado.

## 19/12/2026 — Corrección de caché posterior al despliegue
La primera comprobación publicada detectó que un navegador podía combinar módulos cacheados antes del despliegue con el nuevo servicio, causando un error de exportación. El commit `79d2913` añade una versión de URL al entry y a los módulos modificados de la cadena de Listados, sin cambiar workflow, dependencias, JWT ni modelo. GitHub Actions #8 terminó con éxito. En una pestaña nueva con caché activa, los módulos versionados cargaron, el registro abrió Listados y las consultas a Render devolvieron 200; el usuario temporal se eliminó (200). Sin iniciar la fase 7.

## 19/12/2026 — Fase 7: dashboard dinámico (sin publicar)
En `dev` se reemplazaron los datos de muestra de Inicio por datos autenticados de la API. Saldo, ingresos y gastos usan todo el histórico; las gráficas conservan los intervalos de seis meses y mes actual, y se muestran los cinco movimientos más recientes. Se añadieron actualización tras CRUD, limpieza al cambiar de sesión, estados vacíos y errores explícitos. Las pruebas locales con dos cuentas ficticias y base efímera están registradas en `doc/pruebas.md`; `back/db.json` permanece intacto. No se modificaron modelo, backend, JWT, dependencias ni `pages.yml`. Sin commit, push ni merge; fase 9 no iniciada.

## 19/12/2026 — Cierre y publicación de fase 7
El commit `3b6a249` (`feat(dashboard): implementar saldo y estadísticas dinámicas`) se publicó en `dev` y se incorporó a `main` mediante avance rápido. GitHub Actions #10 terminó con éxito. Desde Pages se probaron registro ficticio, altas, ediciones y eliminaciones de ingresos y gastos con actualización inmediata; totales históricos, gráficas, recientes y aislamiento A/B. Los recursos versionados `fase7-dashboard-1` respondieron HTTP 200. Render devolvió 401 sin token y 204 al preflight CORS de Pages. Se eliminaron movimientos, categorías y cuentas temporales (DELETE 200); los logins de ambas cuentas devuelven 400. Véase P127–P131 en `doc/pruebas.md`. La fase 9 no se había iniciado en ese cierre.

## 19/12/2026 — Fase 9: auditoría, correcciones y publicación
Se incorporó el enunciado original y se revisaron sus requisitos. Se completaron el orden/paginación de Movimientos y la conservación de página al borrar, dos listados independientes y los componentes reutilizables de selector/renderizado. El servidor valida campos de movimiento, duplicados por usuario y borrado de categorías en uso. Se corrigió el desbordamiento de 320 px y se protegieron las vistas frente a respuestas de sesiones anteriores. `npm test` (3/3), sintaxis de 16 archivos JavaScript, responsive y pruebas en Pages/Render con cuentas ficticias pasaron. Los registros y cuentas temporales se eliminaron; `back/db.json` no se modificó. El commit `60b422a` se publicó en `dev`, se incorporó a `main` por fast-forward y GitHub Actions #12 terminó con éxito. Sin cambios en dependencias, JWT, modelo ni `pages.yml`; la fase 10 no se inició. Resultados P132–P149 en `doc/pruebas.md`.
