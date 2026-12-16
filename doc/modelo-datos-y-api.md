# Modelo de datos y contrato previsto

## movimientos
| Campo | Tipo | Regla |
|---|---|---|
| id | entero | generado por JSON Server 0.17 y comprobado |
| concepto | texto | obligatorio tras trim |
| importe | número | finito, mayor que cero, máximo dos decimales |
| tipo | texto | ingreso o gasto |
| fecha | texto ISO YYYY-MM-DD | fecha de calendario válida |
| categoriaId | entero | categoría existente |
| userId | entero | propietario; asignado en servidor desde el JWT |

## categorias
| Campo | Tipo | Regla |
|---|---|---|
| id | entero | generado por servidor |
| nombre | texto | obligatorio, único tras trim y comparación sin distinguir mayúsculas |
| descripcion | texto | opcional (propuesta) |
| userId | entero | propietario; asignado en servidor desde el JWT |

Relación 1:N: una categoría tiene cero o más movimientos; cada movimiento tiene una categoría. Impedir borrado desde cliente si existen movimientos asociados. JSON Server no garantiza integridad referencial como una BBDD relacional; no presentar esa comprobación como restricción de servidor.

## users (colección técnica necesaria para JWT)
Una cuenta ficticia. `id`, `email`, `password` (hash generado por json-server-auth). No es una tercera entidad de negocio ni requiere CRUD en interfaz. La cuenta de demostración se creó mediante `POST /register`; `db.json` conserva el hash, no la contraseña en texto plano.

## API implementada
Base local `http://localhost:3000`; en Pages se usa el endpoint HTTPS de Render. Para cada recurso `/movimientos` y `/categorias`: GET colección, GET /:id, POST colección, PUT /:id, DELETE /:id. JSON en cuerpos. En edición PUT enviar todos los campos editables. Los códigos reales comprobados fueron GET 200, POST 201, PUT 200 y DELETE 200; errores no 2xx deben mostrarse.

| Consulta | Ejemplo |
|---|---|
| Orden/página | `/movimientos?_sort=fecha&_order=asc&_page=1&_limit=5` |
| Búsqueda | `/movimientos?concepto_like=gasolina` |
| Categoría | `/movimientos?categoriaId=1` |
| Fechas | `/movimientos?fecha_gte=2026-12-01&fecha_lte=2026-12-31` |
| Login | `POST /login` con email y password |
| Alta técnica de cuenta | `POST /register` con email y password |

Codificar parámetros de búsqueda; comprobar tratamiento de expresiones regulares en `_like`. Paginación: comprobar cabecera `X-Total-Count` y acceso CORS; conservar página al borrar salvo que quede vacía y exista anterior. Filtros de fechas inclusivos; rechazar inicio posterior al fin. Listado de categorías mostrará suma de importes positivos (ingresos + gastos), no confundir con balance; definición pendiente de confirmar.

JWT: enviar `Authorization: Bearer <token>` en recursos protegidos. La instalación real emitió tokens con una hora de expiración. `server.js` confina cada consulta y operación al propietario; el servidor asigna el `userId` y valida que la categoría asociada sea del mismo usuario. Saldo = ingresos − gastos. Las gráficas se calculan sobre todos los movimientos, no solo una página.

## Estado de pruebas de fase 3

- GET, POST, PUT y DELETE de movimientos y categorías: comprobados.
- Login y registro: comprobados.
- Acceso sin token: 401; token válido: 200; token inválido: 401.
- Orden, paginación, filtro por categoría, rango de fechas y búsqueda: comprobados.
- `X-Total-Count` y CORS para el origen de Live Server: comprobados.
- Persistencia de datos y hash de usuario: comprobados en `db.json`.

## Estado de CRUD de fase 4

- La página de movimientos obtiene la colección con `_sort=fecha&_order=asc`.
- El modal reutiliza el selector de categorías cargado desde `/categorias`.
- POST crea movimientos, PUT reemplaza todos los campos editables y DELETE elimina el registro.
- Tras crear, editar o borrar se recarga la colección desde la API.
- El token se obtiene manualmente y se guarda en `sessionStorage` bajo `karteraToken`.
- No se añadió `userId` ni se modificó el modelo de datos.
