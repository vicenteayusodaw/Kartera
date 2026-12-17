# Control de versiones
El trabajo actual de fase 8 se realiza en `dev`. La fase 5 está publicada en `main` y `dev` mediante `da1e622`; GitHub Pages publica desde `main` y la API de Render está activa en `https://kartera-api.onrender.com`. Los cambios de fase 8 están sin commit ni push. No hacer commits, push ni merge sin autorización.

## Estado actual
El repositorio está inicializado con `main` y `dev`. Origin apunta a `https://github.com/vicenteayusodaw/Kartera.git`. `main` publica la interfaz desde `front/`; `dev` está alineada con el commit publicado `da1e622` y contiene cambios locales no confirmados de fase 8.

Antes de inicializar, comprobar `git status` y que la carpeta no pertenezca a otro repositorio. Si es nueva y el alumno aprueba: `git init -b main`, `git add .`, `git commit -m "docs: preparar documentación inicial"`. Si se aprueba usar dev: `git switch -c dev`. No ejecutar si existen cambios ajenos o un repositorio ya configurado sin revisar primero.

Origin ya está configurado. No hacer push sin autorización. Revisar `git diff --staged` antes de cada commit. No publicar secretos, tokens, contraseñas reales, node_modules ni datos financieros reales. Mantener db.json de demostración con datos ficticios. Actualizar documentación y registrar pruebas reales en cada fase. GitHub Pages publica `front/` desde `main`.
