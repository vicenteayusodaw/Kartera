# Despliegue de GitHub Pages y Render

## Estado comprobado (19/12/2026)

La fase 9 se publicó en `dev` y se incorporó a `main` por fast-forward mediante el commit `60b422a`. GitHub Actions #12 terminó con éxito. Pages respondió HTTP 200 y sirvió el nuevo fragmento `paginas/listados-categorias.html` también con HTTP 200. Desde la aplicación publicada se probaron los dos listados, ordenación/paginación, borrado conservando página, selector reutilizable, CRUD, autenticación, dashboard y aislamiento A/B.

Render sigue activo en `https://kartera-api.onrender.com`: `/` respondió HTTP 200, `/categorias` sin token HTTP 401 y `/db` HTTP 404. Desde Pages, el servidor rechazó categorías duplicadas y categorías en uso con HTTP 409, e importes/fechas inválidos y categorías de otro usuario con HTTP 400. Los datos se probaron solo con cuentas ficticias. Se eliminaron 10 movimientos, dos categorías y dos cuentas; los DELETE respondieron HTTP 200, las colecciones quedaron vacías y los logins posteriores HTTP 400. No se modificaron JWT, dependencias, modelo ni `pages.yml`. Resultados detallados: [pruebas.md](pruebas.md), P142–P149.

## Historial de comprobaciones (17/12/2026)

GitHub Pages está publicado en `https://vicenteayusodaw.github.io/Kartera/` y respondió HTTP 200. La API de Render está activa en `https://kartera-api.onrender.com`. Desde el origen real de Pages, una petición Fetch a `/categorias` sin token llegó a la API y recibió HTTP 401; esto confirma que HTTPS y CORS permiten la comunicación y que el endpoint protegido exige autenticación. El preflight de Pages respondió HTTP 204 con el origen exacto permitido.

El commit `da1e622` de fase 5 está publicado en Pages; la ejecución #3 del workflow «Desplegar Kartera» terminó con éxito. La fase 8 se publicó en `43e1c32`; la ejecución #4 también terminó correctamente. Desde Pages se probaron registro con inicio automático, login, logout, persistencia, rutas privadas, errores de credenciales, CRUD de categorías y movimientos, bloqueo de borrado de categorías en uso, sincronización del selector y aislamiento entre dos usuarios ficticios. Se eliminaron los movimientos, categorías y cuentas temporales. No se modificó el workflow de Pages.

La interfaz publicada se comprobó en Pages en anchuras CSS de 320, 390, 768 y 1440 px, sin desbordamiento horizontal; la navegación inferior móvil y el menú lateral de escritorio se mostraron en sus rangos correspondientes. Render respondió desde Pages; `/categorias` sin token devolvió el HTTP 401 esperado. La prueba de credenciales incorrectas devolvió HTTP 400 y mostró un mensaje comprensible. No se modificaron JWT, dependencias ni `pages.yml`.

La solución mantiene `json-server` 0.17.4 y `json-server-auth` 2.1.0, fija su dependencia indirecta `jsonwebtoken` en 9.0.3 y aplica mediante `patch-package` un cambio reproducible para leer `JWT_SECRET`. Las pruebas locales cubren firma/verificación JWT, tokens manipulados/caducados, aislamiento de datos, CRUD y arranques de producción; `npm audit` informó cero vulnerabilidades.

**Persistencia:** Render Free usa almacenamiento efímero. Los cambios escritos en `db.json` no son almacenamiento duradero y pueden perderse al reiniciar, suspender o volver a desplegar el servicio. No hay una base de datos persistente configurada. Usa únicamente cuentas y movimientos ficticios; no introduzcas datos financieros reales.

**Riesgo de los despliegues:** la configuración documentada vincula Render a la rama `dev`. Según la documentación de Render, un servicio conectado despliega por defecto con cada push a su rama (*On Commit*); el ajuste real solo puede confirmarse en el panel del servicio. En esta publicación, el propietario autorizó explícitamente la pérdida de los datos ficticios. El despliegue y las pruebas se realizaron, y los datos temporales se eliminaron.

