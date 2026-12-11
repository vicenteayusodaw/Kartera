# Análisis del proyecto de referencia
Fuente inspeccionada: `daw2-pereravillalba-juanjose-main.zip`, dentro de `DWEC/`.

| Archivo original | Observación y adaptación |
|---|---|
| proyectos/quejicapp-ajax-jsonserver/front/js/app.js | Define raíces y appCargar con .load() en #workspace; conservar patrón. Declara raíz servicios aunque la carpeta no aparece en esta versión. |
| front/js/environment.js (misma versión) | URL_BACKEND localhost:3000 y 5 registros; adaptar recursos. |
| front/js/quejicApp.mjs | Importa Modal e inicia cuadro_mandos. |
| front/js/componentes/modal.mjs y modal.html | Diálogos separados; el módulo exporta mensaje/preguntar y usa showModal/hideModal. Adaptar a Bootstrap 5.3, no copiar API de la versión alpha. |
| front/index.html | Referencia jQuery 4.1.0 y Bootstrap 6.0.0-alpha.2; Kartera usará las versiones estables acordadas. |
| back/package.json | Declara ^0.17.4 y ^2.1.0. |
| back/LEEME-JWT.md y servidor-jwt.bat | Explican registro, login, cabecera Bearer y arranque con middleware. |
| back/routes.json | Protege users, contactos, telefonos y correos, no movimientos/categorias. |
| proyectos/quejicapp-ajax-jsonserver-ia/Agents.md | Plan previo, reutilización, consulta de doc, no modificar configuración docente, no leer .prompts. |
| versión IA/doc/estructura-proyecto.md y reglas-diseño.md | Separación front/back/doc, mobile-first y Bootstrap 5; documentación distingue mockups de CRUD real. |
| ut4-ajax/ejemplos-fetch/http.mjs | Exporta get/post/put/del, devuelve promesas Fetch, cabecera JWT comentada. Reutilizar patrón y gestionar errores. |

La versión sencilla es referencia de programación; la versión IA, de documentación y diseño. No se ha ejecutado ningún prompt docente. No se dispone de la plantilla adicional ni de la guía específica de defensa anunciadas; este análisis no las sustituye.
