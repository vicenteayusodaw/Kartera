# Decisiones técnicas

| ID | Decisión | Estado |
|---|---|---|
| D01 | JWT mediante json-server-auth | Confirmada por alumno |
| D02 | Bootstrap 5.3 y jQuery 3.7.1 | Confirmada por alumno |
| D03 | Gráficas HTML/CSS sin Chart.js | Confirmada por alumno |
| D04 | Una cuenta de demostración | Confirmada por alumno |
| D05 | Workspace con jQuery .load() | Confirmada por alumno |
| D06 | JSON Server 0.17.4, auth 2.1.0 | Confirmada e instalada |
| D07 | front/back/doc, módulos por responsabilidad | Propuesta de adaptación |
| D08 | 5 registros, orden fecha ascendente | Propuesta según referencia |
| D09 | Guardar token provisional en sessionStorage | Confirmada para fase 4; limpieza y login visual quedan para fase 8 |
| D10 | Permisos JWT de movimientos/categorías y registro de cuenta | Confirmada: 660 para movimientos/categorías y 600 para users |
| D11 | OpenCode o IA de VS Code | Pendiente del profesor |
| D12 | Servir front con Live Server y API en 3000 | Confirmada en pruebas locales |

## Configuración JWT aplicada
La referencia docente se revisó sin modificar sus archivos protegidos. Kartera añade su propio `back/routes.json`: `660` para movimientos/categorías y `600` para users. Se comprobó acceso sin token (401), con token válido (200) y con token inválido (401). El permiso `660` autoriza a usuarios autenticados a leer/escribir ambos recursos, pero no aporta aislamiento por usuario.

La inspección de JSON Server Auth 2.1.0 confirmó que no lee una clave JWT de entorno y que su dependencia declara `jsonwebtoken` 8.5.1. Para conservar las versiones docentes del servidor y autenticación, se aprobó un parche versionado con `patch-package` que exige `JWT_SECRET`, junto con un override de `jsonwebtoken` a 9.0.3. La instalación limpia y las pruebas de integración pasaron; `npm audit` no reporta vulnerabilidades. El despliegue real sigue pendiente de autorización y de verificar el hostname HTTPS asignado.

## Decisiones posteriores
| ID | Decisión | Estado |
|---|---|---|
| D13 | Ejecución local, Pages y preparación Render | Confirmada; preparación segura completada, servicio aún no creado |
| D14 | Ramas main/dev | Confirmada; dev actualizada desde main |
| D15 | Diseño fintech moderno, paleta oscura y lima | Propuesta visual pendiente de validar |
| D16 | Mobile First prioritario, barra inferior móvil y sidebar de escritorio | Confirmada por alumno |
| D17 | Aislar movimientos y categorías por propietario en el servidor | Confirmada; `server.js` asigna/valida `userId`, filtra colecciones y comprueba las relaciones |
| D18 | Preparar JSON Server Auth 2.1.0 para Render | Aprobada: `patch-package` obtiene la clave de `JWT_SECRET`, override a `jsonwebtoken` 9.0.3, pruebas superadas; el servicio no se ha creado |
