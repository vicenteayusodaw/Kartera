# Guía de defensa individual de Kartera

Guía de estudio para explicar y demostrar el proyecto de 2.º DAW. Está basada
en el código de la rama `dev` en el commit `6d22d9c`, en el enunciado del
profesor y en la documentación del proyecto. Las rutas y líneas enlazadas
apuntan al código real; pueden cambiar si se modifica el proyecto.

Kartera es una aplicación educativa. Utiliza únicamente cuentas y datos
ficticios: no conecta con bancos ni debe contener información financiera real.

## 1. Explicación sencilla del proyecto

Kartera permite a una persona crear una cuenta e iniciar sesión para organizar
sus ingresos y gastos. Cada movimiento tiene concepto, importe, tipo, fecha y
categoría. El usuario puede crear, modificar y borrar movimientos y
categorías, consultar listados y ver un resumen visual de su actividad.

La aplicación tiene dos partes:

1. **Frontend**: páginas HTML y CSS, JavaScript modular, jQuery, Bootstrap y
   Fetch. Se sirve como sitio estático.
2. **Backend**: JSON Server con JSON Server Auth y unas comprobaciones propias
   en `server.js`. Los datos se guardan en `back/db.json`.

El recorrido básico es:

```text
Navegador -> módulo de página -> servicio -> lib/http.mjs (Fetch)
           -> API JSON Server -> back/db.json
```

La aplicación está diseñada primero para móvil: usa navegación inferior y
tarjetas. A partir del breakpoint grande cambia a menú lateral y tablas.

## 2. Estructura de carpetas y finalidad de los archivos

### Raíz

| Archivo | Para qué sirve |
|---|---|
| `AGENTS.md` | Reglas de trabajo y decisiones propias de Kartera. |
| `README.md` | Presentación y acceso rápido a la documentación. Parte de su estado de fase es histórico; para la fase publicada se debe contrastar con `doc/requisitos.md` y `doc/pruebas.md`. |
| `PROMPT-INICIAL.md` | Prompt inicial referenciado por el README; no forma parte de la aplicación en ejecución. |
| `.gitignore` | Excluye dependencias, archivos `.env` y logs del control de versiones. |
| `.github/workflows/pages.yml` | Publica el contenido de `front/` en GitHub Pages al actualizar `main` o al ejecutar el workflow manualmente. |

### `front/`: interfaz

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Shell de autenticación y aplicación, navegación, workspace, modales y carga de librerías y módulo principal. |
| `css/estilos.css` | Colores, tarjetas, gráficas CSS y adaptación responsive. |
| `img/logo.svg` | Logotipo vectorial. |
| `js/app.js` | Navegación y carga de fragmentos HTML con jQuery `.load()`. |
| `js/karteraApp.mjs` | Arranque, validación de la sesión guardada, configuración de páginas y limpieza al cerrar sesión. |
| `js/environment.js` | Selecciona la URL local o Render y define cinco filas por página. |
| `js/sesion.mjs` | Guarda, lee y elimina el token y la identidad necesaria para mostrar al usuario. |
| `js/lib/http.mjs` | Funciones Fetch comunes para GET, POST, PUT y DELETE; interpreta errores HTTP y de conexión. |
| `js/servicios/auth.mjs` | Registro, login y lectura del perfil. |
| `js/servicios/movimientos.mjs` | Consultas y operaciones CRUD de movimientos; construye parámetros de URL y lee `X-Total-Count`. |
| `js/servicios/categorias.mjs` | Consultas y operaciones CRUD de categorías. |
| `js/paginas/autenticacion.mjs` | Validación de login/registro, mensajes, identidad y logout. |
| `js/paginas/movimientos.mjs` | Listado paginado, ordenación, validación y CRUD de movimientos. |
| `js/paginas/categorias.mjs` | Lectura, edición, alta y borrado de categorías, con validación de duplicados y comprobación de uso. |
| `js/paginas/listados.mjs` | Listado por fecha con filtros combinables, resumen, ordenación y paginación. |
| `js/paginas/listadosCategorias.mjs` | Segundo listado independiente, filtrado por categoría. |
| `js/paginas/inicio.mjs` | Cálculos y renderizado del dashboard dinámico. |
| `js/componentes/selectorCategorias.mjs` | Select reutilizable que carga las categorías de la sesión actual. |
| `js/componentes/movimientoListado.mjs` | Renderizadores reutilizables para tarjetas móviles y filas de tabla de los listados. |
| `paginas/login.html`, `paginas/registro.html` | Fragmentos de autenticación cargados dentro del workspace público. |
| `paginas/inicio.html` | Estructura HTML del dashboard; los datos se rellenan desde `inicio.mjs`. |
| `paginas/movimientos.html` | Controles y contenedores del CRUD/listado principal de movimientos. |
| `paginas/categorias.html` | Contenedores móvil y escritorio para categorías. |
| `paginas/listados.html` | Formulario, resumen, resultados y paginación del listado por fecha. |
| `paginas/listados-categorias.html` | Formulario, resumen, resultados y paginación del listado por categoría. |
| `paginas/mas.html` | Identidad de la cuenta, acceso a categorías y botón de cierre de sesión. |

