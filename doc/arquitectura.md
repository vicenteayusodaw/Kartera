# Arquitectura
Aplicación cliente con API REST de demostración, sin backend propio.

`HTML/Bootstrap → módulo de página (DOM/eventos/validación) → servicio → http.mjs (Fetch) → JSON Server → db.json`.

- `index.html` es la entrada. `app.js` gestiona la navegación y `karteraApp.mjs` inicia la aplicación. `environment.js` centraliza URL y tamaño de página.
- `appCargar(nombre)` carga fragmentos en `#workspace` con `.load()`. La navegación se delega en `document` para evitar eventos duplicados.
- La fase 2 presentó datos de demostración en HTML. Los módulos de movimientos, categorías, Listados y el dashboard actual consultan ahora la API mediante los servicios Fetch.
- El shell de `index.html` contiene la navegación inferior móvil y el menú lateral de escritorio. Las páginas se cargan en el workspace sin duplicar lógica.
- En móvil, el botón central abre el modal de alta a pantalla completa. En escritorio, el modal se muestra centrado.
- Los servicios construyen URLs y llaman a la librería HTTP. Las páginas no hacen Fetch directamente. Los componentes reutilizan servicios cuando necesitan datos.
- `front/js/lib/http.mjs` gestiona métodos, JSON, token Bearer y errores HTTP/red.
- Los errores HTTP conservan el estado; un 401 en una petición con token notifica a la aplicación para cerrar la sesión local.
- `front/js/servicios/` separa auth, movimientos y categorías.
- `front/js/paginas/listados.mjs` valida y combina filtros, renderiza el resumen y las filas responsive, y gestiona la paginación.
- `front/js/paginas/inicio.mjs` solicita todos los movimientos y categorías del usuario autenticado. Calcula saldo, ingresos y gastos históricos en céntimos; agrupa los últimos seis meses naturales, los gastos del mes actual por categoría y los cinco movimientos más recientes.
- El dashboard no pagina la consulta de movimientos: el backend limita el resultado al propietario derivado del JWT. No se envía un `userId` desde el navegador.
- Tras un alta, edición o borrado correcto, `movimientos.mjs` emite `kartera:movimientos-cambiados`. Inicio vuelve a consultar también cuando recibe `kartera:categorias-cambiadas`; solicitudes antiguas se ignoran y el logout limpia el estado del dashboard.
- `front/js/servicios/movimientos.mjs` construye consultas filtradas; el listado paginado obtiene además el total de coincidencias.
- `front/js/lib/http.mjs` conserva `get()` sin cambios y ofrece `getConMetadatos()` para leer `X-Total-Count`.
- La entrada y los módulos modificados de Listados usan una versión de URL para evitar que la caché de Pages mezcle exports de versiones distintas. En fase 7 también se versionan el CSS, el cargador y los fragmentos `.load()` junto con los módulos modificados, con `v=fase7-dashboard-1`.
- `front/js/servicios/auth.mjs` ofrece registro, login y lectura autenticada del perfil.
- `front/js/paginas/movimientos.mjs` controla DOM, validación y operaciones de movimientos.
- `front/js/paginas/categorias.mjs` controla DOM, validación y operaciones de categorías.
- `front/js/paginas/autenticacion.mjs` controla los formularios públicos, mensajes de autenticación, identidad visible y logout.
- `front/js/sesion.mjs` guarda y elimina `karteraToken` y los datos mínimos de identidad en `sessionStorage`; no guarda contraseñas.
- La sesión utiliza JWT. La interfaz controla navegación; el servidor debe exigir token para los recursos. El cierre local no revoca un JWT ya emitido.
- En fase 8, el registro y login guardan automáticamente el JWT. Al recargar se valida el perfil contra `/users/:id` antes de cargar una vista privada; una respuesta 401 elimina la sesión y devuelve a login.
- `app.js` carga login/registro como páginas públicas y bloquea la carga visual de páginas privadas sin sesión validada. Esta guarda no reemplaza la autorización del servidor.
- Después de crear, editar o borrar una categoría se dispara `kartera:categorias-cambiadas`; el módulo de movimientos recarga el selector para mantenerlo sincronizado.
- Antes de borrar una categoría se consulta `/movimientos?categoriaId=<id>`. Si existen movimientos, el borrado se bloquea en la interfaz.
- Listados envía concepto, tipo, categoría, fechas, orden y paginación como parámetros de URL. El servidor añade/sobrescribe `userId` desde el JWT antes de ejecutar los filtros.
- El resumen de Listados consulta todas las filas que coinciden para calcular ingresos, gastos y balance; la tabla de resultados usa `_page`/`_limit`. Así se mantiene el total correcto sin agregar rutas nuevas al backend.
- Los importes se almacenan positivos; sumar céntimos enteros y dividir entre 100 para presentar resultados evita errores de coma flotante. Usar formato EUR con dos decimales.
- La tarjeta de saldo y los indicadores de ingresos/gastos representan todo el histórico y no se reinician al cambiar de mes. Las etiquetas especifican «Histórico completo»; las tarjetas mensuales y la gráfica mantienen sus intervalos propios.
- `back/server.js` compone CORS restringido, JSON Server, reescritura de rutas y JSON Server Auth. Añade el `userId` del token validado, limita consultas y operaciones a sus propios recursos, y bloquea rutas que expondrían la base completa.
- `front/js/environment.js` elige el backend local en localhost y la URL HTTPS de Render fuera de localhost.
- JSON Server Auth lee la clave de `JWT_SECRET` mediante un parche versionado; `jsonwebtoken` 9.0.3 se fija con override. En producción, el servidor solo arranca con una clave configurada que cumpla el formato requerido.

## Evolución de la interfaz
La estructura Mobile First se conserva al incorporar API y CRUD. Los mismos fragmentos y eventos se reutilizan en móvil y escritorio; solo cambia la presentación.

La pantalla de autenticación usa una tarjeta centrada y adaptable. Tras iniciar sesión, el shell privado conserva la barra inferior móvil y el menú lateral de escritorio; la identidad visible procede del email del perfil autenticado.
