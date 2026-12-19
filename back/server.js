const path = require("node:path");
const crypto = require("node:crypto");
const jsonServer = require("json-server");

const ORIGENES_LOCALES = [
    "http://127.0.0.1:5500",
    "http://localhost:5500"
];
const RECURSOS_PROTEGIDOS = new Set(["movimientos", "categorias"]);
const TIPOS_MOVIMIENTO = new Set(["ingreso", "gasto"]);
const FORMATO_SECRETO_JWT = /^[a-f0-9]{64}$/i;

//-------------------------------------------
// Preparar una clave JWT segura para la API
//-------------------------------------------
function prepararSecretoJwt() {
    if (!process.env.JWT_SECRET && process.env.NODE_ENV !== "production") {
        process.env.JWT_SECRET = crypto.randomBytes(32).toString("hex");
    }

    if (!FORMATO_SECRETO_JWT.test(process.env.JWT_SECRET || "")) {
        throw new Error(
            "JWT_SECRET es obligatorio y debe contener 64 caracteres hexadecimales."
        );
    }
}

//-------------------------------------------
// Configurar CORS para los orígenes permitidos
//-------------------------------------------
function crearMiddlewareCors(origenesPermitidos) {
    const origenes = new Set(origenesPermitidos);

    return function controlarOrigen(req, res, next) {
        const origen = req.headers.origin;

        if (!origen) {
            next();
            return;
        }

        if (!origenes.has(origen)) {
            res.status(403).jsonp("Origen no permitido por CORS.");
            return;
        }

        res.setHeader("Access-Control-Allow-Origin", origen);
        res.setHeader("Vary", "Origin");
        res.setHeader(
            "Access-Control-Allow-Methods",
            "GET, POST, PUT, PATCH, DELETE, OPTIONS"
        );
        res.setHeader(
            "Access-Control-Allow-Headers",
            "Accept, Content-Type, Authorization"
        );
        res.setHeader(
            "Access-Control-Expose-Headers",
            "X-Total-Count, Link"
        );

        if (req.method === "OPTIONS") {
            res.sendStatus(204);
            return;
        }

        next();
    };
}

//-------------------------------------------
// Limitar movimientos y categorías a su usuario
//-------------------------------------------
function protegerDatosUsuario(req, res, next) {
    const url = new URL(req.url, "http://localhost");
    const segmentos = url.pathname.split("/").filter(Boolean);
    const recurso = segmentos[0];
    const id = segmentos[1];

    if (!RECURSOS_PROTEGIDOS.has(recurso)) {
        next();
        return;
    }

    const idUsuario = Number(req.claims && req.claims.sub);

    if (!Number.isSafeInteger(idUsuario) || idUsuario < 1) {
        res.status(401).jsonp("No se pudo identificar al usuario autenticado.");
        return;
    }

    if (segmentos.length > 2) {
        res.status(404).jsonp("No se encontró el recurso solicitado.");
        return;
    }

    if (["POST", "PUT", "PATCH"].includes(req.method)
        && (!req.body || typeof req.body !== "object" || Array.isArray(req.body))) {
        res.status(400).jsonp("El cuerpo debe ser un objeto JSON.");
        return;
    }

    if (req.method === "GET"
        && (url.searchParams.has("_embed") || url.searchParams.has("_expand"))) {
        res.status(400).jsonp("No se permiten expansiones entre recursos.");
        return;
    }

    if (req.method === "GET" && !id) {
        delete req.query.userId;
        req.query.userId = String(idUsuario);
        next();
        return;
    }

    if (req.method === "POST") {
        if (recurso === "categorias"
            && !validarCategoria(req, res, null, idUsuario)) {
            return;
        }

        if (recurso === "movimientos"
            && !validarMovimiento(req, res, null, idUsuario)) {
            return;
        }

        req.body.userId = idUsuario;
        next();
        return;
    }

    if (id && ["GET", "PUT", "PATCH", "DELETE"].includes(req.method)) {
        const registro = req.app.db.get(recurso).getById(id).value();

        if (!registro || String(registro.userId) !== String(idUsuario)) {
            res.status(404).jsonp("No se encontró el recurso solicitado.");
            return;
        }

        if (req.method === "PUT" || req.method === "PATCH") {
            const validar = recurso === "categorias"
                ? validarCategoria(req, res, registro, idUsuario)
                : recurso === "movimientos"
                    ? validarMovimiento(req, res, registro, idUsuario)
                    : true;

            if (!validar) {
                return;
            }

            req.body.userId = idUsuario;
        }

        if (req.method === "DELETE"
            && recurso === "categorias"
            && tieneMovimientosAsociados(req, id, idUsuario)) {
            res.status(409).jsonp(
                "No se puede eliminar una categoría con movimientos asociados."
            );
            return;
        }

        next();
        return;
    }

    next();
}

