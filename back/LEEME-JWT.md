# API de Kartera

La API local se ejecuta en `http://localhost:3000` con JSON Server 0.17.4 y JSON Server Auth 2.1.0.

## Arranque local

```powershell
cd back
npm ci
npm run api
```

`npm run api` usa `PORT` si está definida y, en caso contrario, el puerto local 3000. En local, si falta `JWT_SECRET`, se genera una clave aleatoria temporal en memoria. No se guarda ni se imprime; los tokens emitidos dejan de ser válidos al reiniciar el servidor.

## Clave JWT y dependencias

JSON Server Auth 2.1.0 no ofrece una opción para cambiar su clave fija. El parche versionado en `patches/json-server-auth+2.1.0.patch` hace que el paquete lea `JWT_SECRET` y rechace valores que no sean 64 caracteres hexadecimales. `postinstall` ejecuta `patch-package`, también durante `npm ci`.

El override de npm fija únicamente la dependencia indirecta `jsonwebtoken` en 9.0.3. Se mantienen `json-server` 0.17.4 y `json-server-auth` 2.1.0. La integración con registro, login, firma y verificación se comprobó en las pruebas del backend.

En producción, `npm start` no arranca si falta `JWT_SECRET` o no tiene el formato esperado. Genera en una máquina local una clave nueva con:

```powershell
node -e "process.stdout.write(require('crypto').randomBytes(32).toString('hex'))"
```

Introduce el resultado directamente como variable de entorno en Render; no lo guardes en el repositorio, archivos `.env`, documentación, capturas ni mensajes. `.env` está excluido por `.gitignore`.

## Permisos

El archivo `routes.json` aplica permisos mediante la sintaxis de JSON Server Auth:

- `/660/movimientos*` y `/660/categorias*`: exigen autenticación; `server.js` añade el aislamiento por propietario que el permiso 660 no proporciona por sí solo.
- `/600/users*`: solo el propietario puede leer o escribir su usuario.

Las altas y ediciones reciben el `userId` del token validado. Las consultas de colección se limitan a ese usuario y se comprueba la propiedad en lecturas individuales, ediciones y borrados. Las relaciones de movimientos solo pueden apuntar a categorías de la misma cuenta. Se bloquean `/db` y las expansiones que podrían exponer otras colecciones.

Los endpoints `/register` y `/login` siguen disponibles. Todas las cuentas y transacciones de demostración deben ser ficticias.

## Cuenta de demostración

La cuenta se crea por API con `POST /register`. El servidor guarda la contraseña con hash; no se añade la contraseña en texto plano a `db.json`.

## Uso del token

Después de iniciar sesión, enviar el token en cada petición protegida:

```http
Authorization: Bearer <token>
```

El cierre de sesión de la interfaz se implementará en una fase posterior. Eliminar el token de `sessionStorage` no revoca un JWT emitido.

## Límites de uso

Movimientos y categorías se aíslan en el servidor por el `userId` derivado del token; no se confía en el identificador enviado por el cliente. Se verifican también las relaciones de categoría y se bloquean `/db` y las expansiones entre recursos.

Esta API educativa usa JSON Server y almacenamiento local en archivo: Render Free no ofrece persistencia fiable para `db.json`, y los datos pueden perderse al reiniciar, suspender o volver a desplegar el servicio. No debe recibir información financiera real; usa únicamente cuentas y transacciones ficticias. Consulta el estado y las limitaciones del servicio activo en [../doc/despliegue.md](../doc/despliegue.md).
