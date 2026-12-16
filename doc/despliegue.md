# Preparación de despliegue: GitHub Pages y Render

## Estado

La rama `dev` contiene los cambios de preparación y las comprobaciones locales de JWT, permisos, CORS y dependencias. El servicio de Render no se ha creado ni desplegado y no se modificó el workflow de GitHub Pages.

La solución mantiene `json-server` 0.17.4 y `json-server-auth` 2.1.0, fija su dependencia indirecta `jsonwebtoken` en 9.0.3 y aplica mediante `patch-package` un cambio reproducible para leer `JWT_SECRET`. La instalación limpia aplicó el parche; las pruebas cubren firma/verificación JWT, la antigua clave, tokens manipulados/caducados, aislamiento de datos, CRUD, CORS y arranques de producción. `npm audit` informó cero vulnerabilidades.

El despliegue sigue siendo educativo. No introduzcas datos financieros reales: Render Free usa almacenamiento efímero y los datos JSON pueden perderse al suspender, reiniciar o volver a desplegar. JSON Server no sustituye una base de datos de producción.

## Arquitectura

- GitHub Actions conserva la publicación de `front/` en GitHub Pages desde `main`.
- La API JSON Server se configura como Web Service Node en Render, con raíz `back/`.
- El frontend local usa `http://localhost:3000`; el frontend publicado debe usar la URL HTTPS asignada por Render.
- CORS permite el origen de Pages indicado en `CORS_ORIGIN`, sin comodines ni credenciales. El token se envía en `Authorization: Bearer`.
- El servidor obtiene `userId` del token, limita por propietario los movimientos y categorías, valida las categorías relacionadas y bloquea `/db` y expansiones entre recursos.
- `npm run api` conserva el arranque local; si no hay `JWT_SECRET`, crea uno temporal en memoria. `npm start` es el comando de producción y falla si `JWT_SECRET` falta o no tiene 64 caracteres hexadecimales.
- `postinstall` ejecuta `patch-package`; por eso el comando de instalación en Render incluye dependencias de desarrollo.

## Valores exactos de Render

Al crear el servicio, usa:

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

Render asignará el hostname público al crear el servicio. Si el nombre `kartera-api` está disponible, la URL será `https://kartera-api.onrender.com`; de lo contrario, usa la URL real asignada. Después de crear el servicio y con autorización, reemplaza el endpoint previsto en [front/js/environment.js](../front/js/environment.js) por esa URL HTTPS. La URL pública de Pages es `https://vicenteayusodaw.github.io/Kartera/`; para `CORS_ORIGIN` se usa solo el origen `https://vicenteayusodaw.github.io`, sin `/Kartera/`.

No es posible conocer de antemano ni garantizar el hostname de Render. Tampoco se ha probado TLS o CORS desde un servicio Render real. Las pruebas locales solo validan que la API responde con el origen HTTPS configurado; tras autorizar y crear el servicio, hay que comprobar en navegador que el certificado HTTPS es válido y que el preflight y las solicitudes desde Pages funcionan.

## Seguridad y alcance

- El parche de JSON Server Auth rechaza claves que no cumplan el formato hexadecimal de 64 caracteres (32 bytes); el servidor comprueba la variable antes de cargar el paquete de autenticación.
- `jsonwebtoken` 9.0.3 está fuera del rango declarado por JSON Server Auth 2.1.0 (`^8.5.1`), por lo que se conserva como override explícito. La compatibilidad comprobada es la necesaria para registro, login, firma y verificación en este proyecto; no se actualizó el paquete original.
- Se probó que una firma con la clave fija anterior, un token manipulado y un token caducado reciben 401.
- CORS no reemplaza autenticación ni control de permisos. La API sigue abierta a registro y solo debe usarse con datos ficticios.
- No se añadió una base de datos, limitación de peticiones ni almacenamiento persistente. El plan Free puede suspender el servicio y perder los cambios en `db.json`.

## Referencias

- [Render Web Services](https://render.com/docs/web-services)
- [Límites de Render Free](https://render.com/docs/free)