//-------------------------------------------
// Comprobar que la categoría pertenece al usuario
//-------------------------------------------
function categoriaPropia(req, categoriaId, idUsuario) {
    const categoria = req.app.db.get("categorias")
        .getById(Number(categoriaId))
        .value();

    return Boolean(categoria)
        && String(categoria.userId) === String(idUsuario);
}

//-------------------------------------------
// Validar una categoría y su nombre único por usuario
//-------------------------------------------
function validarCategoria(req, res, categoriaActual, idUsuario) {
    const datos = req.method === "PATCH"
        ? Object.assign({}, categoriaActual, req.body)
        : req.body;

    if (typeof datos.nombre !== "string" || !datos.nombre.trim()) {
        res.status(400).jsonp("El nombre de la categoría es obligatorio.");
        return false;
    }

    if (datos.descripcion !== undefined
        && typeof datos.descripcion !== "string") {
        res.status(400).jsonp("La descripción debe ser texto.");
        return false;
    }

    const nombre = datos.nombre.trim().toLocaleLowerCase("es");
    const duplicada = req.app.db.get("categorias").value().some(function(categoria) {
        return String(categoria.userId) === String(idUsuario)
            && String(categoria.id) !== String(categoriaActual && categoriaActual.id)
            && typeof categoria.nombre === "string"
            && categoria.nombre.trim().toLocaleLowerCase("es") === nombre;
    });

    if (duplicada) {
        res.status(409).jsonp("Ya existe una categoría con ese nombre.");
        return false;
    }

    if (req.body.nombre !== undefined) {
        req.body.nombre = req.body.nombre.trim();
    }

    return true;
}

//-------------------------------------------
// Validar los campos obligatorios del movimiento
//-------------------------------------------
function validarMovimiento(req, res, movimientoActual, idUsuario) {
    const datos = req.method === "PATCH"
        ? Object.assign({}, movimientoActual, req.body)
        : req.body;
    const concepto = typeof datos.concepto === "string"
        ? datos.concepto.trim()
        : "";
    const importe = datos.importe;
    const importeEnCentimos = Math.round(importe * 100);
    const importeValido = typeof importe === "number"
        && Number.isFinite(importe)
        && importe > 0
        && Number.isSafeInteger(importeEnCentimos)
        && Math.abs(importe - importeEnCentimos / 100) < 0.000001;
    const categoriaId = Number(datos.categoriaId);

    if (!concepto) {
        res.status(400).jsonp("El concepto del movimiento es obligatorio.");
        return false;
    }

    if (!importeValido) {
        res.status(400).jsonp("El importe debe ser positivo y tener hasta dos decimales.");
        return false;
    }

    if (!TIPOS_MOVIMIENTO.has(datos.tipo)) {
        res.status(400).jsonp("Selecciona un tipo de movimiento válido.");
        return false;
    }

    if (!fechaCalendarioValida(datos.fecha)) {
        res.status(400).jsonp("Introduce una fecha válida.");
        return false;
    }

    if (!Number.isSafeInteger(categoriaId)
        || categoriaId < 1
        || !categoriaPropia(req, categoriaId, idUsuario)) {
        res.status(400).jsonp("Selecciona una categoría de tu cuenta.");
        return false;
    }

    if (req.body.concepto !== undefined) {
        req.body.concepto = concepto;
    }

    if (req.body.categoriaId !== undefined) {
        req.body.categoriaId = categoriaId;
    }

    return true;
}

