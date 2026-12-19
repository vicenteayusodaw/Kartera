# Requisitos y evaluación
Fuente: enunciado facilitado por el alumno en el chat. La puntuación de gestión (3 puntos) no coincide con la suma de sus subapartados (5); no se recalcula la nota sin aclaración docente.

| Requisito | Solución prevista | Prioridad |
|---|---|---|
| Entidad con id, texto y número (0,5) | movimientos: id, concepto, importe | Docente |
| Menú de aplicación (5, según encabezado) | lateral con acceso a secciones | Docente |
| Consulta sin filtro, orden asc/desc, paginación (1,5) | fecha ascendente por defecto, 5 registros | Docente |
| Creación en diálogo (2) | modal Bootstrap | Docente |
| Modificación en diálogo (1) | modal Bootstrap reutilizado | Docente |
| Borrado confirmado y misma página (0,5) | refrescar datos; retroceder si queda vacía | Docente |
| Dos listados (2) | fechas y categorías | Docente |
| Cerrar sesión (0,5) | eliminar token y volver a inicio público | Docente |
| Componente visual reutilizable (1,5) | selector de categorías | Docente |
| Validación JS | mensajes por campo | Docente |
| Código ordenado y documentado (0,5) | módulos, comentarios y doc | Docente |
| Defensa individual | explicación y modificación en directo | Docente |
| CRUD categorías, búsqueda, dashboard, gráficas, logo, avisos | alcance funcional acordado por alumno | Complementario al enunciado |
| JWT, responsive, documentación y pruebas | alcance acordado | Proyecto |

La fase 2 de interfaz está implementada. La fase 3 preparó la API, permisos JWT y servicios Fetch. Las fases 4 y 5 implementaron los CRUD visuales de movimientos y categorías. La autenticación visual de fase 8 se adelantó y publicó antes de las fases 6 y 7. La fase 6 conectó Listados a la API con filtros combinables, orden, paginación y totales. La fase 7 implementa el dashboard dinámico y está comprobada en local en `dev`, sin publicar. Los indicadores principales usan el histórico completo; la gráfica comparativa usa los seis meses naturales más recientes, la distribución por categoría el mes actual y la lista los cinco movimientos más recientes. La nota final y la guía específica de defensa quedan por confirmar.
