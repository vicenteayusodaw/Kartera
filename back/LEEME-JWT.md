# API de Kartera

La API se ejecuta en `http://localhost:3000` con JSON Server 0.17.4 y JSON Server Auth 2.1.0.

## Arranque

```powershell
cd back
npm install
npm run api
```

## Permisos

El archivo `routes.json` aplica permisos mediante la sintaxis de JSON Server Auth:

- `/660/movimientos*`: usuarios autenticados pueden leer y escribir movimientos.
- `/660/categorias*`: usuarios autenticados pueden leer y escribir categorías.
- `/600/users*`: solo el propietario puede leer o escribir su usuario.

Los recursos quedan sin acceso público. Los endpoints `/register` y `/login` siguen disponibles para crear la cuenta de demostración y obtener el token.

## Cuenta de demostración

La cuenta se crea por API con `POST /register`. El servidor guarda la contraseña con hash; no se añade la contraseña en texto plano a `db.json`.

## Uso del token

Después de iniciar sesión, enviar el token en cada petición protegida:

```http
Authorization: Bearer <token>
```

El cierre de sesión de la interfaz se implementará en una fase posterior. Eliminar el token de `sessionStorage` no revoca un JWT emitido.
