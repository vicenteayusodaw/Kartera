import { TAMANO_PAGINA } from "../environment.js";
import { obtenerCategorias } from "../servicios/categorias.mjs";
import {
    obtenerMovimientos,
    obtenerMovimientosPaginados
} from "../servicios/movimientos.mjs?v=29e4ff3";

let tokenSesion = null;
let categoriasCache = [];
let filtrosAplicados = {};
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
// Formatear fechas ISO para la lista
//-------------------------------------------
function formatearFecha(fecha) {
    const partes = fecha.split("-");

    if (partes.length !== 3) {
        return fecha;
    }

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

//-------------------------------------------
// Escapar caracteres especiales para buscar texto literal en _like
//-------------------------------------------
function escaparBusqueda(texto) {
    return texto.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

//-------------------------------------------
// Crear los parámetros compartidos por el listado y el resumen
//-------------------------------------------
function crearParametros(filtros) {
    const parametros = {};

    if (filtros.concepto) {
        parametros.concepto_like = escaparBusqueda(filtros.concepto);
    }

    if (filtros.tipo) {
        parametros.tipo = filtros.tipo;
    }

    if (filtros.categoriaId) {
        parametros.categoriaId = filtros.categoriaId;
    }

    if (filtros.fechaDesde) {
        parametros.fecha_gte = filtros.fechaDesde;
    }

    if (filtros.fechaHasta) {
        parametros.fecha_lte = filtros.fechaHasta;
    }

    return parametros;
}

//-------------------------------------------
// Mostrar el estado de carga, error o ausencia de resultados
//-------------------------------------------
function mostrarEstado(mensaje, tipo) {
    const $estado = $("#estadoListados");

    $estado
        .removeClass("d-none alert alert-danger")
        .attr("aria-busy", tipo === "cargando" ? "true" : "false")
        .text(mensaje);

    if (tipo === "error") {
        $estado.addClass("alert alert-danger");
    }
}

//-------------------------------------------
// Obtener la categoría asociada al movimiento
//-------------------------------------------
function obtenerNombreCategoria(categoriaId) {
    const categoria = categoriasCache.find(function(elemento) {
        return String(elemento.id) === String(categoriaId);
    });

    return categoria ? categoria.nombre : "Categoría no disponible";
}

//-------------------------------------------
// Crear una tarjeta móvil de movimiento
//-------------------------------------------
function crearTarjetaMovimiento(movimiento) {
    const tipo = movimiento.tipo === "ingreso" ? "Ingreso" : "Gasto";
    const importe = movimiento.tipo === "ingreso"
        ? movimiento.importe
        : -movimiento.importe;
    const $icono = $("<span>")
        .addClass("movimiento__icono")
        .text(movimiento.concepto.charAt(0).toUpperCase());
    const $datos = $("<span>").append(
        $("<span>").addClass("movimiento__nombre").text(movimiento.concepto),
        $("<span>")
            .addClass("movimiento__meta")
            .text(`${tipo} · ${obtenerNombreCategoria(movimiento.categoriaId)} · ${formatearFecha(movimiento.fecha)}`)
    );
    const $importe = $("<strong>")
        .addClass("movimiento__importe")
        .text(formatearMoneda(importe));

    if (movimiento.tipo === "ingreso") {
        $importe.addClass("movimiento__importe--ingreso");
    } else {
        $icono.addClass("movimiento__icono--gasto");
    }

    return $("<div>")
        .addClass("movimiento")
        .append($icono, $datos, $importe);
}

//-------------------------------------------
// Crear una fila de escritorio de movimiento
//-------------------------------------------
function crearFilaMovimiento(movimiento) {
    const tipo = movimiento.tipo === "ingreso" ? "Ingreso" : "Gasto";
    const importe = movimiento.tipo === "ingreso"
        ? movimiento.importe
        : -movimiento.importe;
    const $importe = $("<td>")
        .addClass("text-end")
        .text(formatearMoneda(importe));

    if (movimiento.tipo === "ingreso") {
        $importe.addClass("text-success");
    }

    return $("<tr>").append(
        $("<td>").text(movimiento.concepto),
        $("<td>").text(tipo),
        $("<td>").text(obtenerNombreCategoria(movimiento.categoriaId)),
        $("<td>").text(formatearFecha(movimiento.fecha)),
        $importe
    );
}

//-------------------------------------------
// Actualizar los totales con todos los resultados filtrados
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

    $("#cantidadResultadosListado").text(String(total));
    $("#totalIngresosListado").text(formatearMoneda(ingresos));
    $("#totalGastosListado").text(formatearMoneda(gastos));
    $("#balanceNetoListado").text(formatearMoneda(ingresos - gastos));
}

//-------------------------------------------
// Actualizar los controles de paginación
//-------------------------------------------
function actualizarPaginacion() {
    const numeroPaginas = Math.ceil(totalResultados / TAMANO_PAGINA);
    const $paginacion = $("#paginacionListados");

    if (totalResultados === 0) {
        $paginacion.addClass("d-none").removeClass("d-flex");
        return;
    }

    $paginacion.removeClass("d-none").addClass("d-flex");
    $("#paginaActualListado")
        .text(`Página ${paginaActual} de ${numeroPaginas}`);
    $("#paginaAnteriorListado").prop("disabled", paginaActual <= 1);
    $("#paginaSiguienteListado").prop(
        "disabled",
        paginaActual >= numeroPaginas
    );
}

//-------------------------------------------
// Pintar el resultado actual en móvil y escritorio
//-------------------------------------------
function renderizarMovimientos(movimientos) {
    const $listaMovil = $("#listaMovimientosListado").empty();
    const $tabla = $("#tablaMovimientosListado").empty();

    movimientos.forEach(function(movimiento) {
        $listaMovil.append(crearTarjetaMovimiento(movimiento));
        $tabla.append(crearFilaMovimiento(movimiento));
    });

    actualizarPaginacion();

    if (movimientos.length === 0) {
        mostrarEstado(
            "No hay movimientos que coincidan con los filtros.",
            "vacio"
        );
        return;
    }

    $("#estadoListados")
        .addClass("d-none")
        .attr("aria-busy", "false")
        .text("");
}

//-------------------------------------------
// Consultar movimientos con filtros, orden y paginación de servidor
//-------------------------------------------
function cargarMovimientosListado() {
    const solicitud = ++numeroSolicitud;
    const parametros = crearParametros(filtrosAplicados);
    const parametrosPagina = {
        ...parametros,
        _sort: "fecha",
        _order: filtrosAplicados.orden || "asc",
        _page: String(paginaActual),
        _limit: String(TAMANO_PAGINA)
    };

    mostrarEstado("Cargando movimientos...", "cargando");
    actualizarResumen([], 0);
    $("#listaMovimientosListado, #tablaMovimientosListado").empty();
    $("#paginacionListados").addClass("d-none").removeClass("d-flex");

    return Promise.all([
        obtenerMovimientosPaginados(parametrosPagina, tokenSesion),
        obtenerMovimientos(parametros, tokenSesion)
    ])
        .then(function(respuestas) {
            if (solicitud !== numeroSolicitud) {
                return;
            }

            const respuestaPagina = respuestas[0];
            const movimientosTodos = respuestas[1];
            totalResultados = respuestaPagina.total;

            const paginasDisponibles = Math.ceil(
                totalResultados / TAMANO_PAGINA
            );

            if (totalResultados > 0 && paginaActual > paginasDisponibles) {
                paginaActual = Math.max(1, paginasDisponibles);
                return cargarMovimientosListado();
            }

            if (totalResultados === 0) {
                paginaActual = 1;
            }

            actualizarResumen(movimientosTodos, totalResultados);
            renderizarMovimientos(respuestaPagina.movimientos);
        })
        .catch(function(error) {
            if (solicitud !== numeroSolicitud) {
                return;
            }

            mostrarEstado(
                error.message || "No se pudieron cargar los listados.",
                "error"
            );
            actualizarResumen([], 0);
            $("#listaMovimientosListado, #tablaMovimientosListado").empty();
            $("#paginacionListados").addClass("d-none").removeClass("d-flex");
        });
}

//-------------------------------------------
// Cargar solo las categorías de la sesión actual
//-------------------------------------------
function cargarCategoriasListado() {
    return obtenerCategorias({}, tokenSesion)
        .then(function(categorias) {
            categoriasCache = categorias;
            const $categoria = $("#categoriaListado");
            $categoria.empty().append(
                $("<option>", { value: "" }).text("Todas las categorías")
            );

            categorias.forEach(function(categoria) {
                $categoria.append(
                    $("<option>", { value: categoria.id }).text(categoria.nombre)
                );
            });
        });
}

//-------------------------------------------
// Leer y validar los filtros del formulario
//-------------------------------------------
function obtenerFiltrosFormulario() {
    const concepto = $("#conceptoListado").val().trim();
    const fechaDesde = $("#fechaDesde").val();
    const fechaHasta = $("#fechaHasta").val();
    const $error = $("#errorRangoFechas");

    $error.addClass("d-none").text("");

    if (fechaDesde && fechaHasta && fechaDesde > fechaHasta) {
        $error
            .removeClass("d-none")
            .text("La fecha Desde no puede ser posterior a la fecha Hasta.");
        $("#fechaHasta").trigger("focus");
        return null;
    }

    return {
        concepto,
        tipo: $("#tipoListado").val(),
        categoriaId: $("#categoriaListado").val(),
        fechaDesde,
        fechaHasta,
        orden: $("#ordenListado").val()
    };
}

//-------------------------------------------
// Aplicar filtros y volver a la primera página
//-------------------------------------------
function aplicarFiltros(evento) {
    evento.preventDefault();
    const filtros = obtenerFiltrosFormulario();

    if (!filtros) {
        return;
    }

    filtrosAplicados = filtros;
    paginaActual = 1;
    cargarMovimientosListado();
}

//-------------------------------------------
// Restablecer los filtros y sus resultados
//-------------------------------------------
function restablecerFiltros() {
    $("#formFiltrosListado")[0].reset();
    $("#errorRangoFechas").addClass("d-none").text("");
    filtrosAplicados = { orden: "asc" };
    paginaActual = 1;
    cargarMovimientosListado();
}

//-------------------------------------------
// Conectar los controles de paginación
//-------------------------------------------
function configurarPaginacion() {
    $(document)
        .off("click.listados", "#paginaAnteriorListado")
        .on("click.listados", "#paginaAnteriorListado", function() {
            if (paginaActual > 1) {
                paginaActual -= 1;
                cargarMovimientosListado();
            }
        })
        .off("click.listados", "#paginaSiguienteListado")
        .on("click.listados", "#paginaSiguienteListado", function() {
            const numeroPaginas = Math.ceil(totalResultados / TAMANO_PAGINA);

            if (paginaActual < numeroPaginas) {
                paginaActual += 1;
                cargarMovimientosListado();
            }
        });
}

//-------------------------------------------
// Inicializar la vista de listados tras cargar su fragmento
//-------------------------------------------
function iniciarVistaListados() {
    $("#formFiltrosListado")
        .off("submit.listados")
        .on("submit.listados", aplicarFiltros);
    $("#restablecerFiltrosListado")
        .off("click.listados")
        .on("click.listados", restablecerFiltros);

    Promise.resolve()
        .then(cargarCategoriasListado)
        .then(function() {
            if (!$("#formFiltrosListado").length) {
                return;
            }

            $("#conceptoListado").val(filtrosAplicados.concepto || "");
            $("#tipoListado").val(filtrosAplicados.tipo || "");
            $("#categoriaListado").val(filtrosAplicados.categoriaId || "");
            $("#fechaDesde").val(filtrosAplicados.fechaDesde || "");
            $("#fechaHasta").val(filtrosAplicados.fechaHasta || "");
            $("#ordenListado").val(filtrosAplicados.orden || "asc");
            return cargarMovimientosListado();
        })
        .catch(function(error) {
            mostrarEstado(
                error.message || "No se pudieron cargar las categorías.",
                "error"
            );
            actualizarResumen([], 0);
        });
}

//-------------------------------------------
// Preparar los listados para la sesión autenticada
//-------------------------------------------
export function configurarListados(token) {
    if (tokenSesion !== token) {
        filtrosAplicados = {};
        paginaActual = 1;
        totalResultados = 0;
        categoriasCache = [];
        numeroSolicitud += 1;
    }

    tokenSesion = token;
    configurarPaginacion();

    $(document)
        .off("kartera:pagina-cargada.listados")
        .on("kartera:pagina-cargada.listados", function(_evento, pagina) {
            if (pagina === "listados") {
                iniciarVistaListados();
            }
        });
}
