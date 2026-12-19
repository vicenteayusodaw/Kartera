# Reglas de diseño — Mobile First fintech
El profesor ha recomendado priorizar el uso desde teléfonos móviles. Mobile First tiene prioridad sobre los bocetos anteriores de escritorio.

## Identidad visual
- Fondo #F5F6F4, tarjetas #FFFFFF, texto principal #111C17, acento lima #C6F578, texto secundario #65736B. Usar texto oscuro sobre lima.
- En móvil: barra inferior fija, tarjeta de saldo verde casi negro, indicadores y movimientos compactos. En escritorio: menú lateral blanco, tarjetas y tablas en varias columnas.
- Tipografía de sistema, importes destacados, espacios generosos y bordes suaves. Evitar degradados, sombras intensas y decoración excesiva.
- Logo propio de Kartera en SVG creado para la fase 2. Eslogan: Tu dinero, tus cuentas, tu control.

## Pantallas Mobile First
- Inicio: saldo, ingresos, gastos, gráfica de ingresos frente a gastos, distribución por categoría y últimos movimientos.
- Movimientos: tarjetas compactas en móvil; tabla clara en escritorio. Incluye orden ascendente/descendente, acciones CRUD y paginación; la búsqueda dentro de esta pantalla no forma parte del requisito aprobado.
- Listados: filtros combinables, resumen de importes y resultados paginados.
- Más: acceso a Categorías y Cerrar sesión. La sesión visual se adelantó a fase 8.
- Categorías: tarjetas en móvil y tabla en escritorio.
- El botón central de la barra inferior abre el modal de alta. En fase 2 solo muestra la interfaz; no guarda datos.
- Gráficas HTML/CSS con porcentajes calculados en JavaScript; etiquetas y cantidades visibles, estado vacío si no hay datos. No usar Chart.js.

## Responsive y accesibilidad
Bootstrap 5.3 y CSS Mobile First: escribir primero estilos de teléfono y adaptar después con clases responsive y media queries.
- Móvil: barra inferior fija, tarjetas apiladas, botones táctiles, formularios cómodos y modales a pantalla completa.
- Tablet: mantener navegación inferior y ampliar tarjetas sin introducir una versión administrativa.
- Escritorio: menú lateral, varias columnas, tablas y modales centrados.
- Añadir espacio inferior para que la barra fija no tape contenido.
- No usar desplazamiento horizontal.
- Probar 320, 375, 390, 414, 768, 1024 y 1440 px.
- Comprobar teclado, contraste, etiquetas y que los ingresos/gastos no dependan solo del color.

## Bocetos documentales Mobile First
Los bocetos muestran la estructura de la interfaz de fase 2.

### Teléfono
```text
+----------------------------------+
| Kartera                    Avatar |
+----------------------------------+
| Buenos días                      |
| Tu resumen             [ + Añadir ]|
| [ Saldo actual ]                 |
| [ Ingresos ] [ Gastos ]          |
| [ Gráfica ingreso/gasto ]        |
| [ Distribución por categoría ]  |
| [ Últimos movimientos ]          |
+----------------------------------+
| Inicio  Mov.  [ + ]  Listados Más |
+----------------------------------+
```

- Inicio: saldo principal, indicadores, gráficas y movimientos compactos.
- Movimientos: tarjetas compactas, búsqueda y filtros.
- Listados: formulario de filtros combinables, resumen de resultados, tarjetas de movimientos y paginador.
- Más: Categorías y Cerrar sesión.
- El modal de alta ocupa toda la pantalla en teléfono.

### Tablet y ordenador
```text
+------------------------------------------------------------------------------+
| MENÚ LATERAL  |  Encabezado de sección             Añadir movimiento       |
+---------------+--------------------------------------------------------------+
| Inicio        |  [ Saldo ] [ Ingresos ] [ Gastos ]                       |
| Movimientos   |  [ Gráfica ingreso/gasto ] [ Distribución ]             |
| Listados      |  [ Últimos movimientos en tabla ]                        |
| Categorías    |                                                              |
+---------------+--------------------------------------------------------------+
```

- En tablet se mantiene la barra inferior y se amplían las tarjetas.
- En ordenador se sustituye por menú lateral, se usan varias columnas y las tablas.
- Los modales se muestran centrados en pantalla grande.
- Login y registro usan una tarjeta centrada, formularios táctiles y mensajes por campo; conservan la paleta y el ancho limitado en pantallas grandes.
- Sin sesión validada solo se muestran las páginas públicas de autenticación. Tras entrar, se conserva la navegación actual y el logout está disponible desde Más tanto en móvil como en el menú lateral de escritorio.
- En Listados, los filtros se apilan en móvil; los resultados son tarjetas compactas y la navegación de páginas usa botones táctiles. En escritorio los filtros se distribuyen en columnas y los resultados se muestran en tabla.
