# Registro de cambios
| Fecha | Versión | Cambio | Verificación |
|---|---|---|---|
| 10/12/2026 | 0.1.0 | Documentación inicial y decisiones confirmadas; revisión de archivos docentes | Revisión documental; sin pruebas de aplicación |

Futuros cambios: indicar archivos afectados, motivo, pruebas ejecutadas y commit real si existe.

## 11/12/2026 — 0.1.1
Actualización de diseño, reglas Git, prompt inicial y copia de referencia docente. Repositorio local inicializado en `main` y commit inicial de documentación creado con esta actualización. Sin código ni pruebas funcionales.

## 11/12/2026 — 0.2.0
Creada la fase 2 Mobile First en la rama `dev`: shell responsive, navegación por workspace, páginas de demostración, logo SVG, modal visual y estilos móvil/escritorio. Actualizadas arquitectura, estructura, diseño, planificación y pruebas. Validaciones realizadas en navegador para 320, 375, 390, 414, 768, 1024 y 1440 px. Sin API, CRUD, persistencia ni autenticación.

## 15/12/2026 — 0.3.0
Preparada la rama `dev` desde `main`. Creada la infraestructura de API en `back/` con JSON Server 0.17.4, JSON Server Auth 2.1.0, `db.json`, permisos JWT y datos ficticios. Añadidos `environment.js`, `http.mjs` y servicios Fetch separados sin conectar la interfaz. Probados login/register, permisos, CRUD, consultas, CORS y sintaxis. `npm audit` observa vulnerabilidades de jsonwebtoken sin corrección compatible para la versión exigida.

## 15/12/2026 — 0.4.0
Implementado el CRUD visual de movimientos en `dev`. La página carga movimientos y categorías reales, reutiliza el modal, valida campos, confirma borrados y actualiza la lista. Se añadió una autenticación provisional mediante `sessionStorage` sin credenciales ni tokens en el código. Probados alta, edición, borrado, cancelación, persistencia, validación, 401, 404, error de red y responsive.
