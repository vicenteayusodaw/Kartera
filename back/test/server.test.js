const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { test } = require("node:test");
const jwt = require("jsonwebtoken");
const CLAVE_JWT_ANTIGUA = "json-server-auth-123456";
process.env.JWT_SECRET = crypto.randomBytes(32).toString("hex");

const { crearServidor, prepararSecretoJwt } = require("../server");

//-------------------------------------------
// Comprobar la configuración segura de JWT
//-------------------------------------------
test("rechaza secretos ausentes o con formato inseguro", function() {
    const secretoOriginal = process.env.JWT_SECRET;
    const entornoOriginal = process.env.NODE_ENV;

    process.env.NODE_ENV = "production";
    delete process.env.JWT_SECRET;
    assert.throws(prepararSecretoJwt, /JWT_SECRET es obligatorio/);

    process.env.JWT_SECRET = "clave-insegura";
    assert.throws(prepararSecretoJwt, /64 caracteres hexadecimales/);

    process.env.JWT_SECRET = secretoOriginal;
    if (entornoOriginal === undefined) {
        delete process.env.NODE_ENV;
    } else {
        process.env.NODE_ENV = entornoOriginal;
    }
});

//-------------------------------------------
// Comprobar separación de datos y CORS
//-------------------------------------------
test("protege los datos por usuario y valida el origen CORS", async function(t) {
    const directorioTemporal = fs.mkdtempSync(
        path.join(os.tmpdir(), "kartera-api-")
    );
    const archivoDatos = path.join(directorioTemporal, "db.json");
    fs.writeFileSync(archivoDatos, JSON.stringify({
        users: [],
        categorias: [],
        movimientos: []
    }));

    const app = crearServidor({
        archivoDatos,
        origenesPermitidos: ["http://localhost:5500"]
    });
    const servidor = app.listen(0, "127.0.0.1");

    await new Promise(function(resolve) {
        servidor.once("listening", resolve);
    });

    t.after(async function() {
        servidor.closeAllConnections();
        await new Promise(function(resolve) {
            servidor.close(resolve);
        });
        fs.rmSync(directorioTemporal, { recursive: true, force: true });
    });

    const base = `http://127.0.0.1:${servidor.address().port}`;

    function solicitar(ruta, metodo, token, cuerpo, origen) {
        const headers = { Accept: "application/json" };

        if (token) {
            headers.Authorization = `Bearer ${token}`;
        }

        if (cuerpo !== undefined) {
            headers["Content-Type"] = "application/json";
        }

        if (origen) {
            headers.Origin = origen;
        }

        return fetch(`${base}${ruta}`, {
            method: metodo,
            headers,
            body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo)
        });
    }

    async function registrar(email) {
        const respuesta = await solicitar("/register", "POST", undefined, {
            email,
            password: "clave-ficticia"
        });

        assert.equal(respuesta.status, 201);
        return respuesta.json();
    }

    const usuario1 = await registrar("usuario1@example.test");
    const usuario2 = await registrar("usuario2@example.test");
    const inicioSesion = await solicitar("/login", "POST", undefined, {
        email: "usuario1@example.test",
        password: "clave-ficticia"
    });

    assert.equal(inicioSesion.status, 200);
    const sesion = await inicioSesion.json();
    assert.equal(
        String(jwt.verify(sesion.accessToken, process.env.JWT_SECRET).sub),
        String(usuario1.user.id)
    );

    const solicitudConLogin = await solicitar(
        "/categorias",
        "GET",
        sesion.accessToken
    );
    assert.equal(solicitudConLogin.status, 200);

    const tokenClaveAntigua = jwt.sign(
        { sub: usuario1.user.id },
        CLAVE_JWT_ANTIGUA,
        { expiresIn: "1h" }
    );
    const tokenFalsificado = await solicitar(
        "/categorias",
        "GET",
        tokenClaveAntigua
    );
    assert.equal(tokenFalsificado.status, 401);

    const partesToken = sesion.accessToken.split(".");
    partesToken[2] = (partesToken[2][0] === "a" ? "b" : "a")
        + partesToken[2].slice(1);
    const tokenManipulado = await solicitar(
        "/categorias",
        "GET",
        partesToken.join(".")
    );
    assert.equal(tokenManipulado.status, 401);

    const tokenCaducado = jwt.sign(
        { sub: usuario1.user.id },
        process.env.JWT_SECRET,
        { expiresIn: -1 }
    );
    const solicitudCaducada = await solicitar(
        "/categorias",
        "GET",
        tokenCaducado
    );
    assert.equal(solicitudCaducada.status, 401);

    const perfilPropio = await solicitar(
        `/users/${usuario1.user.id}`,
        "GET",
        usuario1.accessToken
    );
    assert.equal(perfilPropio.status, 200);

    const perfilAjeno = await solicitar(
        `/users/${usuario1.user.id}`,
        "GET",
        usuario2.accessToken
    );
    assert.equal(perfilAjeno.status, 403);

    const sinToken = await solicitar("/categorias", "GET");
    assert.equal(sinToken.status, 401);

    const altaUsuario1 = await solicitar(
        "/categorias",
        "POST",
        usuario1.accessToken,
        { nombre: "Ficticia 1", descripcion: "" }
    );
    assert.equal(altaUsuario1.status, 201);
    const categoriaUsuario1 = await altaUsuario1.json();
    assert.equal(categoriaUsuario1.userId, usuario1.user.id);

    const listaUsuario1 = await solicitar(
        "/categorias?_page=1&_limit=5",
        "GET",
        usuario1.accessToken,
        undefined,
        "http://localhost:5500"
    );
    assert.equal(listaUsuario1.status, 200);
    assert.equal((await listaUsuario1.json())[0].id, categoriaUsuario1.id);
    assert.equal(listaUsuario1.headers.get("x-total-count"), "1");
    assert.equal(
        listaUsuario1.headers.get("access-control-expose-headers"),
        "X-Total-Count, Link"
    );

    const expansionColeccion = await solicitar(
        "/categorias?_expand=user",
        "GET",
        usuario1.accessToken
    );
    assert.equal(expansionColeccion.status, 400);

    const expansionIndividual = await solicitar(
        `/categorias/${categoriaUsuario1.id}?_expand=user`,
        "GET",
        usuario1.accessToken
    );
    assert.equal(expansionIndividual.status, 400);

    const listaUsuario2 = await solicitar(
        `/categorias?userId=${usuario1.user.id}&_page=1&_limit=5`,
        "GET",
        usuario2.accessToken
    );
    assert.equal(listaUsuario2.status, 200);
    assert.deepEqual(await listaUsuario2.json(), []);
    assert.equal(listaUsuario2.headers.get("x-total-count"), "0");

    const accesoAjeno = await solicitar(
        `/categorias/${categoriaUsuario1.id}`,
        "GET",
        usuario2.accessToken
    );
    assert.equal(accesoAjeno.status, 404);

    const edicionAjena = await solicitar(
        `/categorias/${categoriaUsuario1.id}`,
        "PUT",
        usuario2.accessToken,
        { nombre: "No autorizada", descripcion: "" }
    );
    assert.equal(edicionAjena.status, 404);

    const borradoAjeno = await solicitar(
        `/categorias/${categoriaUsuario1.id}`,
        "DELETE",
        usuario2.accessToken
    );
    assert.equal(borradoAjeno.status, 404);

    const edicionPropia = await solicitar(
        `/categorias/${categoriaUsuario1.id}`,
        "PUT",
        usuario1.accessToken,
        { nombre: "Ficticia editada", descripcion: "" }
    );
    assert.equal(edicionPropia.status, 200);
    assert.equal((await edicionPropia.json()).userId, usuario1.user.id);

    const altaConPropietarioFalso = await solicitar(
        "/categorias",
        "POST",
        usuario2.accessToken,
        {
            nombre: "Ficticia 2",
            descripcion: "",
            userId: usuario1.user.id
        }
    );
    assert.equal(altaConPropietarioFalso.status, 201);
    const categoriaUsuario2 = await altaConPropietarioFalso.json();
    assert.equal(categoriaUsuario2.userId, usuario2.user.id);

    const listaCategoriasUsuario2 = await solicitar(
        "/categorias",
        "GET",
        usuario2.accessToken
    );
    assert.deepEqual(
        (await listaCategoriasUsuario2.json()).map(function(categoria) {
            return categoria.id;
        }),
        [categoriaUsuario2.id]
    );

    const movimientoConCategoriaAjena = await solicitar(
        "/movimientos",
        "POST",
        usuario2.accessToken,
        {
            concepto: "Dato ficticio",
            importe: 1,
            tipo: "gasto",
            fecha: "2026-12-01",
            categoriaId: categoriaUsuario1.id
        }
    );
    assert.equal(movimientoConCategoriaAjena.status, 400);

    const movimientoUsuario2 = await solicitar(
        "/movimientos",
        "POST",
        usuario2.accessToken,
        {
            concepto: "Dato ficticio",
            importe: 1,
            tipo: "gasto",
            fecha: "2026-12-01",
            categoriaId: categoriaUsuario2.id
        }
    );
    assert.equal(movimientoUsuario2.status, 201);
    const datosMovimiento = await movimientoUsuario2.json();

    const listaMovimientosAjena = await solicitar(
        "/movimientos",
        "GET",
        usuario1.accessToken
    );
    assert.deepEqual(await listaMovimientosAjena.json(), []);

    const consultaConPropietarioFalso = await solicitar(
        `/movimientos?userId=${usuario1.user.id}&_page=1&_limit=5`,
        "GET",
        usuario2.accessToken
    );
    assert.equal(consultaConPropietarioFalso.status, 200);
    assert.deepEqual(
        (await consultaConPropietarioFalso.json()).map(function(movimiento) {
            return movimiento.id;
        }),
        [datosMovimiento.id]
    );
    assert.equal(consultaConPropietarioFalso.headers.get("x-total-count"), "1");

    const movimientosFiltradosEsperados = [
        {
            concepto: "Almuerzo (ficticio) 1",
            importe: 10,
            tipo: "gasto",
            fecha: "2026-12-03",
            categoriaId: categoriaUsuario1.id
        },
        {
            concepto: "Almuerzo (ficticio) 2",
            importe: 20,
            tipo: "gasto",
            fecha: "2026-12-05",
            categoriaId: categoriaUsuario1.id
        },
        {
            concepto: "Almuerzo (ficticio) 3",
            importe: 30,
            tipo: "gasto",
            fecha: "2026-12-08",
            categoriaId: categoriaUsuario1.id
        }
    ];

    for (const movimiento of movimientosFiltradosEsperados) {
        const altaMovimientoListado = await solicitar(
            "/movimientos",
            "POST",
            usuario1.accessToken,
            movimiento
        );
        assert.equal(altaMovimientoListado.status, 201);
    }

    const parametrosListado = new URLSearchParams({
        concepto_like: "Almuerzo \\(ficticio\\)",
        tipo: "gasto",
        categoriaId: String(categoriaUsuario1.id),
        fecha_gte: "2026-12-01",
        fecha_lte: "2026-12-31",
        _sort: "fecha",
        _order: "desc",
        _page: "1",
        _limit: "2"
    });
    const paginaListado = await solicitar(
        `/movimientos?${parametrosListado}`,
        "GET",
        usuario1.accessToken
    );
    assert.equal(paginaListado.status, 200);
    assert.equal(paginaListado.headers.get("x-total-count"), "3");
    assert.deepEqual(
        (await paginaListado.json()).map(function(movimiento) {
            return movimiento.fecha;
        }),
        ["2026-12-08", "2026-12-05"]
    );

    const parametrosSegundaPagina = new URLSearchParams({
        concepto_like: "Almuerzo \\(ficticio\\)",
        tipo: "gasto",
        categoriaId: String(categoriaUsuario1.id),
        fecha_gte: "2026-12-01",
        fecha_lte: "2026-12-31",
        _sort: "fecha",
        _order: "desc",
        _page: "2",
        _limit: "2"
    });
    const segundaPaginaListado = await solicitar(
        `/movimientos?${parametrosSegundaPagina}`,
        "GET",
        usuario1.accessToken
    );
    assert.equal(segundaPaginaListado.status, 200);
    assert.equal(segundaPaginaListado.headers.get("x-total-count"), "3");
    assert.deepEqual(
        (await segundaPaginaListado.json()).map(function(movimiento) {
            return movimiento.fecha;
        }),
        ["2026-12-03"]
    );

    const lecturaPropia = await solicitar(
        `/movimientos/${datosMovimiento.id}`,
        "GET",
        usuario2.accessToken
    );
    assert.equal(lecturaPropia.status, 200);

    const edicionMovimiento = await solicitar(
        `/movimientos/${datosMovimiento.id}`,
        "PUT",
        usuario2.accessToken,
        {
            concepto: "Dato ficticio editado",
            importe: 2,
            tipo: "gasto",
            fecha: "2026-12-02",
            categoriaId: categoriaUsuario2.id
        }
    );
    assert.equal(edicionMovimiento.status, 200);
    assert.equal((await edicionMovimiento.json()).userId, usuario2.user.id);

    const borradoMovimiento = await solicitar(
        `/movimientos/${datosMovimiento.id}`,
        "DELETE",
        usuario2.accessToken
    );
    assert.equal(borradoMovimiento.status, 200);

    const borradoCategoriaPropia = await solicitar(
        `/categorias/${categoriaUsuario2.id}`,
        "DELETE",
        usuario2.accessToken
    );
    assert.equal(borradoCategoriaPropia.status, 200);

    const accesoBaseDatos = await solicitar("/db", "GET", usuario1.accessToken);
    assert.equal(accesoBaseDatos.status, 404);

    const preflight = await solicitar(
        "/categorias",
        "OPTIONS",
        undefined,
        undefined,
        "http://localhost:5500"
    );
    assert.equal(preflight.status, 204);
    assert.equal(
        preflight.headers.get("access-control-allow-origin"),
        "http://localhost:5500"
    );
    assert.match(
        preflight.headers.get("access-control-allow-headers"),
        /Authorization/
    );

    const origenNoPermitido = await solicitar(
        "/categorias",
        "GET",
        usuario1.accessToken,
        undefined,
        "https://origen-ficticio.example"
    );
    assert.equal(origenNoPermitido.status, 403);
});

