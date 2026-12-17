# Control de versiones
La fase 8 se cerró en `dev` y se publicó en `main` mediante `43e1c32`, después del commit de fase 5 `da1e622`. GitHub Pages publica desde `main` y la API de Render está activa en `https://kartera-api.onrender.com`. No hacer commits, push ni merge sin autorización.

## Estado actual
El repositorio está inicializado con `main` y `dev`. Origin apunta a `https://github.com/vicenteayusodaw/Kartera.git`. `main`, `dev`, `origin/main` y `origin/dev` se mantienen alineadas; el commit de autenticación `43e1c32` está publicado. `main` publica `front/`; la ejecución #4 de GitHub Actions terminó correctamente y la autenticación visual se probó desde Pages. El árbol de trabajo quedó limpio al cerrar la publicación.

Antes de inicializar, comprobar `git status` y que la carpeta no pertenezca a otro repositorio. Si es nueva y el alumno aprueba: `git init -b main`, `git add .`, `git commit -m "docs: preparar documentación inicial"`. Si se aprueba usar dev: `git switch -c dev`. No ejecutar si existen cambios ajenos o un repositorio ya configurado sin revisar primero.

Origin ya está configurado. No hacer push sin autorización. Revisar `git diff --staged` antes de cada commit. No publicar secretos, tokens, contraseñas reales, node_modules ni datos financieros reales. Mantener db.json de demostración con datos ficticios. Actualizar documentación y registrar pruebas reales en cada fase. GitHub Pages publica `front/` desde `main`.
