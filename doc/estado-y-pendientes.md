# Estado a 17/12/2026

Realizado: definición de idea, revisión del ZIP docente, documentación inicial, interfaz Mobile First de fase 2, configuración de GitHub Pages, preparación de `dev` desde `main`, API REST de fase 3 y servicios Fetch preparados.

La rama `main` contiene la versión publicada en GitHub Pages. La rama local `dev` está en `1e0ce612`, alineada con `origin/dev`; los cambios de fase 5 revisados y probados siguen locales y no se han publicado. La API de Render está activa en `https://kartera-api.onrender.com`. No se ha hecho commit, push ni merge.

## Fase 3 completada

- `back/` usa JSON Server 0.17.4 y JSON Server Auth 2.1.0.
- `db.json` contiene categorías y movimientos ficticios, además de una cuenta de demostración registrada por API.
- `routes.json` aplica permisos `660` a movimientos/categorías y `600` a usuarios.
- Los endpoints protegidos se comprobaron sin token, con token válido y con token inválido.
- Se probaron GET, POST, PUT y DELETE de movimientos y categorías.
- Se comprobaron orden, paginación, filtros, búsqueda, cabecera `X-Total-Count` y CORS.
- `http.mjs`, `environment.js` y los servicios de movimientos, categorías y auth están preparados.

## Pendiente

- Conectar los filtros avanzados, el dashboard dinámico y la interfaz de login.
- Completar la fase 8 de sesión y logout.
- Preparar plantilla adicional y guía de defensa cuando estén disponibles.

## Fase 4 completada

- Los movimientos se cargan desde la API y sustituyen al contenido estático.
- Las categorías se cargan en el selector del modal.
- Se implementaron alta, edición y borrado con confirmación.
- La validación muestra errores por campo y evita peticiones inválidas.
- Los errores HTTP/red se muestran sin éxito falso.
- Después de cada operación se recarga la lista desde la API.
- El token provisional se lee de `sessionStorage`; no hay credenciales ni tokens en el código.
- Se comprobaron persistencia, cancelación de borrado, 401, 404, error de red y responsive.

## Fase 5 completada

- Las categorías se cargan desde la API y sustituyen al contenido estático.
- Se implementaron alta, edición y borrado con confirmación.
- El nombre se valida tras trim y no admite duplicados sin distinguir mayúsculas.
- Una categoría con movimientos asociados no se elimina; se muestra un mensaje explicativo.
- Después de cada operación se recarga la lista desde la API.
- Una categoría creada o editada aparece en el selector de movimientos mediante un evento interno.
- En las comprobaciones del 17/12 se verificaron alta, edición, duplicado sin distinción de mayúsculas, cancelación, bloqueo en uso, errores 401/red y selector actualizado.
- El bloqueo de eliminación de categorías en uso se realiza en el cliente al consultar sus movimientos; no es una restricción de integridad del servidor.
- La validación de nombres duplicados se realiza en el formulario. JSON Server no aplica una restricción única en la API.

## Preparación de despliegue

- Se mantiene Pages desde `main`; no se cambió `.github/workflows/pages.yml`.
- `dev` contiene preparación de API con `PORT`, configuración de CORS por origen, URL de backend local/Render y aislamiento de datos por usuario.
- Los datos de muestra siguen siendo ficticios; no se incorporaron credenciales ni transacciones reales.
- Pages respondió HTTP 200 y Render respondió desde el origen Pages con CORS permitido y HTTP 401 sin token, como corresponde al recurso protegido.
- En Render se probaron CRUD de categorías y aislamiento entre dos cuentas ficticias temporales; se eliminaron las cuentas y categorías de prueba.
- Render Free no garantiza persistencia de `db.json`; no se deben introducir datos reales.
- Los cambios de fase 5 no se han publicado porque no se ha autorizado commit ni push.
- Se sustituyó la clave JWT fija de JSON Server Auth con un parche reproducible que lee `JWT_SECRET`; `jsonwebtoken` 9.0.3 se fija mediante override sin cambiar JSON Server 0.17.4 ni JSON Server Auth 2.1.0.
- `npm ci --include=dev`, pruebas JWT/CRUD/CORS y `npm audit` (cero vulnerabilidades) se comprobaron en local. El arranque de producción exige una clave segura; el arranque local conserva `npm run api`.
