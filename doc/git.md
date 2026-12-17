# Control de versiones
El trabajo actual se realiza en `dev`. GitHub Pages publica desde `main` y la API de Render está activa en `https://kartera-api.onrender.com`. Los cambios locales de fase 5 no se han publicado. No hacer commits ni push sin autorización.

## Estado actual
El repositorio está inicializado con `main` y `dev`. Origin apunta a `https://github.com/vicenteayusodaw/Kartera.git`. `main` contiene la fase 2 y el workflow de GitHub Pages; `dev` se actualizó desde `main` para iniciar la fase 3.

Antes de inicializar, comprobar `git status` y que la carpeta no pertenezca a otro repositorio. Si es nueva y el alumno aprueba: `git init -b main`, `git add .`, `git commit -m "docs: preparar documentación inicial"`. Si se aprueba usar dev: `git switch -c dev`. No ejecutar si existen cambios ajenos o un repositorio ya configurado sin revisar primero.

Origin ya está configurado. No hacer push sin autorización. Revisar `git diff --staged` antes de cada commit. No publicar secretos, tokens, contraseñas reales, node_modules ni datos financieros reales. Mantener db.json de demostración con datos ficticios. Actualizar documentación y registrar pruebas reales en cada fase. GitHub Pages publica `front/` desde `main`.
