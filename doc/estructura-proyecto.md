# Estructura actual del proyecto

```text
kartera/
├── AGENTS.md
├── README.md
├── .gitignore
├── .github/workflows/pages.yml
├── back/
│   ├── package.json
│   ├── package-lock.json
│   ├── db.json
│   ├── routes.json
│   ├── LEEME-JWT.md
│   ├── server.js
│   ├── patches/
│   │   └── json-server-auth+2.1.0.patch
│   └── test/
│       └── server.test.js
├── front/
│   ├── index.html
│   ├── css/estilos.css
│   ├── img/logo.svg
│   ├── js/
│   │   ├── app.js
│   │   ├── karteraApp.mjs
│   │   ├── environment.js
│   │   ├── lib/http.mjs
│   │   ├── sesion.mjs
│   │   ├── paginas/
│   │   │   ├── categorias.mjs
│   │   │   ├── autenticacion.mjs
│   │   │   ├── inicio.mjs
│   │   │   ├── listados.mjs
│   │   │   └── movimientos.mjs
│   │   └── servicios/
│   │       ├── auth.mjs
│   │       ├── categorias.mjs
│   │       └── movimientos.mjs
│   └── paginas/
│       ├── inicio.html
│       ├── movimientos.html
│       ├── listados.html
│       ├── mas.html
│       ├── categorias.html
│       ├── login.html
│       └── registro.html
└── doc/
```
La fase 2 creó `front/` con interfaz estática. La fase 3 añadió `back/`, el modelo de datos, permisos JWT y los módulos Fetch separados. La fase 4 añadió el módulo de página de movimientos. La fase 5 añadió el módulo de categorías y la sincronización del selector. La preparación de despliegue añadió el aislamiento de datos, CORS y la entrada del servidor. La fase 8, adelantada, añadió login, registro, gestión visual de sesión y protección de navegación. La fase 6 conecta Listados a los servicios existentes mediante filtros, orden y paginación por URL. La fase 7 añade `inicio.mjs` para el dashboard real.
