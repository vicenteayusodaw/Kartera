# Modelo de datos y contrato previsto

## movimientos
| Campo | Tipo | Regla |
|---|---|---|
| id | entero | generado por JSON Server 0.17, pendiente de verificar |
| concepto | texto | obligatorio tras trim |
| importe | número | finito, mayor que cero, máximo dos decimales |
| tipo | texto | ingreso o gasto |
| fecha | texto ISO YYYY-MM-DD | fecha de calendario válida |
| categoriaId | entero | categoría existente |

## categorias
| Campo | Tipo | Regla |
|---|---|---|
| id | entero | generado por servidor |
| nombre | texto | obligatorio, único tras trim y comparación sin distinguir mayúsculas |
| descripcion | texto | opcional (propuesta) |

Relación 1:N: una categoría tiene cero o más movimientos; cada movimiento tiene una categoría. Impedir borrado desde cliente si existen movimientos asociados. JSON Server no garantiza integridad referencial como una BBDD relacional; no presentar esa comprobación como restricción de servidor.

## users (colección técnica necesaria para JWT)
Una cuenta ficticia. `id`, `email`, `password` (hash generado por json-server-auth). No es una tercera entidad de negocio ni requiere CRUD en interfaz. Crear la cuenta mediante registro de la API, nunca guardar contraseña real en texto plano. No se añade userId a movimientos inicialmente; cualquier cambio requiere aprobación.

## API prevista
Base http://localhost:3000. Para cada recurso `/movimientos` y `/categorias`: GET colección, GET /:id, POST colección, PUT /:id, DELETE /:id. JSON en cuerpos. En edición PUT enviar todos los campos editables. Respuestas esperadas 200/201 según operación, comprobar códigos reales; errores no 2xx deben mostrarse.

| Consulta | Ejemplo |
|---|---|
| Orden/página | `/movimientos?_sort=fecha&_order=asc&_page=1&_limit=5` |
| Búsqueda | `/movimientos?concepto_like=gasolina` |
| Categoría | `/movimientos?categoriaId=1` |
| Fechas | `/movimientos?fecha_gte=2026-12-01&fecha_lte=2026-12-31` |
| Login | `POST /login` con email y password |
| Alta técnica de cuenta | `POST /register` con email y password |

Codificar parámetros de búsqueda; comprobar tratamiento de expresiones regulares en `_like`. Paginación: comprobar cabecera `X-Total-Count` y acceso CORS; conservar página al borrar salvo que quede vacía y exista anterior. Filtros de fechas inclusivos; rechazar inicio posterior al fin. Listado de categorías mostrará suma de importes positivos (ingresos + gastos), no confundir con balance; definición pendiente de confirmar.

JWT: enviar `Authorization: Bearer <token>` en recursos protegidos. La guía docente indica expiración de una hora; comprobar en instalación real. Saldo = ingresos − gastos. Las gráficas se calculan sobre todos los movimientos, no solo una página. Todos los endpoints y respuestas están pendientes de pruebas reales.
