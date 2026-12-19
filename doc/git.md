# Control de versiones
Las fases 5, 8 y 6 se publicaron por avance rápido desde `dev` a `main`; la fase 6 se cerró en `29e4ff3` y el arreglo de caché se publicó en `79d2913`. GitHub Pages publica desde `main` y la API de Render está activa en `https://kartera-api.onrender.com`. No hacer commits, push ni merge sin autorización.

## Estado actual
El repositorio está inicializado con `main` y `dev`. Origin apunta a `https://github.com/vicenteayusodaw/Kartera.git`. Tras cerrar la fase 6, `main`, `dev`, `origin/main` y `origin/dev` están alineadas e incluyen el commit funcional `29e4ff3` y el arreglo `79d2913`. `main` publica `front/`; las ejecuciones #6 y #8 de GitHub Actions terminaron correctamente y Listados se comprobó desde Pages. El árbol de trabajo quedó limpio al cerrar la publicación.

Antes de inicializar, comprobar `git status` y que la carpeta no pertenezca a otro repositorio. Si es nueva y el alumno aprueba: `git init -b main`, `git add .`, `git commit -m "docs: preparar documentación inicial"`. Si se aprueba usar dev: `git switch -c dev`. No ejecutar si existen cambios ajenos o un repositorio ya configurado sin revisar primero.

Origin ya está configurado. No hacer push sin autorización. Revisar `git diff --staged` antes de cada commit. No publicar secretos, tokens, contraseñas reales, node_modules ni datos financieros reales. Mantener db.json de demostración con datos ficticios. Actualizar documentación y registrar pruebas reales en cada fase. GitHub Pages publica `front/` desde `main`.