Render Free no ofrece acceso Shell y la API de Kartera bloquea `/db`; no hay en el repositorio un mecanismo administrativo seguro para exportar íntegramente el estado actual. No se ha consultado ni copiado información de producción. **No hacer push mientras no exista una vía de conservación/restauración aprobada.** Propuesta de copia privada: obtener el archivo mediante un mecanismo de exportación autorizado por el propietario del servicio; cifrarlo localmente con BitLocker en una ubicación fuera del repositorio y de cualquier sincronización/commit de GitHub; comprobar la integridad con SHA-256, borrar de forma segura cualquier copia temporal en claro y probar la restauración en un entorno aislado. La copia contiene datos personales y hashes de contraseñas: nunca debe subirse a GitHub, adjuntarse a incidencias ni incluirse en logs. Como Free no da Shell, primero hay que acordar y autorizar un método de exportación/restauración compatible; esta propuesta no es una copia ya realizada ni garantiza por sí sola el servicio en producción.

## Arquitectura

- GitHub Actions conserva la publicación de `front/` en GitHub Pages desde `main`.
- La API JSON Server se configura como Web Service Node en Render, con raíz `back/`.
- El frontend local usa `http://localhost:3000`; el frontend publicado usa `https://kartera-api.onrender.com`.
- CORS permite el origen de Pages indicado en `CORS_ORIGIN`, sin comodines ni credenciales. El token se envía en `Authorization: Bearer`.
- El servidor obtiene `userId` del token, limita por propietario los movimientos y categorías, valida las categorías relacionadas y bloquea `/db` y expansiones entre recursos.
- `npm run api` conserva el arranque local; si no hay `JWT_SECRET`, crea uno temporal en memoria. `npm start` es el comando de producción y falla si `JWT_SECRET` falta o no tiene 64 caracteres hexadecimales.
- `postinstall` ejecuta `patch-package`; por eso el comando de instalación en Render incluye dependencias de desarrollo.

## Configuración de referencia de Render

Estos son los valores documentados para el servicio. El panel de Render es la fuente de verdad si la configuración ha cambiado:

| Campo | Valor |
|---|---|
| Tipo | `Web Service` |
| Repositorio | `vicenteayusodaw/Kartera` |
| Nombre | `kartera-api` (si está disponible) |
| Branch | `dev` |
| Runtime / Language | `Node` |
| Región | `Frankfurt` si está disponible |
| Root Directory | `back` |
| Build Command | `npm ci --include=dev` |
| Start Command | `npm start` |
| Instance Type | `Free` |

Configura estas variables en Render:

| Key | Value |
|---|---|
| `NODE_ENV` | `production` |
| `CORS_ORIGIN` | `https://vicenteayusodaw.github.io` |
| `JWT_SECRET` | Una clave aleatoria de 64 caracteres hexadecimales, generada localmente (comando siguiente) |
| `PORT` | No añadir; Render la proporciona automáticamente |

En PowerShell, genera la clave localmente:

```powershell
node -e "process.stdout.write(require('crypto').randomBytes(32).toString('hex'))"
```

Copia el resultado directamente al campo `JWT_SECRET` de Render. No lo compartas, no lo escribas en el repositorio ni lo guardes en `.env`; `.env` está excluido por `.gitignore`. Si se pierde, genera una clave nueva y actualiza Render: los tokens anteriores dejarán de ser válidos.

El servidor comprueba que la clave tenga 64 caracteres hexadecimales (32 bytes). Esa comprobación valida formato y longitud, no puede demostrar la entropía de un valor elegido manualmente; por eso genera siempre el valor con el comando criptográfico anterior y no uses una cadena inventada.

La URL activa comprobada es `https://kartera-api.onrender.com` y coincide con el endpoint configurado en [front/js/environment.js](../front/js/environment.js). La URL de Pages es `https://vicenteayusodaw.github.io/Kartera/`; `CORS_ORIGIN` debe contener solo el origen `https://vicenteayusodaw.github.io`, sin `/Kartera/`.

En la comprobación en vivo, el sitio Pages respondió 200, el Fetch del navegador desde Pages recibió el 401 esperado sin token y el preflight CORS devolvió 204 con el origen permitido. El CRUD autenticado desde Pages respondió con los códigos esperados; las pruebas de alta, edición y borrado de fase 8 se realizaron en la interfaz publicada y sus datos temporales se limpiaron al terminar.