### `back/`: API y datos

| Archivo | Para qué sirve |
|---|---|
| `server.js` | Prepara JWT y CORS, instala JSON Server Auth, aplica aislamiento, validaciones y rutas permitidas. |
| `routes.json` | Asigna los niveles de permiso de JSON Server Auth a usuarios, movimientos y categorías. |
| `db.json` | Archivo de datos de JSON Server: usuarios, categorías y movimientos. Las contraseñas de usuarios se guardan como hash. No debe copiarse a la guía ni incluirse aquí. |
| `package.json` | Versiones y comandos `api`, `start`, `postinstall` y `test`. |
| `package-lock.json` | Fija el árbol concreto de dependencias para instalaciones reproducibles. |
| `patches/json-server-auth+2.1.0.patch` | Parche versionado para que JSON Server Auth lea `JWT_SECRET` en vez de usar su clave fija original. |
| `test/server.test.js` | Pruebas de configuración JWT, CORS, aislamiento, consultas, validaciones e integridad de categorías. |
| `LEEME-JWT.md` | Instrucciones de arranque local y configuración de la API. |

### `doc/`: documentación

| Archivo | Tema |
|---|---|
| `README.md` | Índice de documentos y normas para consultarlos. |
| `enunciado-profesor.md` | Requisitos originales de la tarea. |
| `requisitos.md` | Estado de cumplimiento y relación con las fases. |
| `pruebas.md` | Matriz histórica de pruebas locales y publicadas. |
| `estructura-proyecto.md` | Árbol del proyecto y propósito de sus partes. |
| `arquitectura.md` | Capas, carga de páginas y recorrido de datos. |
| `modelo-datos-y-api.md` | Entidades, campos, rutas y contrato de la API. |
| `reglas-diseño.md` | Decisiones visuales y Mobile First. |
| `convenciones.md` | Convenciones de código y estilo acordadas. |
| `decisiones-tecnicas.md` | Motivos de las decisiones técnicas adoptadas. |
| `planificacion.md` | Fases previstas y su estado documentado. |
| `estado-y-pendientes.md` | Estado del proyecto y tareas pendientes. |
| `registro-cambios.md` | Registro cronológico de cambios. |
| `despliegue.md` | GitHub Pages, Render, configuración y límites del servicio. |
| `git.md` | Reglas acordadas para ramas y publicación. |
| `contexto-proyecto.md` | Contexto educativo y alcance de Kartera. |
| `uso-ia.md` | Metodología para utilizar IA en el proyecto. |
| `analisis-proyecto-referencia.md` | Análisis de referencia separado del código de Kartera. |
| `plantilla-tarea.md` | Plantilla documental reutilizable. |
| `defensa.md` | Esta guía. |
| `referencia-profesor/Agents-original.md` | Material de referencia; no es código ejecutable de Kartera. |

## 3. Funciones importantes y dónde encontrarlas

Los enlaces incluyen el número de línea inicial de las funciones principales.
Para preparar la defensa conviene abrir el archivo y seguir la función y sus
llamadas; no es necesario memorizar el código.

