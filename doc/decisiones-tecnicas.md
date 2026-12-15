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

`npm audit` informa vulnerabilidades altas en `jsonwebtoken <=8.5.1`, dependencia de json-server-auth 2.1.0. No se actualiza porque la versión 2.1.0 es la exigida por el proyecto y npm no ofrece una corrección compatible.

## Decisiones posteriores
| ID | Decisión | Estado |
|---|---|---|
| D13 | Ejecución local y entrega mediante Git, sin despliegue | Confirmada por alumno |
| D14 | Ramas main/dev | Confirmada; dev actualizada desde main |
| D15 | Diseño fintech moderno, paleta oscura y lima | Propuesta visual pendiente de validar |
| D16 | Mobile First prioritario, barra inferior móvil y sidebar de escritorio | Confirmada por alumno |
