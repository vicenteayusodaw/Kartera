const paginasPrivadas = new Set([
    "inicio",
    "movimientos",
    "listados",
    "listados-categorias",
    "mas",
    "categorias"
]);

const paginasPublicas = new Set(["login", "registro"]);

const titulosPaginas = {
    inicio: "Inicio",
    movimientos: "Movimientos",
    listados: "Listados",
    "listados-categorias": "Listados por categoría",
    mas: "Más",
    categorias: "Categorías",
    login: "Iniciar sesión",
    registro: "Crear cuenta"
};

let sesionActiva = false;

//-------------------------------------------
// Indicar si la aplicación tiene una sesión validada
//-------------------------------------------
export function establecerSesionActiva(activa) {
    sesionActiva = activa;
}

//-------------------------------------------
// Cargar una página en el workspace
//-------------------------------------------
export function appCargar(nombre) {
    let pagina;

    if (paginasPrivadas.has(nombre) || paginasPublicas.has(nombre)) {
        pagina = nombre;
    } else {
        pagina = sesionActiva ? "inicio" : "login";
    }

    if (paginasPrivadas.has(pagina) && !sesionActiva) {
        pagina = "login";
    } else if (paginasPublicas.has(pagina) && sesionActiva) {
        pagina = "inicio";
    }

    const esPublica = paginasPublicas.has(pagina);
    const $workspace = esPublica
        ? $("#workspace-autenticacion")
        : $("#workspace");

    if (esPublica) {
        $("#workspace").empty();
        $("#auth-shell").removeClass("d-none");
        $("#app-shell").addClass("d-none");
    } else {
        $("#auth-shell").addClass("d-none");
        $("#app-shell").removeClass("d-none");
    }

    $workspace.attr("aria-busy", "true").addClass("estado-cargando");
    $workspace.load(`paginas/${pagina}.html?v=fase9-auditoria`, function(_respuesta, estado) {
        $workspace.removeAttr("aria-busy").removeClass("estado-cargando");

        if (estado === "error") {
            $workspace.html(
                '<div class="estado-vacio">No se pudo cargar esta sección.</div>'
            );
        } else {
            $(document).trigger("kartera:pagina-cargada", [pagina]);
        }

        if (esPublica) {
            document.title = `Kartera · ${titulosPaginas[pagina]}`;
        } else {
            actualizarNavegacion(pagina);
            actualizarTitulo(pagina);
        }

        window.scrollTo({ top: 0, behavior: "auto" });
    });
}

//-------------------------------------------
// Conectar la navegación sin duplicar eventos
//-------------------------------------------
export function configurarNavegacion() {
    $(document)
        .off("click.kartera", "[data-pagina]")
        .on("click.kartera", "[data-pagina]", function(evento) {
            evento.preventDefault();
            appCargar($(this).attr("data-pagina"));
        });
}

//-------------------------------------------
// Marcar la sección activa
//-------------------------------------------
function actualizarNavegacion(pagina) {
    const paginaNavegacion = pagina === "listados-categorias"
        ? "listados"
        : pagina;
    const $enlaces = $(
        ".barra-lateral__nav [data-pagina], .nav-inferior [data-pagina]"
    );

    $enlaces.removeClass("activo").removeAttr("aria-current");
    $enlaces
        .filter(`[data-pagina="${paginaNavegacion}"]`)
        .addClass("activo")
        .attr("aria-current", "page");
}

//-------------------------------------------
// Actualizar el título visible en escritorio
//-------------------------------------------
function actualizarTitulo(pagina) {
    const $titulo = $("#titulo-seccion");

    if ($titulo.length) {
        $titulo.text(titulosPaginas[pagina]);
        document.title = `Kartera · ${titulosPaginas[pagina]}`;
    }
}
