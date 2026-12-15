const paginasPermitidas = new Set([
    "inicio",
    "movimientos",
    "listados",
    "mas",
    "categorias"
]);

const titulosPaginas = {
    inicio: "Inicio",
    movimientos: "Movimientos",
    listados: "Listados",
    mas: "Más",
    categorias: "Categorías"
};

//-------------------------------------------
// Cargar una página en el workspace
//-------------------------------------------
export function appCargar(nombre) {
    const pagina = paginasPermitidas.has(nombre) ? nombre : "inicio";
    const $workspace = $("#workspace");

    $workspace.attr("aria-busy", "true").addClass("estado-cargando");
    $workspace.load(`paginas/${pagina}.html`, function(_respuesta, estado) {
        $workspace.removeAttr("aria-busy").removeClass("estado-cargando");

        if (estado === "error") {
            $workspace.html(
                '<div class="estado-vacio">No se pudo cargar esta sección.</div>'
            );
        } else {
            $(document).trigger("kartera:pagina-cargada", [pagina]);
        }

        actualizarNavegacion(pagina);
        actualizarTitulo(pagina);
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
    const $enlaces = $("[data-pagina]");

    $enlaces.removeClass("activo").removeAttr("aria-current");
    $enlaces
        .filter(`[data-pagina="${pagina}"]`)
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
