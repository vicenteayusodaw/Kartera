# Estado a 15/12/2026

Realizado: definición de idea, revisión del ZIP docente, documentación inicial, interfaz Mobile First de fase 2, configuración de GitHub Pages, preparación de `dev` desde `main`, API REST de fase 3 y servicios Fetch preparados.

La rama `main` contiene la fase 2 y el workflow de GitHub Pages. La rama `dev` está actualizada desde `main`, contiene el commit 911d77a de fase 3 y los cambios de fase 4 pendientes de revisión. El repositorio tiene origin configurado en GitHub.

## Fase 3 completada

- `back/` usa JSON Server 0.17.4 y JSON Server Auth 2.1.0.
- `db.json` contiene categorías y movimientos ficticios, además de una cuenta de demostración registrada por API.
- `routes.json` aplica permisos `660` a movimientos/categorías y `600` a usuarios.
- Los endpoints protegidos se comprobaron sin token, con token válido y con token inválido.
- Se probaron GET, POST, PUT y DELETE de movimientos y categorías.
- Se comprobaron orden, paginación, filtros, búsqueda, cabecera `X-Total-Count` y CORS.
- `http.mjs`, `environment.js` y los servicios de movimientos, categorías y auth están preparados.

## Pendiente

- Conectar el CRUD de categorías, los filtros avanzados, el dashboard dinámico y la interfaz de login.
- Completar la fase 8 de sesión y logout.
- Revisar la vulnerabilidad de `jsonwebtoken` informada por `npm audit`; json-server-auth 2.1.0 no ofrece una corrección compatible con la versión exigida.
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
