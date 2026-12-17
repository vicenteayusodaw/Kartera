# Kartera
**Tu dinero, tus cuentas, tu control.**

Vicente Ayuso Pino · 2.º DAW · DWEC

Aplicación educativa de finanzas personales para registrar ingresos y gastos y consultar su balance. No conecta con bancos ni gestiona dinero real.

## Estado: 0.5.0 — CRUD de categorías de fase 5 (17/12/2026)
El CRUD de categorías está implementado en los cambios locales de `dev`: carga desde API, alta, edición, validación de duplicados, borrado confirmado y sincronización con el selector de movimientos. El borrado de categorías en uso se bloquea desde la interfaz, no mediante una restricción de integridad del servidor. Los filtros avanzados, dashboard y login visual siguen pendientes.

El repositorio tiene origin configurado en GitHub. GitHub Pages publica `front/` desde `main`.

## Despliegue
GitHub Pages y la API de Render están activos. La API responde en `https://kartera-api.onrender.com`; consulta [doc/despliegue.md](doc/despliegue.md) para las comprobaciones y limitaciones. Los cambios locales de fase 5 no se han publicado; no se ha hecho commit ni push.

Render Free no garantiza persistencia de `db.json`: sus datos ficticios pueden perderse al reiniciar, suspender o volver a desplegar el servicio. No usar datos financieros reales.

## Tecnologías acordadas
HTML, CSS, Bootstrap 5.3, jQuery 3.7.1, JavaScript ES modules, Fetch, JSON Server 0.17.4 y JSON Server Auth 2.1.0 como referencia de clase. Gráficas HTML/CSS. JWT con un usuario de demostración. Navegación mediante workspace.

## Cómo continuar
Leer [AGENTS.md](AGENTS.md) y [doc/README.md](doc/README.md). Para iniciar la API local, consultar [back/LEEME-JWT.md](back/LEEME-JWT.md). Los filtros avanzados, el dashboard y la interfaz de login siguen pendientes de fases posteriores.

## Primer paso
Abre esta carpeta en el editor, lee `PROMPT-INICIAL.md` y copia su contenido en la IA. El trabajo actual se mantiene en `dev`; no se harán commits ni push sin autorización. Consulta [doc/git.md](doc/git.md).