//-------------------------------------------
// Comprobar validaciones e integridad de categorías
//-------------------------------------------
test("rechaza duplicados y evita borrar movimientos al eliminar categorías", async function(t) {
    const directorioTemporal = fs.mkdtempSync(
        path.join(os.tmpdir(), "kartera-integridad-")
    );
    const archivoDatos = path.join(directorioTemporal, "db.json");
    fs.writeFileSync(archivoDatos, JSON.stringify({
        users: [],
        categorias: [],
        movimientos: []
    }));

    const app = crearServidor({ archivoDatos });
    const servidor = app.listen(0, "127.0.0.1");

    await new Promise(function(resolve) {
        servidor.once("listening", resolve);
    });

    t.after(async function() {
        servidor.closeAllConnections();
        await new Promise(function(resolve) {
            servidor.close(resolve);
        });
        fs.rmSync(directorioTemporal, { recursive: true, force: true });
    });

    const base = `http://127.0.0.1:${servidor.address().port}`;

    async function solicitar(ruta, metodo, token, cuerpo) {
        const headers = { Accept: "application/json" };

        if (token) {
            headers.Authorization = `Bearer ${token}`;
        }

        if (cuerpo !== undefined) {
            headers["Content-Type"] = "application/json";
        }

        const respuesta = await fetch(`${base}${ruta}`, {
            method: metodo,
            headers,
            body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo)
        });

        return {
            status: respuesta.status,
            datos: await respuesta.json().catch(function() {
                return null;
            })
        };
    }

    const altaUsuarioA = await solicitar("/register", "POST", undefined, {
        email: "integridad-a@example.test",
        password: "clave-ficticia"
    });
    const altaUsuarioB = await solicitar("/register", "POST", undefined, {
        email: "integridad-b@example.test",
        password: "clave-ficticia"
    });
    const tokenA = altaUsuarioA.datos.accessToken;
    const tokenB = altaUsuarioB.datos.accessToken;

    const altaCategoria = await solicitar("/categorias", "POST", tokenA, {
        nombre: "Alimentación",
        descripcion: ""
    });
    assert.equal(altaCategoria.status, 201);

    const categoriaDuplicada = await solicitar("/categorias", "POST", tokenA, {
        nombre: "  ALIMENTACIÓN ",
        descripcion: ""
    });
    assert.equal(categoriaDuplicada.status, 409);

    const categoriaMismoNombreOtroUsuario = await solicitar(
        "/categorias",
        "POST",
        tokenB,
        { nombre: "Alimentación", descripcion: "" }
    );
    assert.equal(categoriaMismoNombreOtroUsuario.status, 201);

    const segundaCategoriaA = await solicitar("/categorias", "POST", tokenA, {
        nombre: "Ocio",
        descripcion: ""
    });
    assert.equal(segundaCategoriaA.status, 201);

    const edicionDuplicada = await solicitar(
        `/categorias/${segundaCategoriaA.datos.id}`,
        "PUT",
        tokenA,
        { nombre: " ALIMENTACIÓN ", descripcion: "" }
    );
    assert.equal(edicionDuplicada.status, 409);

    const categoriaSinNombre = await solicitar("/categorias", "POST", tokenA, {
        nombre: "   ",
        descripcion: ""
    });
    assert.equal(categoriaSinNombre.status, 400);

    const altaMovimiento = await solicitar("/movimientos", "POST", tokenA, {
        concepto: "Compra ficticia",
        importe: 12.35,
        tipo: "gasto",
        fecha: "2026-12-01",
        categoriaId: altaCategoria.datos.id
    });
    assert.equal(altaMovimiento.status, 201);

    const importeInvalido = await solicitar("/movimientos", "POST", tokenA, {
        concepto: "Importe inválido",
        importe: 12.345,
        tipo: "gasto",
        fecha: "2026-12-01",
        categoriaId: altaCategoria.datos.id
    });
    assert.equal(importeInvalido.status, 400);

    const fechaInvalida = await solicitar("/movimientos", "POST", tokenA, {
        concepto: "Fecha inválida",
        importe: 1,
        tipo: "gasto",
        fecha: "2026-02-30",
        categoriaId: altaCategoria.datos.id
    });
    assert.equal(fechaInvalida.status, 400);

    const categoriaAjena = await solicitar("/movimientos", "POST", tokenA, {
        concepto: "Categoría ajena",
        importe: 1,
        tipo: "gasto",
        fecha: "2026-12-01",
        categoriaId: categoriaMismoNombreOtroUsuario.datos.id
    });
    assert.equal(categoriaAjena.status, 400);

    const movimientoConCategoriaAjena = await solicitar(
        `/movimientos/${altaMovimiento.datos.id}`,
        "PUT",
        tokenA,
        {
            concepto: "Edición ficticia",
            importe: 12.35,
            tipo: "gasto",
            fecha: "2026-12-01",
            categoriaId: categoriaMismoNombreOtroUsuario.datos.id
        }
    );
    assert.equal(movimientoConCategoriaAjena.status, 400);

    const borradoCategoriaEnUso = await solicitar(
        `/categorias/${altaCategoria.datos.id}`,
        "DELETE",
        tokenA
    );
    assert.equal(borradoCategoriaEnUso.status, 409);

    const movimientoConservado = await solicitar(
        `/movimientos/${altaMovimiento.datos.id}`,
        "GET",
        tokenA
    );
    assert.equal(movimientoConservado.status, 200);
    assert.equal(
        movimientoConservado.datos.categoriaId,
        altaCategoria.datos.id
    );
});
