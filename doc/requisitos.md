# Requisitos y evaluación
Fuente: enunciado original facilitado por el alumno y conservado en [enunciado-profesor.md](enunciado-profesor.md). La puntuación de Gestión de objetos (3 puntos) no coincide con la suma de sus subapartados (5); se conserva sin recalcularla y queda pendiente de aclaración docente.

| Requisito | Implementación comprobada | Estado |
|---|---|---|
| Entidad con id, texto y número (0,5) | Movimientos: id, concepto, importe, tipo, fecha y categoría | Cumplido |
| Menú de aplicación (5, según encabezado) | Navegación móvil y menú lateral con acceso a las vistas | Cumplido |
| Consulta sin filtro, orden asc/desc y paginación (1,5) | Movimientos muestra toda la colección paginada; fecha ascendente por defecto y selector descendente | Cumplido en pruebas locales |
| Creación en diálogo (2) | Modal Bootstrap reutilizado | Cumplido |
| Modificación en diálogo (1) | El mismo modal se prepara para editar | Cumplido |
| Borrado confirmado y misma página (0,5) | Se confirma, recarga la página actual y retrocede si queda vacía | Cumplido en pruebas locales |
| Dos listados adicionales (2) | Listado por fecha/filtros y vista independiente por categoría | Cumplido en pruebas locales |
| Cerrar sesión (0,5) | Elimina la sesión y vuelve a login | Cumplido en fase 8 |
| Componente visual reutilizable (1,5) | Selector de categorías cargado desde API, usado en movimientos y listados | Cumplido en pruebas locales |
| Validación JavaScript | Errores por campo; el servidor también valida las reglas de dominio | Cumplido |
| Código ordenado y documentado (0,5) | Módulos separados, nombres en español y documentación actualizada | En revisión; defensa pendiente |
| Defensa individual obligatoria | Requiere explicación y modificación en directo por el alumno | Pendiente |
| CRUD categorías, filtros, dashboard y gráficas | Alcance acordado adicional al enunciado | Implementado en fases anteriores |
| JWT, responsive, documentación y pruebas | Alcance acordado del proyecto | Ver matriz de [pruebas.md](pruebas.md) |

Las fases 1–9 están publicadas. La fase 9 se publicó mediante `60b422a` en `dev` y `main`; GitHub Actions #12 terminó correctamente. Los requisitos y las pruebas locales/publicadas están registrados como P132–P149 en [pruebas.md](pruebas.md). Se eliminaron los datos ficticios temporales de Pages/Render. La fase 10 (defensa) no se ha iniciado.