//-------------------------------------------
// Comprobar una fecha ISO de calendario
//-------------------------------------------
function fechaCalendarioValida(fecha) {
    if (typeof fecha !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
        return false;
    }

    const fechaObjeto = new Date(`${fecha}T00:00:00.000Z`);

    return Number.isFinite(fechaObjeto.getTime())
        && fechaObjeto.toISOString().slice(0, 10) === fecha;
}

//-------------------------------------------
// Evitar que el borrado de una categoría elimine movimientos relacionados
//-------------------------------------------
function tieneMovimientosAsociados(req, categoriaId, idUsuario) {
    return req.app.db.get("movimientos").value().some(function(movimiento) {
        return String(movimiento.userId) === String(idUsuario)
            && String(movimiento.categoriaId) === String(categoriaId);
    });
}

//-------------------------------------------
// Evitar rutas de JSON Server que exponen toda la base
//-------------------------------------------
function limitarRutasApi(req, res, next) {
    const ruta = new URL(req.url, "http://localhost").pathname;
    const segmentos = ruta.split("/").filter(Boolean);
    const recursoProtegido = RECURSOS_PROTEGIDOS.has(segmentos[0]);
    const usuarioPropio = segmentos[0] === "users"
        && segmentos.length === 2
        && req.claims
        && String(req.claims.sub) === segmentos[1]
        && ["GET", "PUT", "PATCH", "DELETE"].includes(req.method);
    const rutaAutenticacion = ["/login", "/signin", "/register", "/signup"]
        .includes(ruta);

    if ((recursoProtegido && ["GET", "POST", "PUT", "PATCH", "DELETE"]
        .includes(req.method))
        || usuarioPropio
        || (rutaAutenticacion && req.method === "POST")) {
        next();
        return;
    }

    res.status(404).jsonp("Ruta no encontrada.");
}

//-------------------------------------------
// Crear la aplicación con JSON Server Auth
//-------------------------------------------
function crearServidor(opciones) {
    prepararSecretoJwt();

    const configuracion = opciones || {};
    const archivoDatos = configuracion.archivoDatos
        || path.join(__dirname, "db.json");
    const origenesPermitidos = configuracion.origenesPermitidos
        || (process.env.CORS_ORIGIN
            ? process.env.CORS_ORIGIN.split(",").map(function(origen) {
                return origen.trim();
            }).filter(Boolean)
            : ORIGENES_LOCALES);
    const app = jsonServer.create();
    const router = jsonServer.router(archivoDatos);
    const auth = require("json-server-auth");

    app.db = router.db;
    app.use(crearMiddlewareCors(origenesPermitidos));
    app.use(jsonServer.defaults({ noCors: true }));
    app.use(jsonServer.bodyParser);
    app.use(jsonServer.rewriter(require("./routes.json")));
    app.use(auth);
    app.use(protegerDatosUsuario);
    app.use(limitarRutasApi);
    app.use(router);

    return app;
}

//-------------------------------------------
// Iniciar la API local o en Render
//-------------------------------------------
if (require.main === module) {
    if (process.env.NODE_ENV === "production"
        && !FORMATO_SECRETO_JWT.test(process.env.JWT_SECRET || "")) {
        console.error(
            "Inicio bloqueado: JWT_SECRET es obligatorio y debe contener " +
            "64 caracteres hexadecimales."
        );
        process.exitCode = 1;
    } else {
        const puerto = Number(process.env.PORT || 3000);
        const app = crearServidor();

        app.listen(puerto, "0.0.0.0", function() {
            console.log(`API de Kartera disponible en el puerto ${puerto}`);
        });
    }
}

module.exports = { crearServidor, prepararSecretoJwt };
