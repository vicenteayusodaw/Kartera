# Plan de pruebas
Todas pendientes: no existe aplicación ni API instalada. Registrar resultados observados, no inferidos.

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
