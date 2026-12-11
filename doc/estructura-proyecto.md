# Estructura prevista (no creada todavía)

```text
kartera/
├── AGENTS.md
├── README.md
├── .gitignore
├── back/
│   ├── db.json
│   ├── package.json
│   ├── package-lock.json
│   ├── routes.json
│   ├── servidor.bat
│   ├── servidor-jwt.bat
│   ├── LEEME.md
│   └── LEEME-JWT.md
├── front/
│   ├── index.html
│   ├── css/estilos.css
│   ├── img/logo.svg
│   ├── js/
│   │   ├── app.js
│   │   ├── environment.js
│   │   ├── karteraApp.mjs
│   │   ├── componentes/
│   │   │   ├── modal.html / modal.mjs
│   │   │   ├── paginador.html / paginador.mjs
│   │   │   └── select-categorias.html / select-categorias.mjs
│   │   ├── servicios/
│   │   │   ├── movimientos.mjs
│   │   │   ├── categorias.mjs
│   │   │   └── usuarios.mjs
│   │   └── lib/http.mjs
│   └── paginas/
│       ├── cuadro_mandos.html / cuadro_mandos.mjs
│       ├── movimientos.html / movimientos.mjs
│       ├── categorias.html / categorias.mjs
│       ├── fechas.html / fechas.mjs
│       ├── listado-categorias.html / listado-categorias.mjs
│       └── login.html / login.mjs
└── doc/
```
Cada pareja separada por `/` representa dos archivos. `front/` y `back/` se crearán cuando se apruebe la fase correspondiente. Los módulos junto a HTML y las carpetas servicios/lib son una adaptación propuesta; no todos existen físicamente en la referencia. Los archivos JWT se incorporarán tras resolver los permisos. `package-lock.json` se generará con npm, no manualmente.
