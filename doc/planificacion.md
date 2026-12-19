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
| 9 Pruebas | auditoría del enunciado, correcciones, dos listados, orden/paginación CRUD, matriz final y publicación; completada el 19/12/2026 |
| 10 Defensa | presentación, demostración, preguntas y modificación de práctica |
| 11 Despliegue | Pages + Render activos y documentados; HTTPS/CORS comprobados en vivo |

En fase 3 debe decidirse y comprobarse la configuración JWT antes de exponer datos; la interfaz de sesión se completa en fase 8. Si se usa API sin auth temporalmente, solo datos ficticios en local.

## Estado de fase 5
La fase 5 está publicada en `main` y `dev` mediante el commit `da1e622`. El workflow de Pages terminó correctamente y se verificó el CRUD publicado de categorías con una cuenta ficticia temporal, que se eliminó al terminar. Las categorías se cargan desde la API, se validan, se crean, editan y eliminan cuando están libres. El selector de movimientos se sincroniza con los cambios.

## Fase 6 — Listados y filtros
Publicada en `dev` y `main` mediante `29e4ff3` (`feat(listados): implementar filtros, ordenación y paginación`). El apartado consulta movimientos y categorías autenticados; búsqueda, tipo, categoría y fechas se combinan en parámetros de JSON Server, que ordena y pagina cinco filas. El resumen suma todas las coincidencias y utiliza `X-Total-Count` para contar resultados. Tras detectar un conflicto de caché entre módulos de distintas versiones, el commit `79d2913` versiona las URLs de los módulos afectados; Actions #8 y la comprobación en Pages con caché activa pasaron. Véase `doc/pruebas.md`.

## Estado de preparación de despliegue
Se mantiene el workflow de Pages. Render está activo; HTTPS, CORS desde Pages y el CRUD publicado se comprobaron en vivo. El servicio usa `PORT`, CORS y `JWT_SECRET`. Render Free no garantiza persistencia de `db.json`; solo se usan datos ficticios.

## Adelanto de fase 8
Por aprobación del alumno, la interfaz de autenticación de la fase 8 se adelantó antes de las fases 6 y 7. El commit `43e1c32` se publicó en `dev` y se incorporó a `main` mediante avance rápido; Pages terminó correctamente la ejecución #4 de Actions. Se probaron desde la interfaz publicada registro, login, logout, persistencia, rutas privadas, CRUD, aislamiento y responsive. La fase 6 también está publicada.

## Fase 7 — Dashboard dinámico
Implementada y publicada el 19/12/2026 en el commit `3b6a249`; se incorporó a `main` por avance rápido y GitHub Actions #10 terminó correctamente. Saldo, ingresos y gastos cubren el histórico completo; el gráfico comparativo cubre seis meses naturales, la distribución de gastos por categorías el mes actual y la lista los cinco movimientos más recientes. Pages y Render se comprobaron en vivo con cuentas ficticias y se eliminaron sus datos. No se cambió backend, modelo, JWT, dependencias ni workflow. Los resultados detallados están en `doc/pruebas.md`. La fase 9 se publicó posteriormente en `60b422a`; la fase 10 (defensa) no se ha iniciado.

## Fase 9 — Pruebas finales, revisión y correcciones (publicada)

Se conservó en [enunciado-profesor.md](enunciado-profesor.md) el enunciado original entregado por el alumno. La auditoría encontró que la pantalla CRUD de movimientos carecía de selector asc/desc y paginación, no mantenía página al borrar, faltaba una segunda vista independiente y el selector de categorías no era un módulo insertable compartido.

En los cambios locales se añadió orden/paginación a Movimientos, se mantiene la página tras borrar mientras siga existiendo y se retrocede si queda fuera de rango; se separaron el selector de categorías y el renderizador común de listados; se añadió la vista por categoría. El servidor ahora devuelve 409 para nombres de categoría duplicados (alta/edición) y para borrar categorías en uso, además de validar los campos del movimiento. El bloqueo del cliente se conserva para informar antes de enviar DELETE.

Publicada el 19/12/2026 mediante `60b422a` en `dev` y avance rápido a `main`. GitHub Actions #12 terminó correctamente. `npm test` pasó (3/3); `node --check` pasó en 16 archivos JavaScript; las pruebas locales y publicadas se documentan en P132–P149 de [pruebas.md](pruebas.md). Render respondió y las validaciones de integridad nuevas dieron sus códigos esperados. Se limpiaron todas las cuentas y datos ficticios de producción. No se modificaron dependencias, JWT, modelo, `pages.yml` ni `back/db.json`. La fase 10 (defensa) no se ha iniciado.

Las alternativas gratuitas de persistencia se compararon en [despliegue.md](despliegue.md). No se cambió la base de datos ni la arquitectura; cualquier migración requiere aprobación del alumno y compatibilidad con el enunciado.
