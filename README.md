# Kartera
**Tu dinero, tus cuentas, tu control.**

Vicente Ayuso Pino · 2.º DAW · DWEC

Aplicación educativa de finanzas personales para registrar ingresos y gastos y consultar su balance. No conecta con bancos ni gestiona dinero real.

## Estado de desarrollo — fase 7 (19/12/2026)
Las fases 1–6 y la fase 8 (autenticación visual) están terminadas y publicadas. El dashboard dinámico de la fase 7 está implementado y comprobado localmente en `dev`, pero todavía no se ha hecho commit ni publicado. El saldo disponible, los ingresos y los gastos resumen todo el histórico del usuario; las gráficas y los últimos movimientos conservan sus periodos indicados en pantalla.

El repositorio tiene origin configurado en GitHub. GitHub Pages publica `front/` desde `main`.

## Despliegue
GitHub Pages y la API de Render están activos en la versión publicada anterior al dashboard. La API responde en `https://kartera-api.onrender.com`; consulta [doc/despliegue.md](doc/despliegue.md) para las comprobaciones y limitaciones. La versión de la fase 7 sigue solo en el árbol de trabajo de `dev`.

Render Free no garantiza persistencia de `db.json`: sus datos ficticios pueden perderse al reiniciar, suspender o volver a desplegar el servicio. No usar datos financieros reales.

## Tecnologías acordadas
HTML, CSS, Bootstrap 5.3, jQuery 3.7.1, JavaScript ES modules, Fetch, JSON Server 0.17.4 y JSON Server Auth 2.1.0 como referencia de clase. Gráficas HTML/CSS. JWT con un usuario de demostración. Navegación mediante workspace.

## Cómo continuar
Leer [AGENTS.md](AGENTS.md) y [doc/README.md](doc/README.md). Para iniciar la API local, consultar [back/LEEME-JWT.md](back/LEEME-JWT.md). La fase 9 no se ha iniciado.

## Primer paso
Abre esta carpeta en el editor, lee `PROMPT-INICIAL.md` y copia su contenido en la IA. El trabajo actual se mantiene en `dev`; no se harán commits ni push sin autorización. Consulta [doc/git.md](doc/git.md).
