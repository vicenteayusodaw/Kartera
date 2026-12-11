# Arquitectura
Aplicación cliente con API REST de demostración, sin backend propio.

`HTML/Bootstrap → módulo de página (DOM/eventos/validación) → servicio → http.mjs (Fetch) → JSON Server → db.json`.

- `index.html` será la entrada. `app.js` gestionará la navegación; `karteraApp.mjs` iniciará la aplicación; `environment.js` centralizará URL y tamaño de página.
- `appCargar(nombre)` cargará fragmentos en `#workspace` con `.load()`. Propuesta: inicializar el módulo de página tras completar la carga y evitar eventos duplicados al volver. El mecanismo exacto se comprobará al implementar.
- Los servicios construyen URLs y llaman a la librería HTTP. Las páginas no hacen Fetch directamente. Los componentes reutilizan servicios cuando necesitan datos.
- La sesión será JWT. La interfaz controla navegación; el servidor debe exigir token para los recursos. El cierre local no revoca un JWT ya emitido.
- Los importes se almacenan positivos; sumar céntimos enteros y dividir entre 100 para presentar resultados evita errores de coma flotante. Usar formato EUR con dos decimales.
