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
| nombre | texto | obligatorio; el formulario lo compara tras trim y sin distinguir mayúsculas |
| descripcion | texto | opcional (propuesta) |
| userId | entero | propietario; asignado en servidor desde el JWT |

Relación 1:N: una categoría tiene cero o más movimientos; cada movimiento tiene una categoría. El cliente impide borrar una categoría si existen movimientos asociados. JSON Server no garantiza integridad referencial como una BBDD relacional; esta comprobación no es una restricción del servidor. De forma similar, la detección de nombres duplicados se realiza en el formulario y no es una restricción única de la API.

## users (colección técnica necesaria para JWT)
Colección de cuentas de usuario, con `id`, `email` y `password` (hash generado por json-server-auth). No es una tercera entidad de negocio ni requiere CRUD en interfaz. El registro público crea una cuenta mediante `POST /register`; `db.json` conserva el hash, no la contraseña en texto plano.

## API implementada
Base local `http://localhost:3000`; en Pages se usa el endpoint HTTPS de Render. Para cada recurso `/movimientos` y `/categorias`: GET colección, GET /:id, POST colección, PUT /:id, DELETE /:id. JSON en cuerpos. En edición PUT enviar todos los campos editables. Los códigos reales comprobados fueron GET 200, POST 201, PUT 200 y DELETE 200; errores no 2xx deben mostrarse.

| Consulta | Ejemplo |
|---|---|
| Orden/página | `/movimientos?_sort=fecha&_order=asc&_page=1&_limit=5` |
| Búsqueda | `/movimientos?concepto_like=gasolina` |
| Categoría | `/movimientos?categoriaId=1` |
| Fechas | `/movimientos?fecha_gte=2026-12-01&fecha_lte=2026-12-31` |
| Login | `POST /login` con email y password |
| Registro | `POST /register` con email y password |
| Perfil autenticado | `GET /users/:id` con JWT del usuario |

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
- En fase 8, login y registro guardan automáticamente el JWT bajo `karteraToken` en `sessionStorage`; se guarda además el ID/email para volver a consultar el perfil al recargar. La contraseña nunca se guarda en el navegador.
- El cliente valida el perfil mediante `GET /users/:id` y bloquea sus vistas privadas si no hay sesión válida. La API mantiene la autoridad de autorización y aislamiento.

## Preparación de aislamiento y despliegue

- Los registros ficticios existentes pertenecen al usuario de demostración con `id: 1`.
- Los registros nuevos reciben `userId` en servidor; el valor enviado por el cliente no se acepta como propietario.
- Las colecciones filtran por usuario autenticado; lecturas individuales, ediciones y borrados comprueban propiedad.
- Se rechazan movimientos asociados a categorías de otra cuenta y se bloquean `_embed`, `_expand` y `/db`.
- La API desplegada en `https://kartera-api.onrender.com` usa `JWT_SECRET` mediante un parche reproducible y fija `jsonwebtoken` 9.0.3 con override, manteniendo JSON Server 0.17.4 y JSON Server Auth 2.1.0. El arranque de producción exige una clave de 64 caracteres hexadecimales. El endpoint, CORS desde Pages y el aislamiento entre cuentas se comprobaron el 17/12/2026; véase [doc/despliegue.md](despliegue.md) para estado y límites.

## Estado de CRUD de fase 5

- La página de categorías obtiene la colección con `GET /categorias`.
- POST crea categorías y PUT reemplaza nombre y descripción.
- DELETE solo se ejecuta después de comprobar `GET /movimientos?categoriaId=<id>`.
- Si existen movimientos asociados, el borrado se bloquea y se muestra un mensaje explicativo.
- Después de crear, editar o borrar se recarga la lista y se sincroniza el selector de movimientos.
- La comprobación de uso es de cliente; JSON Server no garantiza integridad referencial.
