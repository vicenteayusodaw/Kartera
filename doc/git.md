# Control de versiones
Entrega mediante Git, ejecución local, sin despliegue. Plataforma y URL remota pendientes de confirmar. Propuesta: main estable y dev para desarrollo; no es requisito docente confirmado.

## Estado actual
El repositorio local está inicializado en la rama `main`. Se ha creado la rama `dev` para la fase 2 Mobile First. No existe remoto configurado.

Antes de inicializar, comprobar `git status` y que la carpeta no pertenezca a otro repositorio. Si es nueva y el alumno aprueba: `git init -b main`, `git add .`, `git commit -m "docs: preparar documentación inicial"`. Si se aprueba usar dev: `git switch -c dev`. No ejecutar si existen cambios ajenos o un repositorio ya configurado sin revisar primero.

Cuando el alumno cree un repositorio remoto vacío y facilite su URL, comprobar `git remote -v`, configurar origin si procede y subir las ramas autorizadas. No inventar URL, credenciales ni historial. Revisar `git diff --staged` antes de cada commit. No publicar secretos, tokens, contraseñas reales, node_modules ni datos financieros reales. Mantener db.json de demostración con datos ficticios. Actualizar documentación y registrar pruebas reales en cada fase. No configurar CI de despliegue.