| Parte | Función o archivo | Qué explicar |
|---|---|---|
| Navegación | [`appCargar`, `app.js`, línea 35](../front/js/app.js#L35) | Acepta páginas conocidas, bloquea páginas privadas sin sesión y carga el fragmento en el workspace. |
| Eventos de navegación | [`configurarNavegacion`, `app.js`, línea 90](../front/js/app.js#L90) | Usa eventos delegados de jQuery y quita el manejador anterior antes de añadirlo. |
| Inicio privado | [`iniciarAplicacionPrivada`, `karteraApp.mjs`, línea 42](../front/js/karteraApp.mjs#L42) | Pasa el token a los módulos de páginas y abre Inicio. |
| Limpieza privada | [`limpiarDatosPrivados`, `karteraApp.mjs`, línea 56](../front/js/karteraApp.mjs#L56) | Vacía módulos y la identidad visible al cerrar o invalidar sesión. |
| Sesión | [`guardarSesion`, `sesion.mjs`, línea 15](../front/js/sesion.mjs#L15) | Valida que haya token y guarda token e identidad pública; no almacena la contraseña. |
| Limpieza de sesión | [`limpiarSesion`, `sesion.mjs`, línea 58](../front/js/sesion.mjs#L58) | Elimina las claves de sesión de `sessionStorage`. |
| Login/registro | [`enviarCredenciales`, `autenticacion.mjs`, línea 81](../front/js/paginas/autenticacion.mjs#L81) | Envía una promesa, guarda la sesión al recibir respuesta y presenta errores comprensibles. |
| Validación de formularios | [`enviarLogin`, línea 115, y `enviarRegistro`, línea 143](../front/js/paginas/autenticacion.mjs#L115) | Comprueba correo, contraseña y coincidencia de contraseñas antes de llamar a la API. |
| Fetch común | [`solicitar`, `http.mjs`, línea 34](../front/js/lib/http.mjs#L34) | Crea cabeceras, envía JSON y token, comprueba respuestas HTTP y traduce errores de red. |
| Servicios de autenticación | [`auth.mjs`](../front/js/servicios/auth.mjs) | Separa las URL de login, registro y perfil de la lógica de los formularios. |
| Servicio de movimientos | [`obtenerMovimientosPaginados`, `movimientos.mjs`, línea 32](../front/js/servicios/movimientos.mjs#L32) | Comprueba la respuesta paginada y el total `X-Total-Count`. |
| Alta/edición de movimiento | [`validarMovimiento`, movimientos, línea 363](../front/js/paginas/movimientos.mjs#L363), y [`guardarMovimiento`, línea 481](../front/js/paginas/movimientos.mjs#L481) | Valida campos y escoge POST o PUT. |
| Carga del listado principal | [`cargarMovimientos`, movimientos, línea 214](../front/js/paginas/movimientos.mjs#L214) | Envía orden, página y límite; conserva la página cuando sigue existiendo. |
| Borrado de movimiento | [`eliminarMovimientoConfirmado`, movimientos, línea 603](../front/js/paginas/movimientos.mjs#L603) | Confirma el borrado, ejecuta DELETE y recarga la página actual. |
| Alta/edición de categoría | [`validarCategoria`, categorías, línea 192](../front/js/paginas/categorias.mjs#L192), y [`guardarCategoria`, línea 267](../front/js/paginas/categorias.mjs#L267) | Valida nombre vacío/duplicado y escoge POST o PUT. |
| Borrado de categoría | [`eliminarCategoriaConfirmado`, categorías, línea 386](../front/js/paginas/categorias.mjs#L386) | Consulta primero los movimientos asociados y pide confirmación solo si la categoría está libre. |
| Componente selector | [`cargarSelectorCategorias`, selector, línea 10](../front/js/componentes/selectorCategorias.mjs#L10) | Carga opciones con el token y construye el texto con `.text()` para no interpretar el nombre como HTML. |
| Componente de resultados | [`crearTarjetaMovimientoListado`, línea 4, y `crearFilaMovimientoListado`, línea 36](../front/js/componentes/movimientoListado.mjs#L4) | Genera el mismo tipo de resultado visual móvil/escritorio para los dos listados. |
| Filtros por fecha | [`crearParametros`, `listados.mjs`, línea 32](../front/js/paginas/listados.mjs#L32) | Construye parámetros de búsqueda, tipo, categoría y límites de fechas. |
| Resumen del listado | [`actualizarResumen`, `listados.mjs`, línea 100](../front/js/paginas/listados.mjs#L100) | Calcula ingresos, gastos y neto sobre todas las coincidencias, no solo las filas visibles. |
| Paginación de Listados | [`cargarMovimientosListado`, línea 179](../front/js/paginas/listados.mjs#L179) | Hace una consulta paginada para la tabla y otra sin página para calcular el resumen completo. |
| Filtros y reset | [`aplicarFiltros`, línea 296, y `restablecerFiltros`, línea 312](../front/js/paginas/listados.mjs#L296) | Valida el rango de fechas, vuelve a página 1 al cambiar criterios y restaura valores iniciales. |
| Listado por categoría | [`cargarListado`, `listadosCategorias.mjs`, línea 147](../front/js/paginas/listadosCategorias.mjs#L147) | Aplica categoría, orden y página; consulta todos los resultados para sus totales. |
| Cálculos del dashboard | [`calcularResumen`, `inicio.mjs`, línea 100](../front/js/paginas/inicio.mjs#L100) | Recorre los movimientos, calcula totales históricos y agrupaciones temporales usando céntimos. |
| Cargar y dibujar Inicio | [`cargarDashboard`, línea 493, y `renderizarDashboard`, línea 466](../front/js/paginas/inicio.mjs#L493) | Consulta movimientos/categorías y pinta indicadores, gráficas y actividad reciente. |
| Backend/propietario | [`protegerDatosUsuario`, `server.js`, línea 74](../back/server.js#L74) | Obtiene el usuario desde el JWT, limita las colecciones y comprueba la propiedad de registros individuales. |
| Validación de categorías | [`validarCategoria`, `server.js`, línea 185](../back/server.js#L185) | Rechaza nombre vacío y duplicados del mismo usuario. |
| Validación de movimientos | [`validarMovimiento`, `server.js`, línea 224](../back/server.js#L224) | Rechaza importe, tipo, fecha o categoría inválidos, incluida una categoría ajena. |
| Integridad de borrado | [`tieneMovimientosAsociados`, `server.js`, línea 295](../back/server.js#L295) | Impide en la API borrar una categoría que todavía tiene movimientos. |
| Rutas y creación del servidor | [`limitarRutasApi`, línea 305, y `crearServidor`, línea 331](../back/server.js#L305) | Reduce las rutas expuestas e instala middleware, autenticación, validación y router. |
| Pruebas del servidor | [`server.test.js`](../back/test/server.test.js) | Tres pruebas principales cubren JWT, aislamiento/CORS/consultas y duplicados/integridad. |

## 4. Recorrido de un botón hasta `db.json`

Ejemplo: **Añadir movimiento**.

1. La persona pulsa el botón de alta del shell. En [`index.html`](../front/index.html)
   el botón abre el modal `#modalMovimiento` de Bootstrap.
2. Al iniciar la sesión, [`configurarMovimientos`](../front/js/paginas/movimientos.mjs#L697)
   conecta el evento submit al formulario del modal, que vive en el shell y no
   se reemplaza al cargar fragmentos. El manejador anterior se quita antes de
   añadirlo de nuevo para evitar eventos duplicados.
3. `guardarMovimiento` lee y normaliza los campos, ejecuta
   `validarMovimiento` y presenta errores junto a cada campo. Si hay errores,
   no envía ninguna petición.
4. Si el formulario es válido, llama a `crearMovimiento` del servicio. Este
   servicio construye `POST /movimientos` y delega la llamada a `post` de
   [`lib/http.mjs`](../front/js/lib/http.mjs#L107).
5. `solicitar` convierte el objeto a JSON y añade
   `Authorization: Bearer <token>` cuando recibe token. Fetch envía la petición.
6. El servidor aplica CORS, parsea JSON, reescribe `/movimientos` a
   `/660/movimientos`, procesa JSON Server Auth y ejecuta el middleware propio.
   El servidor identifica `sub` en los claims del JWT, valida los campos y
   asigna `userId` desde el token: no acepta el valor que intente enviar el
   navegador como propietario.
7. El router de JSON Server escribe el registro en `db.json` y devuelve la
   respuesta HTTP. `solicitar` convierte una respuesta no exitosa en un error
   y la interfaz muestra un mensaje en vez de fingir que el alta funcionó.
8. Cuando la operación tiene éxito, el módulo dispara
   `kartera:movimientos-cambiados`. Si Inicio está visible, el dashboard vuelve
   a cargar los datos y actualiza sus indicadores sin recargar el navegador.

Edición sigue el mismo recorrido con PUT. Borrado de movimiento pregunta antes
de DELETE. Para una categoría, el cliente comprueba primero si tiene
movimientos; además, el servidor repite esa comprobación para evitar que una
petición directa o una carrera borre la categoría en uso.

## 5. JWT, sesión y aislamiento de datos

1. `POST /register` registra una cuenta ficticia; `POST /login` comprueba las
   credenciales. JSON Server Auth devuelve `accessToken` y los datos públicos
   del usuario.
2. El frontend guarda el token bajo `karteraToken` en `sessionStorage`. También
   guarda el ID y correo para mostrar la identidad y consultar el perfil al
   recargar. No guarda la contraseña.
3. Las peticiones protegidas incluyen el token en la cabecera
   `Authorization: Bearer ...`. La duración del JWT configurada por el paquete
   parcheado es de una hora.
4. Al recargar, `karteraApp.mjs` consulta `GET /users/:id` con el token antes
   de abrir la aplicación privada. Si el token ya no sirve, el servidor
   responde con error y el frontend limpia la sesión.
5. En el servidor, `protegerDatosUsuario` toma el `sub` del token validado. En
   un GET de colección elimina el filtro de `userId` aportado por el cliente
   y establece el del usuario autenticado. En alta/escritura asigna también
   ese propietario.
6. En GET individual, PUT, PATCH y DELETE comprueba que el registro pertenece
   al usuario. Un registro ajeno no se revela y responde 404. Una relación de
   movimiento debe apuntar a una categoría de la misma cuenta.
7. Cerrar sesión elimina las claves del navegador y limpia los datos pintados.
   No revoca criptográficamente un JWT ya emitido: ese token deja de usarse por
   la interfaz y caduca en el servidor al cumplirse su expiración.

El aislamiento importante ocurre en el servidor; ocultar enlaces o bloquear
pantallas en JavaScript no sería suficiente. Las pruebas del backend usan dos
usuarios ficticios y una base temporal, separada del `db.json` del proyecto.

## 6. CRUD, los dos listados y los componentes reutilizables

### CRUD principal de movimientos

- `GET /movimientos` consulta los registros del usuario.
- `POST /movimientos` crea uno.
- `PUT /movimientos/:id` reemplaza sus campos editables.
- `DELETE /movimientos/:id` lo elimina después de confirmar.
- La consulta normal ordena por fecha ascendente por defecto, permite invertir
  el orden y muestra cinco filas por página.
- Después de borrar se consulta de nuevo la página actual. Si se ha borrado el
  último elemento de la última página, el módulo retrocede a la última página
  que siga teniendo resultados.

### Listado 1: por fecha

La página [`listados.html`](../front/paginas/listados.html) permite combinar
concepto, tipo, categoría, fecha desde y hasta, y orden. El rango es inclusivo;
si `Desde` es posterior a `Hasta`, se muestra un error. Restablecer vuelve a
filtros vacíos, orden ascendente y página 1.

Los criterios se convierten en parámetros de URL, por ejemplo:

```text
concepto_like, tipo, categoriaId, fecha_gte, fecha_lte,
_sort=fecha, _order=asc|desc, _page, _limit=5
```

Se hace una consulta paginada para las filas y otra con los mismos filtros
pero sin `_page`/`_limit` para calcular los totales de todas las coincidencias.
JSON Server proporciona `X-Total-Count` para el número total antes de paginar.

### Listado 2: por categoría

[`listados-categorias.html`](../front/paginas/listados-categorias.html) es una
pantalla y un módulo independientes. Permite escoger una categoría, ordenar
por fecha y paginar. También calcula resumen de todos los resultados
coincidentes, no solo de la página visible.

### Componentes reutilizados

- `selectorCategorias.mjs` carga el selector empleado por el formulario de
  movimientos y por ambos listados. Si cambia la categoría, el evento
  `kartera:categorias-cambiadas` ayuda a refrescar los datos.
- `movimientoListado.mjs` crea la tarjeta móvil y la fila de escritorio usada
  tanto por el listado por fecha como por el de categoría.
- Los datos introducidos por usuarios se insertan como texto mediante
  `.text()`, no como HTML interpretado.

## 7. Cómo se calcula el dashboard

`inicio.mjs` solicita al servidor los movimientos completos del usuario y sus
categorías. No utiliza los cinco movimientos de una página para calcular los
indicadores.

- **Ingresos históricos**: suma todos los ingresos.
- **Gastos históricos**: suma todos los gastos.
- **Saldo**: ingresos históricos menos gastos históricos. Puede ser negativo.
- **Gráfica mensual**: compara ingresos y gastos de los seis meses naturales
  más recientes.
- **Gastos por categoría**: distribuye los gastos del mes actual.
- **Últimos movimientos**: ordena por fecha y muestra hasta cinco.

Los importes se convierten a céntimos enteros antes de sumarlos. Así, por
ejemplo, 0,10 € más 0,20 € no se representa con la imprecisión típica de sumar
decimales binarios. El código comprueba que las sumas siguen dentro del rango
seguro de JavaScript. Si la cuenta no tiene movimientos, los importes son
0,00 € y se muestran estados vacíos, sin dividir por cero.

Tras crear, editar o eliminar un movimiento se dispara un evento de documento.
Inicio lo escucha y recarga el resumen si está visible. También se refresca al
cambiar categorías porque una etiqueta puede aparecer en la gráfica o en la
actividad reciente. Los números de solicitud y la comparación del token
evitan que una respuesta antigua de una sesión anterior pinte datos en la
sesión nueva.

Las gráficas se forman con elementos HTML y alturas/anchos CSS; no se usa
Chart.js ni otra librería de gráficas.

## 8. Despliegue en GitHub Pages y Render

- **GitHub Pages** sirve los archivos estáticos de `front/`. El workflow
  [`pages.yml`](../.github/workflows/pages.yml) se activa con cambios en
  `main` o manualmente.
- **Render** ejecuta el backend Node/JSON Server desde `back/`. La configuración
  documentada usa `npm ci --include=dev` y `npm start`.
- [`environment.js`](../front/js/environment.js) elige
  `http://localhost:3000` cuando la web se sirve desde `localhost` o
  `127.0.0.1`; en los demás casos usa
  `https://kartera-api.onrender.com`.
- El backend en producción necesita `JWT_SECRET`, configurada en el panel de
  Render, y `CORS_ORIGIN` para aceptar el origen de GitHub Pages. No se debe
  guardar una clave en el código o en Git.
- Las URL de módulos y fragmentos llevan un parámetro de versión para evitar
  que Pages mezcle recursos cacheados de versiones distintas.

**Limitación importante de Render Free:** el sistema de archivos local es
efímero. `db.json` no es persistencia duradera; los datos pueden perderse al
suspender, reiniciar o volver a desplegar el servicio. No introducir datos
reales y no prometer que las cuentas creadas en Render se conservarán.
Mantener JSON Server y `db.json` es una decisión educativa del proyecto; esta
guía no propone migrar la base de datos.

## 9. Requisitos del profesor relacionados con el código

La lista sigue el enunciado original en
[`enunciado-profesor.md`](enunciado-profesor.md). La implementación y las
pruebas detalladas están relacionadas en [`requisitos.md`](requisitos.md) y
[`pruebas.md`](pruebas.md), especialmente P132–P149.

| Requisito | Dónde se ve en Kartera |
|---|---|
| Entidad con `id`, campos de texto y numéricos | Movimiento: `concepto`, `importe`, `tipo`, `fecha`, `categoriaId` e `id`. Modelo en [`modelo-datos-y-api.md`](modelo-datos-y-api.md); formulario en [`index.html`](../front/index.html). |
| Menú de acceso a pantallas | Navegación móvil y lateral, `index.html`; selección/carga en [`app.js`](../front/js/app.js#L35). |
| CRUD y listado de la entidad | Módulo [`movimientos.mjs`](../front/js/paginas/movimientos.mjs#L481), servicio [`servicios/movimientos.mjs`](../front/js/servicios/movimientos.mjs) y [`server.js`](../back/server.js). |
| Consulta sin filtro | Vista principal `Movimientos`, fragmento [`movimientos.html`](../front/paginas/movimientos.html) y consulta en [`cargarMovimientos`](../front/js/paginas/movimientos.mjs#L214). |
| Orden ascendente/descendente | Selector de fecha y parámetros `_order` en [`movimientos.mjs`](../front/js/paginas/movimientos.mjs#L214); JSON Server aplica la consulta. |
| Resultados paginados | `_page`/`_limit` y `TAMANO_PAGINA` en [`environment.js`](../front/js/environment.js); cinco resultados por página. |
| Botón de alta y cuadro de diálogo | Botón/modal Bootstrap de movimiento en [`index.html`](../front/index.html); validación y POST en [`guardarMovimiento`](../front/js/paginas/movimientos.mjs#L481). |
| Modificación desde cuadro de diálogo | Acción Editar y PUT en [`movimientos.mjs`](../front/js/paginas/movimientos.mjs#L481); campos del modal en `index.html`. |
| Borrado con confirmación | [`eliminarMovimientoConfirmado`](../front/js/paginas/movimientos.mjs#L603). |
| Refrescar conservando la página tras borrar | DELETE vuelve a consultar `paginaActual`; si la página quedó fuera de rango, `cargarMovimientos` la corrige. Ver líneas 214 y 603 de `movimientos.mjs`. |
| Al menos dos listados adicionales | Pantalla por fecha en [`listados.html`](../front/paginas/listados.html) y por categoría en [`listados-categorias.html`](../front/paginas/listados-categorias.html). |
| Componente visual reutilizable insertable | Selector compartido [`selectorCategorias.mjs`](../front/js/componentes/selectorCategorias.mjs#L10), utilizado por varias vistas. Render compartido en [`movimientoListado.mjs`](../front/js/componentes/movimientoListado.mjs#L4). |
| Cierre de sesión | Botón en [`mas.html`](../front/paginas/mas.html); evento en [`autenticacion.mjs`](../front/js/paginas/autenticacion.mjs#L180), eliminación de sesión y limpieza de datos. |
| Código ordenado y metodología de clase | Separación de páginas, servicios, librería HTTP y componentes; módulos ES, Fetch, jQuery, validación por JavaScript y pruebas en `back/test/server.test.js`. |

**Nota sobre la puntuación del enunciado:** el apartado «Gestión de objetos»
indica 3 puntos, aunque sus subapartados enumerados suman 5. La guía conserva
el texto del profesor y no intenta reinterpretar esa puntuación.

## 10. Preguntas de defensa y respuestas

### Fáciles

**¿Qué hace Kartera?**

Guarda ingresos y gastos ficticios por usuario, los organiza en categorías y
presenta listados y un resumen.

**¿Qué diferencia hay entre GET, POST, PUT y DELETE?**

GET consulta; POST crea; PUT reemplaza/actualiza un recurso; DELETE lo elimina.

**¿Qué es `categoriaId`?**

Es el identificador de la categoría relacionada con un movimiento.

**¿Para qué sirve el modal?**

Permite crear o editar un registro sin salir de la vista actual.

### Intermedias

**¿Por qué hay una librería `http.mjs` y servicios separados?**

La librería comparte el detalle Fetch y los errores; los servicios conocen las
rutas y operaciones de cada recurso; las páginas se ocupan de la interfaz.

**¿Cómo se ordena y pagina?**

El frontend envía `_sort`, `_order`, `_page` y `_limit` en la URL. JSON Server
realiza esas operaciones y devuelve el total en `X-Total-Count`.

**¿Por qué el resumen del listado no suma solo las cinco filas visibles?**

Porque solicita también todos los registros que cumplen los filtros, sin
parámetros de paginación. La otra consulta obtiene únicamente la página que se
renderiza.

**¿Cómo se evita duplicar el código de los dos listados?**

Comparten el selector de categorías y los renderizadores de tarjetas y filas;
cada listado conserva su propia pantalla y estado.

### Difíciles

**¿Dónde se garantiza que un usuario no consulte datos de otro?**

En `server.js`, con claims del JWT: colecciones filtradas por `sub`, propietario
asignado en escritura y comprobación de propiedad para recursos individuales.
La interfaz no es la frontera de seguridad.

**¿Qué pasa si el usuario manda `userId=otro` en la URL?**

El middleware elimina ese filtro y pone el identificador extraído del token.
Las pruebas del backend comprueban que el parámetro falso no amplía resultados.

**¿Qué ocurre al borrar el último registro de la última página?**

El frontend consulta el total actualizado. Si la página actual ya supera el
número de páginas disponibles, vuelve a consultar la última página válida.

**¿Por qué se suman céntimos en el dashboard?**

Los números decimales binarios pueden acumular pequeños errores. Los céntimos
son enteros y se convierten a euros solo al presentar el resultado.

### Rebuscadas

**¿El logout invalida el JWT en el servidor?**

No. El logout borra el token del `sessionStorage` y limpia la interfaz; un JWT
emitido sigue siendo criptográficamente válido hasta caducar. La duración
configurada es una hora.

**¿`userId` y la comprobación de categoría forman una integridad referencial
nativa de JSON Server?**

No. Son comprobaciones en el middleware de la aplicación. JSON Server no
aporta claves foráneas ni índices únicos como una base SQL. Las rutas normales
de Kartera aplican esas reglas, pero no equivalen a constraints de base de
datos.

**¿Puede desaparecer la información de Render aunque el CRUD haya respondido
correctamente?**

Sí. En Render Free el archivo local es efímero; una respuesta HTTP correcta no
significa que el dato vaya a sobrevivir a una suspensión, reinicio o despliegue.

**¿Por qué CORS no sustituye al JWT?**

CORS regula qué orígenes de navegador pueden leer respuestas. No autentica a
la persona ni demuestra que sea propietaria del recurso. Para eso se usa JWT
y las comprobaciones del servidor.

**¿Por qué se verifica el perfil al recargar si ya guardamos el email?**

El email e ID locales solo sirven para recuperar la interfaz. El servidor debe
validar que el token sigue siendo válido antes de abrir las vistas privadas.

## 11. Ejercicios de modificación en directo

Los ejercicios son prácticas; no forman parte de un cambio aplicado al
proyecto. Antes de editar, explica el impacto, modifica una sola cosa y prueba
el caso normal y el límite.

### Ejercicio A — Mostrar diez movimientos por página

**Enunciado:** cambiar el tamaño de página de cinco a diez.

**Solución:** en [`environment.js`](../front/js/environment.js), cambiar:

```js
export const TAMANO_PAGINA = 5;
```

por:

```js
export const TAMANO_PAGINA = 10;
```

Los módulos de Movimientos y Listados importan esa constante y la envían como
`_limit`; no hay que editar cada paginación por separado. Comprobaría una
colección con más de diez registros y la última página.

### Ejercicio B — Mostrar primero lo más reciente en Movimientos

**Enunciado:** cambiar el orden inicial de la vista principal.

**Solución:** en [`paginas/movimientos.mjs`](../front/js/paginas/movimientos.mjs),
inicializar `ordenActual` con `"desc"` en lugar de `"asc"`. Al configurar la
vista, el módulo sincroniza el selector con ese valor y `cargarMovimientos`
envía `_order=desc`. Lo comprobaría con al menos dos fechas distintas y también
volvería a escoger el orden ascendente.

### Ejercicio C — Limitar concepto a 80 caracteres de forma coherente

**Enunciado:** añadir una regla de longitud sin confiar solo en el navegador.

**Solución explicada:**

1. En el formulario de `index.html`, añadir `maxlength="80"` al input
   `#concepto`. Esto ayuda a la persona, pero puede eludirse enviando Fetch
   directamente.
2. En `validarMovimiento` de
   [`paginas/movimientos.mjs`](../front/js/paginas/movimientos.mjs#L363),
   después de comprobar que el concepto no está vacío, añadir una condición
   para `datos.concepto.length > 80` y un mensaje en el campo.
3. En `validarMovimiento` del
   [`server.js`](../back/server.js#L224), aplicar el mismo límite y responder
   HTTP 400. La API es quien debe hacer cumplir la regla.
4. Añadir a `server.test.js` un POST ficticio con 81 caracteres y comprobar
   400, y otro de 80 caracteres que sí pase las demás validaciones.

La lección es que la validación del cliente mejora la experiencia; la del
servidor protege los datos.

## 12. Guion de presentación y demostración

Usar solo una cuenta creada para la defensa y datos inventados. Si se usa
Render, recordar que los registros podrían perderse. Una demostración local
con base de datos de pruebas evita modificar los datos desplegados.

1. **Presentación (30 s):** explicar que Kartera es una app educativa para
   organizar ingresos/gastos ficticios.
2. **Login (30 s):** crear cuenta de prueba o iniciar sesión; mostrar errores
   por campo con el formulario vacío.
3. **Categorías (45 s):** crear una categoría, editarla y señalar que aparece
   en el selector de movimientos. Intentar eliminarla con un movimiento
   asociado para enseñar el bloqueo.
4. **Movimiento (60 s):** registrar un ingreso y un gasto ficticios; enseñar
   validación de importe, fecha y categoría; editar uno y borrar otro con
   confirmación.
5. **Dashboard (45 s):** explicar saldo = ingresos − gastos, la gráfica de
   seis meses y la gráfica de gastos por categoría. Añadir o editar un
   movimiento y mostrar la actualización inmediata.
6. **Listados (60 s):** demostrar filtros combinados, fechas, orden y cambio
   de página. Señalar que el resumen muestra totales de todas las coincidencias
   aunque la tabla tenga cinco filas.
7. **Aislamiento (45 s):** si se ha preparado una segunda cuenta ficticia,
   cambiar de usuario y mostrar que tiene sus propios datos. No mostrar
   credenciales ni datos ajenos.
8. **Cierre (20 s):** cerrar sesión y explicar que se limpia `sessionStorage`;
   el servidor sigue comprobando autorización en cada petición.

Una frase de cierre posible: «Separé la interfaz, las páginas, los servicios y
la librería HTTP para entender cada responsabilidad y reutilizar las
peticiones. El servidor vuelve a validar los datos y el propietario; no me
fío solo del navegador».

## 13. Comandos exactos para ejecutar en local (PowerShell)

Abrir dos terminales en la raíz del repositorio.

**Terminal 1 — instalar y arrancar la API:**

```powershell
Set-Location .\back
npm ci
npm run api
```

La API escucha en `http://localhost:3000` por defecto. En modo local, si no
existe `JWT_SECRET`, el servidor genera una clave aleatoria temporal en
memoria; al reiniciar, los tokens anteriores ya no sirven.

**Terminal 2 — servir el frontend sin añadir dependencias:**

```powershell
Set-Location .\front
py -m http.server 5500 --bind 127.0.0.1
```

Abrir `http://127.0.0.1:5500` en el navegador. Si el lanzador `py` no está
instalado, probar `python -m http.server 5500 --bind 127.0.0.1`. También se
puede usar la extensión Live Server de VS Code en el puerto 5500. El backend
permite los orígenes locales `http://127.0.0.1:5500` y
`http://localhost:5500`.

**Pruebas del backend — en una tercera terminal:**

```powershell
Set-Location .\back
npm test
```

Las pruebas crean archivos de base temporales en el directorio temporal del
sistema y los eliminan al terminar; no es necesario modificar el `db.json`
del proyecto.

## 14. Limitaciones técnicas conocidas

- Render Free no garantiza la persistencia de `db.json`; no introducir datos
  reales.
- JSON Server no tiene restricciones relacionales o índices únicos nativos.
  La aplicación las comprueba en `server.js` para las rutas que expone.
- El logout elimina el token del navegador, pero no revoca un JWT ya emitido;
  el servidor lo acepta hasta su expiración si se conserva una copia.
- `sessionStorage` dura en el contexto de la pestaña/sesión del navegador; no
  es un almacén para contraseñas ni datos sensibles.
- El despliegue frontend y el backend son servicios distintos. GitHub Pages
  publica la interfaz, pero no ejecuta la API.
- La aplicación es didáctica y no debe utilizarse como contabilidad real.
- La matriz documenta viewports y pruebas concretas, pero no afirma una
  auditoría de accesibilidad completa ni compatibilidad probada con todos los
  navegadores. Consultar [`pruebas.md`](pruebas.md) para el alcance real de
  cada comprobación.

## Consejos para estudiar

- Sigue un flujo completo en el código: evento -> validación -> servicio ->
  HTTP -> servidor -> respuesta -> renderizado.
- Practica explicando por qué existe cada módulo, no memorizando líneas.
- Para una pregunta de seguridad, empieza por el servidor y el JWT; la
  interfaz nunca es el control de acceso definitivo.
- Si te piden cambiar algo, localiza primero el patrón existente, explica qué
  archivos tocarías y prueba también errores y límites.
- Comprueba la rama y el estado de Git antes de practicar cambios. Esta guía
  no requiere modificar ni publicar código.
