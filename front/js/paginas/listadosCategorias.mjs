import { TAMANO_PAGINA } from "../environment.js";
import {
    crearFilaMovimientoListado,
    crearTarjetaMovimientoListado
} from "../componentes/movimientoListado.mjs";
import {
    cargarSelectorCategorias,
    limpiarSelectorCategorias
} from "../componentes/selectorCategorias.mjs";
import {
    obtenerMovimientos,
    obtenerMovimientosPaginados
} from "../servicios/movimientos.mjs?v=fase9-auditoria";

let tokenSesion = null;
let categoriasCache = [];
let categoriaSeleccionada = "";
let ordenActual = "asc";
let paginaActual = 1;
let totalResultados = 0;
let numeroSolicitud = 0;

//-------------------------------------------
// Formatear importes como euros
//-------------------------------------------
function formatearMoneda(importe) {
    return new Intl.NumberFormat("es-ES", {
        style: "currency",
        currency: "EUR",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(importe);
}

//-------------------------------------------
// Construir el filtro de categoría seleccionado
//-------------------------------------------
function crearParametros() {
    return categoriaSeleccionada
        ? { categoriaId: categoriaSeleccionada }
        : {};
}

//-------------------------------------------
// Mostrar carga, error o ausencia de resultados
//-------------------------------------------
function mostrarEstado(mensaje, tipo) {
    $("#estadoListadoCategoria")
        .removeClass("d-none alert alert-danger")
        .attr("aria-busy", tipo === "cargando" ? "true" : "false")
        .text(mensaje);

    if (tipo === "error") {
        $("#estadoListadoCategoria").addClass("alert alert-danger");
    }
}

//-------------------------------------------
// Calcular totales de todos los movimientos coincidentes
//-------------------------------------------
function actualizarResumen(movimientos, total) {
    let ingresosCentimos = 0;
    let gastosCentimos = 0;

    movimientos.forEach(function(movimiento) {
        const importeCentimos = Math.round(Number(movimiento.importe) * 100);

        if (movimiento.tipo === "ingreso") {
            ingresosCentimos += importeCentimos;
        } else {
            gastosCentimos += importeCentimos;
        }
    });

    const ingresos = ingresosCentimos / 100;
    const gastos = gastosCentimos / 100;
    $("#cantidadPorCategoria").text(String(total));
    $("#ingresosPorCategoria").text(formatearMoneda(ingresos));
    $("#gastosPorCategoria").text(formatearMoneda(gastos));
    $("#balancePorCategoria").text(formatearMoneda(ingresos - gastos));
}

//-------------------------------------------
// Actualizar los controles de paginación
//-------------------------------------------
function actualizarPaginacion() {
    const numeroPaginas = Math.ceil(totalResultados / TAMANO_PAGINA);
    const $paginacion = $("#paginacionListadoCategoria");

    if (totalResultados === 0) {
        $paginacion.addClass("d-none").removeClass("d-flex");
        return;
    }

    $paginacion.removeClass("d-none").addClass("d-flex");
    $("#paginaListadoCategoria")
        .text(`Página ${paginaActual} de ${numeroPaginas}`);
    $("#anteriorListadoCategoria").prop("disabled", paginaActual <= 1);
    $("#siguienteListadoCategoria").prop(
        "disabled",
        paginaActual >= numeroPaginas
    );
}

//-------------------------------------------
// Pintar los movimientos y sus totales
//-------------------------------------------
function renderizarMovimientos(movimientos) {
    const $lista = $("#listaMovimientosPorCategoria").empty();
    const $tabla = $("#tablaMovimientosPorCategoria").empty();

    movimientos.forEach(function(movimiento) {
        const categoria = categoriasCache.find(function(elemento) {
            return String(elemento.id) === String(movimiento.categoriaId);
        });
        const nombreCategoria = categoria
            ? categoria.nombre
            : "Categoría no disponible";

        $lista.append(
            crearTarjetaMovimientoListado(movimiento, nombreCategoria)
        );
        $tabla.append(
            crearFilaMovimientoListado(movimiento, nombreCategoria)
        );
    });

    actualizarPaginacion();

    if (movimientos.length === 0) {
        mostrarEstado(
            "No hay movimientos que coincidan con esta categoría.",
            "vacio"
        );
        return;
    }

    $("#estadoListadoCategoria")
        .addClass("d-none")
        .attr("aria-busy", "false")
        .text("");
}

//-------------------------------------------
// Cargar una página y el resumen completo del filtro
//-------------------------------------------
function cargarListado(token) {
    if (token !== tokenSesion || !$("#estadoListadoCategoria").length) {
        return Promise.resolve();
    }

    const solicitud = ++numeroSolicitud;

    const parametros = crearParametros();
    const parametrosPagina = Object.assign({}, parametros, {
        _sort: "fecha",
        _order: ordenActual,
        _page: String(paginaActual),
        _limit: String(TAMANO_PAGINA)
    });

    mostrarEstado("Cargando movimientos...", "cargando");
    actualizarResumen([], 0);
    $("#listaMovimientosPorCategoria, #tablaMovimientosPorCategoria").empty();
    $("#paginacionListadoCategoria").addClass("d-none").removeClass("d-flex");

    return Promise.all([
        obtenerMovimientosPaginados(parametrosPagina, token),
        obtenerMovimientos(parametros, token)
    ])
        .then(function(respuestas) {
            if (solicitud !== numeroSolicitud
                || token !== tokenSesion
                || !$("#estadoListadoCategoria").length) {
                return;
            }

            const pagina = respuestas[0];
            const paginasDisponibles = Math.ceil(
                pagina.total / TAMANO_PAGINA
            );
            totalResultados = pagina.total;

            if (totalResultados > 0 && paginaActual > paginasDisponibles) {
                paginaActual = paginasDisponibles;
                return cargarListado(token);
            }

            if (totalResultados === 0) {
                paginaActual = 1;
            }

            actualizarResumen(respuestas[1], totalResultados);
            renderizarMovimientos(pagina.movimientos);
        })
        .catch(function(error) {
            if (solicitud !== numeroSolicitud || token !== tokenSesion) {
                return;
            }

            mostrarEstado(
                error.message || "No se pudieron cargar los movimientos.",
                "error"
            );
            actualizarResumen([], 0);
            $("#listaMovimientosPorCategoria, #tablaMovimientosPorCategoria")
                .empty();
            $("#paginacionListadoCategoria")
                .addClass("d-none")
                .removeClass("d-flex");
        });
}

//-------------------------------------------
// Inicializar la vista de categorías
//-------------------------------------------
function iniciarVista() {
    const selector = $("#categoriaPorListado")[0];
    const token = tokenSesion;

    if (!selector || !token) {
        return;
    }

    $(document)
        .off("change.listadosCategorias", "#categoriaPorListado")
        .on("change.listadosCategorias", "#categoriaPorListado", function() {
            categoriaSeleccionada = $(this).val();
            paginaActual = 1;
            cargarListado(token);
        })
        .off("change.listadosCategorias", "#ordenPorCategoria")
        .on("change.listadosCategorias", "#ordenPorCategoria", function() {
            ordenActual = $(this).val();
            paginaActual = 1;
            cargarListado(token);
        })
        .off("click.listadosCategorias", "#anteriorListadoCategoria")
        .on("click.listadosCategorias", "#anteriorListadoCategoria", function() {
            if (paginaActual > 1) {
                paginaActual -= 1;
                cargarListado(token);
            }
        })
        .off("click.listadosCategorias", "#siguienteListadoCategoria")
        .on("click.listadosCategorias", "#siguienteListadoCategoria", function() {
            const numeroPaginas = Math.ceil(
                totalResultados / TAMANO_PAGINA
            );

            if (paginaActual < numeroPaginas) {
                paginaActual += 1;
                cargarListado(token);
            }
        });

    $("#categoriaPorListado").val(categoriaSeleccionada);
    $("#ordenPorCategoria").val(ordenActual);

    cargarSelectorCategorias(
        "#categoriaPorListado",
        token,
        "Todas las categorías"
    )
        .then(function(categorias) {
            if (token !== tokenSesion || !selector.isConnected) {
                return;
            }

            categoriasCache = categorias;
            $("#categoriaPorListado").val(categoriaSeleccionada);
            return cargarListado(token);
        })
        .catch(function(error) {
            if (token !== tokenSesion || !selector.isConnected) {
                return;
            }

            mostrarEstado(
                error.message || "No se pudieron cargar las categorías.",
                "error"
            );
        });
}

//-------------------------------------------
// Preparar esta vista para la sesión autenticada
//-------------------------------------------
export function configurarListadosCategorias(token) {
    if (tokenSesion !== token) {
        numeroSolicitud += 1;
        tokenSesion = token;
        categoriasCache = [];
        categoriaSeleccionada = "";
        ordenActual = "asc";
        paginaActual = 1;
        totalResultados = 0;
    }

    $(document)
        .off("kartera:pagina-cargada.listadosCategorias")
        .on("kartera:pagina-cargada.listadosCategorias", function(_evento, pagina) {
            if (pagina === "listados-categorias") {
                iniciarVista();
            }
        });
}

//-------------------------------------------
// Limpiar los datos al cerrar sesión
//-------------------------------------------
export function limpiarListadosCategorias() {
    numeroSolicitud += 1;
    tokenSesion = null;
    categoriasCache = [];
    categoriaSeleccionada = "";
    ordenActual = "asc";
    paginaActual = 1;
    totalResultados = 0;
    $(document).off(".listadosCategorias");
    limpiarSelectorCategorias(
        "#categoriaPorListado",
        "Todas las categorías"
    );
}
