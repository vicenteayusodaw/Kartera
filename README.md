# Kartera
**Tu dinero, tus cuentas, tu control.**

Vicente Ayuso Pino · 2.º DAW · DWEC

Aplicación educativa de finanzas personales para registrar ingresos y gastos y consultar su balance. No conecta con bancos ni gestiona dinero real.

## Estado: 0.3.0 — API REST de fase 3 (15/12/2026)
La rama `dev` está preparada desde `main` y contiene la interfaz Mobile First de fase 2 más la infraestructura de API de fase 3. `back/` usa JSON Server 0.17.4 y JSON Server Auth 2.1.0, incluye datos ficticios y permisos JWT. Los servicios Fetch están preparados sin conectar todavía el CRUD visual.

El repositorio tiene origin configurado en GitHub. GitHub Pages publica `front/` desde `main`.

## Tecnologías acordadas
HTML, CSS, Bootstrap 5.3, jQuery 3.7.1, JavaScript ES modules, Fetch, JSON Server 0.17.4 y JSON Server Auth 2.1.0 como referencia de clase. Gráficas HTML/CSS. JWT con un usuario de demostración. Navegación mediante workspace.

## Cómo continuar
Leer [AGENTS.md](AGENTS.md) y [doc/README.md](doc/README.md). Para iniciar la API, consultar [back/LEEME-JWT.md](back/LEEME-JWT.md). La interfaz visual y el CRUD dinámico siguen pendientes de fases posteriores.

## Primer paso
Abre esta carpeta en el editor, lee `PROMPT-INICIAL.md` y copia su contenido en la IA. La aplicación se ejecutará en local y se entregará mediante Git; no habrá despliegue. Consulta [doc/git.md](doc/git.md).
