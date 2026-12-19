# Despliegue de GitHub Pages y Render

## Estado comprobado (19/12/2026)

La fase 7 se publicó desde `main` mediante el commit `3b6a249`; GitHub Actions #10 terminó con éxito y Pages sirve el dashboard dinámico. Desde Pages se comprobaron los indicadores históricos, alta/edición/borrado de ingresos y gastos, gráficas, actividad reciente y aislamiento entre dos cuentas ficticias. Los recursos del dashboard versionados con `v=fase7-dashboard-1` respondieron HTTP 200 en una carga nueva, sin errores de caché.

Render sigue activo en `https://kartera-api.onrender.com`: `/660/categorias` sin token devolvió el HTTP 401 esperado y el preflight OPTIONS desde el origen de Pages respondió HTTP 204 con el origen exacto permitido. Se eliminaron los movimientos, categorías y cuentas ficticios creados para la prueba; las respuestas DELETE fueron HTTP 200 y los logins posteriores HTTP 400. No se modificaron JWT, dependencias, modelo ni `pages.yml`.

## Historial de comprobaciones (17/12/2026)

GitHub Pages está publicado en `https://vicenteayusodaw.github.io/Kartera/` y respondió HTTP 200. La API de Render está activa en `https://kartera-api.onrender.com`. Desde el origen real de Pages, una petición Fetch a `/categorias` sin token llegó a la API y recibió HTTP 401; esto confirma que HTTPS y CORS permiten la comunicación y que el endpoint protegido exige autenticación. El preflight de Pages respondió HTTP 204 con el origen exacto permitido.

El commit `da1e622` de fase 5 está publicado en Pages; la ejecución #3 del workflow «Desplegar Kartera» terminó con éxito. La fase 8 se publicó en `43e1c32`; la ejecución #4 también terminó correctamente. Desde Pages se probaron registro con inicio automático, login, logout, persistencia, rutas privadas, errores de credenciales, CRUD de categorías y movimientos, bloqueo de borrado de categorías en uso, sincronización del selector y aislamiento entre dos usuarios ficticios. Se eliminaron los movimientos, categorías y cuentas temporales. No se modificó el workflow de Pages.

La interfaz publicada se comprobó en Pages en anchuras CSS de 320, 390, 768 y 1440 px, sin desbordamiento horizontal; la navegación inferior móvil y el menú lateral de escritorio se mostraron en sus rangos correspondientes. Render respondió desde Pages; `/categorias` sin token devolvió el HTTP 401 esperado. La prueba de credenciales incorrectas devolvió HTTP 400 y mostró un mensaje comprensible. No se modificaron JWT, dependencias ni `pages.yml`.

La solución mantiene `json-server` 0.17.4 y `json-server-auth` 2.1.0, fija su dependencia indirecta `jsonwebtoken` en 9.0.3 y aplica mediante `patch-package` un cambio reproducible para leer `JWT_SECRET`. Las pruebas locales cubren firma/verificación JWT, tokens manipulados/caducados, aislamiento de datos, CRUD y arranques de producción; `npm audit` informó cero vulnerabilidades.

**Persistencia:** Render Free usa almacenamiento efímero. Los cambios escritos en `db.json` no son almacenamiento duradero y pueden perderse al reiniciar, suspender o volver a desplegar el servicio. No hay una base de datos persistente configurada. Usa únicamente cuentas y movimientos ficticios; no introduzcas datos financieros reales.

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

## Seguridad y alcance

- El parche de JSON Server Auth rechaza claves que no cumplan el formato hexadecimal de 64 caracteres (32 bytes); el servidor comprueba la variable antes de cargar el paquete de autenticación.
- `jsonwebtoken` 9.0.3 está fuera del rango declarado por JSON Server Auth 2.1.0 (`^8.5.1`), por lo que se conserva como override explícito. La compatibilidad comprobada es la necesaria para registro, login, firma y verificación en este proyecto; no se actualizó el paquete original.
- Se probó que una firma con la clave fija anterior, un token manipulado y un token caducado reciben 401.
- CORS no reemplaza autenticación ni control de permisos. La API sigue abierta a registro y solo debe usarse con datos ficticios.
- No se añadió una base de datos ni un disco persistente. El sistema de archivos de Render Free es efímero: los cambios de CRUD en `db.json` pueden desaparecer al suspender, reiniciar o volver a desplegar. No usar este servicio para datos reales.

## Referencias

- [Render Web Services](https://render.com/docs/web-services)
- [Límites de Render Free](https://render.com/docs/free)
