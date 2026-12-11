# Decisiones técnicas

| ID | Decisión | Estado |
|---|---|---|
| D01 | JWT mediante json-server-auth | Confirmada por alumno |
| D02 | Bootstrap 5.3 y jQuery 3.7.1 | Confirmada por alumno |
| D03 | Gráficas HTML/CSS sin Chart.js | Confirmada por alumno |
| D04 | Una cuenta de demostración | Confirmada por alumno |
| D05 | Workspace con jQuery .load() | Confirmada por alumno |
| D06 | JSON Server 0.17.4, auth 2.1.0 de referencia | Base propuesta, instalación pendiente |
| D07 | front/back/doc, módulos por responsabilidad | Propuesta de adaptación |
| D08 | 5 registros, orden fecha ascendente | Propuesta según referencia |
| D09 | Guardar token en sessionStorage y limpiar al cerrar o expirar | Propuesta pendiente |
| D10 | Permisos JWT de movimientos/categorías y registro de cuenta | Pendiente de autorización docente |
| D11 | OpenCode o IA de VS Code | Pendiente del profesor |
| D12 | Servir front con Live Server y API en 3000 | Propuesta pendiente de prueba |

## Conflicto importante
El Agents.md docente indica no modificar routes.json ni scripts del backend. El routes.json de referencia solo protege users, contactos, telefonos y correos. No basta para Kartera. Proponer una configuración propia autorizada, sin alterar el original. Para una sola cuenta se puede evaluar permiso 660 para ambos recursos (usuarios autenticados), verificando acceso sin token, con token y expirado. No implica aislamiento entre usuarios: si se exige, habrá que diseñar propiedad y permisos por usuario. El registro por API y su disponibilidad deben revisarse; no afirmar que la API es privada hasta probarlo. No iniciar la configuración JWT sin resolver esta decisión.

## Decisiones posteriores
| ID | Decisión | Estado |
|---|---|---|
| D13 | Ejecución local y entrega mediante Git, sin despliegue | Confirmada por alumno |
| D14 | Ramas main/dev | Propuesta pendiente de confirmación |
| D15 | Diseño fintech moderno, paleta oscura y lima | Propuesta visual pendiente de validar |
| D16 | Mobile First prioritario, barra inferior móvil y sidebar de escritorio | Confirmada por alumno |
