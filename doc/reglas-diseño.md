# Reglas de diseño — nueva propuesta fintech
El profesor ha solicitado modernizar el diseño anterior. Esta dirección visual es una propuesta para validar con un mockup antes de programar.

## Identidad visual
- Fondo #F5F6F4, tarjetas #FFFFFF, texto principal #111C17, acento lima #C6F578, texto secundario #65736B. Usar texto oscuro sobre lima.
- Menú lateral blanco con iconos sencillos y estado activo visible. Tarjeta de saldo verde casi negro. Tipografía de sistema, importes destacados, espacios generosos y bordes suaves. Evitar degradados, sombras intensas y decoración excesiva.
- Logo propio de Kartera en SVG, pendiente de crear. Eslogan: Tu dinero, tus cuentas, tu control.

## Pantallas
- Dashboard: saldo, ingresos, gastos, número de movimientos, acceso rápido al alta, gráfica de ingresos frente a gastos, distribución por categoría y últimos movimientos. En la versión funcional todo procede de la API.
- Movimientos: búsqueda, orden, tabla clara, acciones, paginador y modales de alta/edición/consulta.
- Categorías: tabla y modales; listado por fechas y por categorías con filtros y totales. Login sencillo y coherente con la marca.
- Gráficas HTML/CSS con porcentajes calculados en JavaScript; etiquetas y cantidades visibles, estado vacío si no hay datos. No usar Chart.js.

## Responsive y accesibilidad
Bootstrap 5.3, mobile-first: grid, offcanvas, table-responsive, modales y formularios. En móvil apilar tarjetas, mantener acciones accesibles y evitar desbordamiento de la página. Probar 375, 768 y 1440 px, teclado, contraste y etiquetas. No depender solo del color para distinguir ingresos y gastos.
No se ha creado ni probado todavía ningún diseño. Presentar bocetos de ordenador y móvil y solicitar aprobación antes de implementarlo.

## Bocetos documentales para aprobación
Los bocetos siguientes muestran la estructura, no el código final. Se deben validar antes de crear HTML o CSS.

### Escritorio
```text
+------------------------------------------------------------------------------+
| LOGO KARTERA  |  Encabezado de sección             Usuario / Cerrar sesión |
+---------------+--------------------------------------------------------------+
| Dashboard     |                                                              |
| Movimientos   |  [ Saldo actual ] [ Ingresos ] [ Gastos ] [ Movimientos ]   |
| Categorías    |                                                              |
| Por fechas    |  [ Gráfica ingreso/gasto ] [ Distribución por categoría ]   |
| Por categorías|                                                              |
|               |  [ Últimos movimientos ]                                     |
+---------------+--------------------------------------------------------------+
```

- Dashboard: tarjetas superiores, gráfica principal, distribución por categoría y últimos movimientos.
- Movimientos: cabecera con búsqueda y alta; tabla con orden, acciones y paginador; alta, edición y consulta en modal.
- Categorías: tabla de categorías, descripción, acciones y modal; impedir borrado si está en uso.
- Login: tarjeta centrada con logo, correo, contraseña, acción principal y mensaje de error.

### Móvil
```text
+----------------------------------+
| Kartera        [ Abrir menú ]    |
+----------------------------------+
| Encabezado de sección            |
| [ Saldo ]                        |
| [ Ingresos ] [ Gastos ]         |
| [ Gráfica ]                     |
| [ Distribución ]                |
| [ Últimos movimientos ]         |
+----------------------------------+
```

- El menú lateral se convierte en offcanvas.
- Las tarjetas se apilan y los importes siguen visibles.
- Las tablas usan desplazamiento horizontal controlado o una presentación compacta.
- Los botones principales ocupan el ancho disponible y las acciones mantienen espacio táctil.
- Login ocupa el ancho disponible, con campos y mensajes apilados.
