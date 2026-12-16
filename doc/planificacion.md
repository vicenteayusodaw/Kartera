# Plan de desarrollo
Cada fase requiere plan, aprobación, implementación, explicación, pruebas y actualización documental antes de pasar a la siguiente.

| Fase | Entregable / criterio de cierre |
|---|---|
| 1 Análisis | documentos contrastados, decisiones pendientes resueltas |
| 2 Diseño | interfaz Mobile First, logo, navegación workspace y responsive comprobada |
| 3 API | instalación real, datos ficticios, endpoints y servicios comprobados |
| 4 Movimientos | CRUD, validación, orden, búsqueda y paginación comprobados |
| 5 Categorías | CRUD, selector reutilizable, bloqueo de borrado en uso |
| 6 Listados | fechas y categorías, totales correctos |
| 7 Dashboard | indicadores, gráficas CSS y últimos movimientos dinámicos |
| 8 Sesión | JWT, permisos de API, login/logout y expiración comprobados |
| 9 Pruebas | matriz ejecutada, errores corregidos, responsive y documentación final |
| 10 Defensa | presentación, demostración, preguntas y modificación de práctica |
| 11 Despliegue | Pages + Render documentados; JWT corregido y probado, creación del servicio y validación HTTPS pendiente de autorización |

En fase 3 debe decidirse y comprobarse la configuración JWT antes de exponer datos; la interfaz de sesión se completa en fase 8. Si se usa API sin auth temporalmente, solo datos ficticios en local.

## Estado de fase 4
La rama `dev` contiene la API de fase 3 y el CRUD visual de movimientos. Se cargan movimientos y categorías reales, se valida el formulario y se realizan POST, PUT y DELETE. El token provisional se guarda manualmente en `sessionStorage`. No se implementaron CRUD de categorías, filtros avanzados, dashboard ni login visual.
