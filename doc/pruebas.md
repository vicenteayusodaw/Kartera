# Plan de pruebas
Las pruebas de API y CRUD siguen pendientes. La interfaz de fase 2 ya tiene comprobaciones observadas en navegador y servidor local.

| ID | Prueba | Precondiciones | Pasos | Esperado | Obtenido | Estado |
|---|---|---|---|---|---|---|
| P01 | Alta válida | Sesión y categoría existente | Crear gasto de 35,50 | Aparece y persiste | No ejecutada | Pendiente |
| P02 | Alta inválida | Formulario abierto | Probar vacío, espacios, importe cero/negativo, fecha inválida, tipo/categoría inválidos | Errores por campo; no POST | No ejecutada | Pendiente |
| P03 | Edición | Movimiento existente | Cambiar concepto e importe | PUT y datos actualizados | No ejecutada | Pendiente |
| P04 | Persistencia | Alta realizada | Recargar y reiniciar servidor | Registro sigue presente | No ejecutada | Pendiente |
| P05 | Borrado confirmado | Registro existente | Aceptar borrado | DELETE y refresco | No ejecutada | Pendiente |
| P06 | Borrado cancelado | Registro existente | Cancelar confirmación | Sin DELETE | No ejecutada | Pendiente |
| P07 | Búsqueda positiva | Datos con gasolina | Buscar gasolina | Coincidencias | No ejecutada | Pendiente |
| P08 | Búsqueda vacía | Datos de prueba | Buscar texto inexistente | Mensaje sin resultados | No ejecutada | Pendiente |
| P09 | Orden | Fechas distintas | Cambiar asc/desc | Orden correcto | No ejecutada | Pendiente |
| P10 | Paginación | Más de 5 registros | Avanzar y volver | 5 por página salvo última | No ejecutada | Pendiente |
| P11 | Borrado en página | Página 2 con varios registros | Borrar uno | Conserva página 2 | No ejecutada | Pendiente |
| P12 | Última página vacía | Página 2 con un registro | Borrar último | Retrocede a página 1 | No ejecutada | Pendiente |
| P13 | Fechas | Movimientos en límites | Buscar rango inclusivo y rango invertido | Incluye límites; rechaza invertido | No ejecutada | Pendiente |
| P14 | Categorías | Varias categorías | Seleccionar una | Solo sus movimientos y totales | No ejecutada | Pendiente |
| P15 | Relación | Categoría existente | Crear movimiento y abrir selector en otra página | Relación y selector correctos | No ejecutada | Pendiente |
| P16 | Categoría en uso | Movimiento asociado | Intentar borrar categoría | Bloqueo sin DELETE | No ejecutada | Pendiente |
| P17 | CRUD categorías | Sesión iniciada | Crear, editar, borrar libre; intentar duplicado | CRUD correcto y duplicado rechazado | No ejecutada | Pendiente |
| P18 | Red | API disponible | Detener API y consultar | Mensaje de error, sin éxito falso | No ejecutada | Pendiente |
| P19 | HTTP | API activa | Consultar recurso inexistente | Gestiona 404 | No ejecutada | Pendiente |
| P20 | Login | Cuenta ficticia creada | Probar clave errónea y válida | Error y acceso con token válido | No ejecutada | Pendiente |
| P21 | Permisos | API JWT activa | GET/POST/PUT/DELETE sin token y con token válido | Sin token denegado; con token autorizado según reglas | No ejecutada | Pendiente |
| P22 | Expiración | Token expirado | Consultar recurso | Denegación y retorno a login | No ejecutada | Pendiente |
| P23 | Logout | Sesión iniciada | Cerrar y volver atrás | Token eliminado; interfaz vuelve a inicio público | No ejecutada | Pendiente |
| P24 | Responsive | Interfaz disponible | Probar 375/768/1440 px | Menú y contenido utilizables | No ejecutada | Pendiente |
| P25 | Dashboard | Datos conocidos | Añadir, editar y borrar; probar sin datos | Totales y barras correctos sin división por cero | No ejecutada | Pendiente |

