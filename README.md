# Kartera
**Tu dinero, tus cuentas, tu control.**

Vicente Ayuso Pino · 2.º DAW · DWEC

Aplicación educativa de finanzas personales para registrar ingresos y gastos y consultar su balance. No conecta con bancos ni gestiona dinero real.

## Estado: 0.4.0 — CRUD de movimientos de fase 4 (15/12/2026)
La rama `dev` contiene la interfaz Mobile First, la API REST y el CRUD visual de movimientos. La página carga movimientos y categorías reales, permite crear, editar y eliminar con validación, confirmación y actualización desde la API. El CRUD de categorías, filtros avanzados, dashboard y login visual siguen pendientes.

El repositorio tiene origin configurado en GitHub. GitHub Pages publica `front/` desde `main`.

## Preparación de despliegue
Se conserva GitHub Pages y la API queda preparada para Render Free con `JWT_SECRET`, un parche reproducible de `json-server-auth` 2.1.0 y `jsonwebtoken` 9.0.3. La instalación limpia, las pruebas de seguridad y `npm audit` pasan. El servicio aún no se ha creado ni publicado; consulta [doc/despliegue.md](doc/despliegue.md) para los valores de Render.

## Tecnologías acordadas
HTML, CSS, Bootstrap 5.3, jQuery 3.7.1, JavaScript ES modules, Fetch, JSON Server 0.17.4 y JSON Server Auth 2.1.0 como referencia de clase. Gráficas HTML/CSS. JWT con un usuario de demostración. Navegación mediante workspace.

## Cómo continuar
Leer [AGENTS.md](AGENTS.md) y [doc/README.md](doc/README.md). Para iniciar la API, consultar [back/LEEME-JWT.md](back/LEEME-JWT.md). El CRUD de categorías, los filtros avanzados, el dashboard y la interfaz de login siguen pendientes de fases posteriores.

## Primer paso
Abre esta carpeta en el editor, lee `PROMPT-INICIAL.md` y copia su contenido en la IA. La aplicación se ejecutará en local y se entregará mediante Git; no habrá despliegue. Consulta [doc/git.md](doc/git.md).