## Alternativas gratuitas de persistencia (consulta 19/12/2026)

Render Free no conserva cambios en el sistema de archivos local cuando el servicio se suspende, reinicia o despliega. La documentación de Render confirma que los discos persistentes solo están disponibles en planes de pago. Render Postgres Free tampoco sirve para conservar datos sin límite: ofrece 1 GB, expira a los 30 días y no incluye copias de seguridad.

| Opción | Límite gratuito documentado | Evaluación para Kartera |
|---|---|---|
| Mantener `db.json` en Render Free | Sistema de archivos efímero; el servicio también se suspende por inactividad | No conserva los datos de forma fiable |
| Disco persistente de Render | No disponible en servicios web Free | Conserva `db.json`, pero deja de ser gratuito |
| Render Postgres Free | 1 GB; vence a los 30 días y no tiene backups | Útil para una prueba temporal, no para persistencia indefinida |
| Supabase Free (Postgres) | 500 MB por proyecto; proyectos sin actividad durante una semana se pausan; sin backups automáticos | Los datos se almacenan en Postgres, pero puede pausarse y requiere adaptar el acceso y la autenticación |
| Neon Free (Postgres) | 1 GB por proyecto, 100 CU-horas por proyecto y suspensión automática del cómputo tras 5 minutos de inactividad | Candidato gratuito más cercano a persistencia duradera; el cómputo se reactiva al consultar, pero hay cuotas y no es una garantía de servicio/backup |

Neon Free se describe actualmente como un plan gratuito permanente, no como una prueba temporal; sus límites, disponibilidad y condiciones pueden cambiar. Supabase pausa proyectos Free sin actividad semanal. En todos los casos, «persistente» significa que los datos viven en el servicio de base de datos en lugar del disco efímero del web service; no equivale a backups, disponibilidad continua ni garantía contractual de permanencia.

**Recomendación sin cambiar lo aprobado:** mantener Pages, Render y JSON Server con datos ficticios hasta que el alumno y el profesor autoricen una migración. Para guardar datos a largo plazo sin coste, Neon Postgres es la alternativa a evaluar primero, pero exige sustituir JSON Server/`db.json` por una capa de persistencia SQL y decidir cómo conservar el contrato HTTP, los permisos por usuario y el JWT. Supabase implica una adaptación similar o trasladar también autenticación/API. Ambas opciones cambian la arquitectura y podrían incumplir la metodología exigida; no se ha creado ninguna cuenta, conectado ningún servicio ni migrado datos.

## Seguridad y alcance

- El parche de JSON Server Auth rechaza claves que no cumplan el formato hexadecimal de 64 caracteres (32 bytes); el servidor comprueba la variable antes de cargar el paquete de autenticación.
- `jsonwebtoken` 9.0.3 está fuera del rango declarado por JSON Server Auth 2.1.0 (`^8.5.1`), por lo que se conserva como override explícito. La compatibilidad comprobada es la necesaria para registro, login, firma y verificación en este proyecto; no se actualizó el paquete original.
- Se probó que una firma con la clave fija anterior, un token manipulado y un token caducado reciben 401.
- CORS no reemplaza autenticación ni control de permisos. La API sigue abierta a registro y solo debe usarse con datos ficticios.
- No se añadió una base de datos ni un disco persistente. El sistema de archivos de Render Free es efímero: los cambios de CRUD en `db.json` pueden desaparecer al suspender, reiniciar o volver a desplegar. No usar este servicio para datos reales.

## Referencias

- [Render Web Services](https://render.com/docs/web-services)
- [Límites de Render Free](https://render.com/docs/free)
- [Discos persistentes de Render](https://render.com/docs/disks)
- [Render Postgres](https://render.com/docs/postgresql)
- [Precios y límites de Supabase](https://supabase.com/pricing)
- [Facturación y cuotas de Supabase](https://supabase.com/docs/guides/platform/billing-on-supabase)
- [Precios y límites de Neon](https://neon.tech/pricing)
- [Scale to Zero de Neon](https://neon.tech/docs/introduction/scale-to-zero)
