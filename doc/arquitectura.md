# Arquitectura
Aplicación cliente con API REST de demostración, sin backend propio.

`HTML/Bootstrap → módulo de página (DOM/eventos/validación) → servicio → http.mjs (Fetch) → JSON Server → db.json`.

- `index.html` es la entrada. `app.js` gestiona la navegación y `karteraApp.mjs` inicia la aplicación. `environment.js` centraliza URL y tamaño de página.
- `appCargar(nombre)` carga fragmentos en `#workspace` con `.load()`. La navegación se delega en `document` para evitar eventos duplicados.
- La fase 2 usa datos de demostración en HTML. La fase 3 añade `http.mjs` y servicios Fetch, pero no conecta todavía esos módulos con la interfaz.
- El shell de `index.html` contiene la navegación inferior móvil y el menú lateral de escritorio. Las páginas se cargan en el workspace sin duplicar lógica.
- En móvil, el botón central abre el modal de alta a pantalla completa. En escritorio, el modal se muestra centrado.
- Los servicios construyen URLs y llaman a la librería HTTP. Las páginas no hacen Fetch directamente. Los componentes reutilizan servicios cuando necesitan datos.
- `front/js/lib/http.mjs` gestiona métodos, JSON, token Bearer y errores HTTP/red.
- `front/js/servicios/` separa auth, movimientos y categorías.
- `front/js/paginas/movimientos.mjs` controla DOM, validación y operaciones de movimientos.
- `front/js/paginas/categorias.mjs` controla DOM, validación y operaciones de categorías.
- `front/js/sesion.mjs` lee únicamente el token provisional de `sessionStorage`.
- La sesión será JWT. La interfaz controla navegación; el servidor debe exigir token para los recursos. El cierre local no revoca un JWT ya emitido.
- En fase 4, el token se obtiene manualmente desde la consola y se guarda en `sessionStorage` bajo `karteraToken`. No hay credenciales ni tokens escritos en el código.
- Después de crear, editar o borrar una categoría se dispara `kartera:categorias-cambiadas`; el módulo de movimientos recarga el selector para mantenerlo sincronizado.
- Antes de borrar una categoría se consulta `/movimientos?categoriaId=<id>`. Si existen movimientos, el borrado se bloquea en la interfaz.
- Los importes se almacenan positivos; sumar céntimos enteros y dividir entre 100 para presentar resultados evita errores de coma flotante. Usar formato EUR con dos decimales.
- `back/server.js` compone CORS restringido, JSON Server, reescritura de rutas y JSON Server Auth. Añade el `userId` del token validado, limita consultas y operaciones a sus propios recursos, y bloquea rutas que expondrían la base completa.
- `front/js/environment.js` elige el backend local en localhost y la URL HTTPS de Render fuera de localhost.
- JSON Server Auth lee la clave de `JWT_SECRET` mediante un parche versionado; `jsonwebtoken` 9.0.3 se fija con override. En producción, el servidor solo arranca con una clave configurada que cumpla el formato requerido.

## Evolución de la interfaz
La estructura Mobile First se conserva al incorporar API y CRUD. Los mismos fragmentos y eventos se reutilizan en móvil y escritorio; solo cambia la presentación.