## Comprobaciones de fase 2

| ID | Prueba | Resultado observado | Estado |
|---|---|---|---|
| P26 | Responsive móvil | 320, 375, 390, 414 y 768 px mantienen navegación inferior y no producen desbordamiento | Superada |
| P27 | Responsive escritorio | 1024 y 1440 px muestran menú lateral y no producen desbordamiento | Superada |
| P28 | Workspace | Inicio, Movimientos, Listados, Más y Categorías cargan por jQuery `.load()` | Superada |
| P29 | Modal móvil | En 320 px ocupa 320 x 900 px y usa `modal-fullscreen-sm-down` | Superada |
| P30 | Acceso desde Más | Categorías es accesible y Cerrar sesión aparece deshabilitado hasta fase 8 | Superada |
| P31 | Sintaxis JavaScript | `app.js` y `karteraApp.mjs` pasan `node --check` | Superada |
| P32 | Servidor local | `index.html` y `paginas/inicio.html` responden 200 en el servidor local | Superada |

## Comprobaciones de fase 3

| ID | Prueba | Resultado observado | Estado |
|---|---|---|---|
| P33 | Permiso público | GET `/movimientos` sin token responde 401 con `Missing authorization header` | Superada |
| P34 | Login | Cuenta ficticia válida responde 200 y devuelve accessToken | Superada |
| P35 | CRUD movimientos | POST 201, PUT 200 y DELETE 200; el registro temporal queda eliminado | Superada |
| P36 | CRUD categorías | POST 201, PUT 200 y DELETE 200; el registro temporal queda eliminado | Superada |
| P37 | Consultas | Orden/paginación, categoría, rango de fechas y búsqueda responden 200; `X-Total-Count` es 5 | Superada |
| P38 | CORS | GET con Origin `http://127.0.0.1:5500` devuelve el origen permitido y credenciales | Superada |
| P39 | Token inválido | GET con `Bearer token-invalido` responde 401 con `jwt malformed` | Superada |
| P40 | Librería HTTP | `http.mjs` obtiene 5 movimientos con token válido mediante Fetch | Superada |
| P41 | Sintaxis JS | Los módulos nuevos pasan `node --check` | Superada |
| P42 | Auditoría npm | `npm audit` informa 2 vulnerabilidades de jsonwebtoken mediante json-server-auth 2.1.0; no hay corrección compatible | Observada |

## Comprobaciones de fase 4

| ID | Prueba | Resultado observado | Estado |
|---|---|---|---|
| P01 | Alta válida | POST 201; el movimiento aparece en móvil y tabla | Superada |
| P02 | Alta inválida | Concepto vacío, importe cero, tipo/fecha/categoría vacíos muestran errores; no hay POST | Superada |
| P03 | Edición | PUT 200; el concepto actualizado aparece en la lista | Superada |
| P04 | Persistencia | Tras recargar, el movimiento creado sigue visible | Superada |
| P05 | Borrado confirmado | DELETE 200; la lista vuelve a 5 movimientos | Superada |
| P06 | Borrado cancelado | Cancelar el diálogo conserva el movimiento | Superada |
| P18 | Red | API detenida muestra `No se pudo conectar con la API.` | Superada |
| P19 | HTTP | Recurso inexistente responde 404; la respuesta se gestiona como error | Superada |
| P21 | Permisos | Token inválido responde 401 y muestra `jwt malformed` | Superada |
| P24 | Responsive | 390 px mantiene lista móvil y navegación inferior; 1440 px mantiene tabla y sidebar sin desbordamiento | Superada |

La comprobación visual se realizó en navegador con 390 px y 1440 px. No se afirma compatibilidad con otros navegadores ni pruebas de accesibilidad completas.
