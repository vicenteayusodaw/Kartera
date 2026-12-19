import { TAMANO_PAGINA } from "../environment.js";
import {
    actualizarMovimiento,
    crearMovimiento,
    eliminarMovimiento,
    obtenerMovimientosPaginados
} from "../servicios/movimientos.mjs?v=fase9-auditoria";
import {
    cargarSelectorCategorias,
    limpiarSelectorCategorias
} from "../componentes/selectorCategorias.mjs";

let movimientosCache = [];
let categoriasCache = [];
let tokenSesion = null;
let paginaActual = 1;
let totalMovimientos = 0;
let ordenActual = "asc";
let numeroSolicitudMovimientos = 0;
let numeroSolicitudCategorias = 0;

//-------------------------------------------
// Obtener el nombre de una categoría
//-------------------------------------------
function obtenerNombreCategoria(categoriaId) {
    const categoria = categoriasCache.find(function(elemento) {
        return elemento.id === categoriaId;
    });

    return categoria ? categoria.nombre : "Sin categoría";
}

//-------------------------------------------
// Formatear una fecha ISO
//-------------------------------------------
function formatearFecha(fecha) {
    const partes = fecha.split("-");

    if (partes.length !== 3) {
        return fecha;
    }

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

//-------------------------------------------
// Formatear el importe con signo y euros
//-------------------------------------------
function formatearImporte(movimiento) {
    const importe = new Intl.NumberFormat("es-ES", {
        style: "currency",
        currency: "EUR",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(movimiento.importe);

    return `${movimiento.tipo === "ingreso" ? "+" : "-"}${importe}`;
}

//-------------------------------------------
// Crear un botón de acción seguro
//-------------------------------------------
function crearBotonAccion(texto, accion, movimiento) {
    return $("<button>", {
        type: "button",
        "data-accion-movimiento": accion,
        "data-id": movimiento.id,
        "aria-label": `${texto} ${movimiento.concepto}`
    })
        .addClass("btn btn-link btn-sm p-0")
        .text(texto);
}

//-------------------------------------------
// Crear la tarjeta móvil de un movimiento
//-------------------------------------------
function crearMovimientoMovil(movimiento) {
    const categoria = obtenerNombreCategoria(movimiento.categoriaId);
    const $icono = $("<span>")
        .addClass("movimiento__icono")
        .text(categoria.charAt(0).toUpperCase());

    if (movimiento.tipo === "gasto") {
        $icono.addClass("movimiento__icono--gasto");
    }

    const $datos = $("<span>");
    $datos.append(
        $("<span>").addClass("movimiento__nombre").text(movimiento.concepto),
        $("<span>")
            .addClass("movimiento__meta")
            .text(`${categoria} · ${formatearFecha(movimiento.fecha)}`)
    );

    const $acciones = $("<span>")
        .addClass("d-flex gap-2 mt-1")
        .append(
            crearBotonAccion("Editar", "editar", movimiento),
            crearBotonAccion("Eliminar", "eliminar", movimiento)
        );
    $datos.append($acciones);

    const $importe = $("<strong>")
        .addClass("movimiento__importe")
        .text(formatearImporte(movimiento));

    if (movimiento.tipo === "ingreso") {
        $importe.addClass("movimiento__importe--ingreso");
    }

    return $("<div>")
        .addClass("movimiento")
        .append($icono, $datos, $importe);
}

//-------------------------------------------
// Crear la fila de escritorio de un movimiento
//-------------------------------------------
function crearFilaMovimiento(movimiento) {
    const categoria = obtenerNombreCategoria(movimiento.categoriaId);
    const tipo = movimiento.tipo === "ingreso" ? "Ingreso" : "Gasto";
    const $importe = $("<td>")
        .addClass("text-end")
        .text(formatearImporte(movimiento));

    if (movimiento.tipo === "ingreso") {
        $importe.addClass("text-success");
    }

    const $acciones = $("<td>")
        .addClass("text-end")
        .append(
            crearBotonAccion("Editar", "editar", movimiento),
            $("<span>").text(" "),
            crearBotonAccion("Eliminar", "eliminar", movimiento)
        );

    return $("<tr>").append(
        $("<td>").text(movimiento.concepto),
        $("<td>").text(tipo),
        $("<td>").text(categoria),
        $("<td>").text(formatearFecha(movimiento.fecha)),
        $importe,
        $acciones
    );
}

//-------------------------------------------
// Mostrar un estado de la lista
//-------------------------------------------
function mostrarEstadoMovimientos(mensaje, tipo) {
    const $estado = $("#estadoMovimientos");
    $estado
        .removeClass("d-none estado-vacio alert alert-danger alert-success")
        .attr("aria-busy", "false")
        .text(mensaje);

    if (tipo === "error") {
        $estado.addClass("alert alert-danger");
    } else {
        $estado.addClass("estado-vacio");
    }
}

//-------------------------------------------
// Pintar movimientos en móvil y escritorio
//-------------------------------------------
function renderizarMovimientos(movimientos) {
    const $listaMovil = $("#listaMovimientosMovil");
    const $tabla = $("#tablaMovimientosCuerpo");
    $listaMovil.empty();
    $tabla.empty();

    if (movimientos.length === 0) {
        mostrarEstadoMovimientos("No hay movimientos para mostrar.", "vacio");
        return;
    }

    $("#estadoMovimientos").addClass("d-none").text("");

    movimientos.forEach(function(movimiento) {
        $listaMovil.append(crearMovimientoMovil(movimiento));
        $tabla.append(crearFilaMovimiento(movimiento));
    });

    actualizarPaginacion();
}

//-------------------------------------------
// Actualizar los controles de paginación
//-------------------------------------------
function actualizarPaginacion() {
    const numeroPaginas = Math.ceil(totalMovimientos / TAMANO_PAGINA);
    const $paginacion = $("#paginacionMovimientos");

    if (totalMovimientos === 0) {
        $paginacion.addClass("d-none").removeClass("d-flex");
        return;
    }

    $paginacion.removeClass("d-none").addClass("d-flex");
    $("#paginaActualMovimientos")
        .text(`Página ${paginaActual} de ${numeroPaginas}`);
    $("#paginaAnteriorMovimientos").prop("disabled", paginaActual <= 1);
    $("#paginaSiguienteMovimientos").prop(
        "disabled",
        paginaActual >= numeroPaginas
    );
}

//-------------------------------------------
// Cargar una página de movimientos desde la API
//-------------------------------------------
function cargarMovimientos(token, pagina) {
    const $estado = $("#estadoMovimientos");

    if (token !== tokenSesion || !$estado.length) {
        return Promise.resolve();
    }

    if (!token) {
        mostrarEstadoMovimientos(
            "Tu sesión no está disponible. Inicia sesión para gestionar movimientos.",
            "error"
        );
        return Promise.resolve();
    }

    const solicitud = ++numeroSolicitudMovimientos;

    $estado
        .removeClass("d-none estado-vacio alert alert-danger")
        .addClass("estado-vacio")
        .attr("aria-busy", "true")
        .text("Cargando movimientos...");
    $("#listaMovimientosMovil").empty();
    $("#tablaMovimientosCuerpo").empty();
    $("#paginacionMovimientos").addClass("d-none").removeClass("d-flex");

    return obtenerMovimientosPaginados({
        _sort: "fecha",
        _order: ordenActual,
        _page: String(pagina || paginaActual),
        _limit: String(TAMANO_PAGINA)
    }, token)
        .then(function(respuesta) {
            if (solicitud !== numeroSolicitudMovimientos
                || token !== tokenSesion
                || !$("#estadoMovimientos").length) {
                return;
            }

            totalMovimientos = respuesta.total;
            const paginasDisponibles = Math.ceil(
                totalMovimientos / TAMANO_PAGINA
            );

            if (totalMovimientos > 0 && paginaActual > paginasDisponibles) {
                paginaActual = paginasDisponibles;
                return cargarMovimientos(token, paginaActual);
            }

            if (totalMovimientos === 0) {
                paginaActual = 1;
            }

            movimientosCache = respuesta.movimientos;
            renderizarMovimientos(respuesta.movimientos);
        })
        .catch(function(error) {
            if (solicitud !== numeroSolicitudMovimientos
                || token !== tokenSesion) {
                return;
            }

            mostrarEstadoMovimientos(
                error.message || "No se pudieron cargar los movimientos.",
                "error"
            );
            movimientosCache = [];
            totalMovimientos = 0;
            actualizarPaginacion();
        });
}

//-------------------------------------------
// Mostrar el estado del formulario
//-------------------------------------------
function mostrarEstadoFormulario(mensaje, tipo) {
    const $mensaje = $("#mensajeMovimiento");
    $mensaje
        .removeClass("d-none alert-success alert-danger alert-warning")
        .addClass(`alert-${tipo}`)
        .text(mensaje);
}

//-------------------------------------------
// Cargar categorías en el selector del modal
//-------------------------------------------
function cargarCategoriasFormulario(token) {
    if (!token || token !== tokenSesion) {
        limpiarSelectorCategorias("#categoria", "Selecciona");
        mostrarEstadoFormulario(
            "Tu sesión no está disponible. Inicia sesión para gestionar movimientos.",
            "danger"
        );
        return Promise.resolve();
    }

    const solicitud = ++numeroSolicitudCategorias;

    return cargarSelectorCategorias(
        "#categoria",
        token,
        "Selecciona"
    )
        .then(function(categorias) {
            if (token !== tokenSesion
                || solicitud !== numeroSolicitudCategorias) {
                return;
            }

            categoriasCache = categorias;
            $("#categoria").prop("disabled", categorias.length === 0);
        })
        .catch(function(error) {
            if (token !== tokenSesion
                || solicitud !== numeroSolicitudCategorias) {
                return;
            }

            categoriasCache = [];
            mostrarEstadoFormulario(
                error.message || "No se pudieron cargar las categorías.",
                "danger"
            );
        });
}

//-------------------------------------------
// Comprobar una fecha calendario válida
//-------------------------------------------
function fechaValida(fecha) {
    const partes = fecha.split("-");

    if (partes.length !== 3) {
        return false;
    }

    const ano = Number(partes[0]);
    const mes = Number(partes[1]);
    const dia = Number(partes[2]);
    const fechaObjeto = new Date(ano, mes - 1, dia);

    return fechaObjeto.getFullYear() === ano
        && fechaObjeto.getMonth() === mes - 1
        && fechaObjeto.getDate() === dia;
}

//-------------------------------------------
// Validar los datos del movimiento
//-------------------------------------------
function validarMovimiento(datos) {
    const errores = {};
    const importeRedondeado = Math.round(datos.importe * 100) / 100;

    if (!datos.concepto) {
        errores.concepto = "Escribe un concepto.";
    }

    if (!Number.isFinite(datos.importe)
        || datos.importe <= 0
        || Math.abs(datos.importe - importeRedondeado) > 0.000001) {
        errores.importe = "Introduce un importe positivo con máximo dos decimales.";
    }

    if (datos.tipo !== "ingreso" && datos.tipo !== "gasto") {
        errores.tipo = "Selecciona un tipo.";
    }

    if (!fechaValida(datos.fecha)) {
        errores.fecha = "Selecciona una fecha válida.";
    }

    if (!Number.isInteger(datos.categoriaId)
        || datos.categoriaId <= 0
        || !categoriasCache.some(function(categoria) {
            return categoria.id === datos.categoriaId;
        })) {
        errores.categoriaId = "Selecciona una categoría válida.";
    }

    return errores;
}

//-------------------------------------------
// Leer y normalizar el formulario
//-------------------------------------------
function leerFormulario() {
    return {
        concepto: $("#concepto").val().trim(),
        importe: Number($("#importe").val()),
        tipo: $("#tipo").val(),
        fecha: $("#fecha").val(),
        categoriaId: Number($("#categoria").val())
    };
}

//-------------------------------------------
// Mostrar errores por campo
//-------------------------------------------
function mostrarErroresFormulario(errores) {
    const campos = {
        concepto: "#concepto",
        importe: "#importe",
        tipo: "#tipo",
        fecha: "#fecha",
        categoriaId: "#categoria"
    };
    const mensajes = {
        concepto: "#errorConcepto",
        importe: "#errorImporte",
        tipo: "#errorTipo",
        fecha: "#errorFecha",
        categoriaId: "#errorCategoria"
    };

    $("#formMovimiento .is-invalid")
        .removeClass("is-invalid")
        .removeAttr("aria-invalid");
    $("#formMovimiento .invalid-feedback").text("");

    Object.keys(errores).forEach(function(campo) {
        $(campos[campo])
            .addClass("is-invalid")
            .attr("aria-invalid", "true");
        $(mensajes[campo]).text(errores[campo]);
    });
}

//-------------------------------------------
// Preparar el modal para crear
//-------------------------------------------
function prepararAlta() {
    $("#formMovimiento")[0].reset();
    $("#idMovimiento").val("");
    $("#formMovimiento .is-invalid")
        .removeClass("is-invalid")
        .removeAttr("aria-invalid");
    $("#formMovimiento .invalid-feedback").text("");
    $("#mensajeMovimiento").addClass("d-none").text("");
    $("#subtituloModalMovimiento").text("Nuevo registro");
    $("#tituloModalMovimiento").text("Añadir movimiento");
    $("#guardarMovimiento").text("Guardar movimiento");
}

//-------------------------------------------
// Preparar el modal para editar
//-------------------------------------------
function prepararEdicion() {
    $("#subtituloModalMovimiento").text("Editar registro");
    $("#tituloModalMovimiento").text("Editar movimiento");
    $("#guardarMovimiento").text("Guardar cambios");
    $("#mensajeMovimiento").addClass("d-none").text("");
}

//-------------------------------------------
// Actualizar la lista si está visible
//-------------------------------------------
function actualizarListaSiVisible(token) {
    if ($("#estadoMovimientos").length) {
        return cargarMovimientos(token);
    }

    return Promise.resolve();
}

//-------------------------------------------
// Guardar alta o edición
//-------------------------------------------
function guardarMovimiento(token) {
    const datos = leerFormulario();
    const errores = validarMovimiento(datos);
    mostrarErroresFormulario(errores);

    if (Object.keys(errores).length > 0) {
        return;
    }

    if (!token || token !== tokenSesion) {
        mostrarEstadoFormulario(
            "Tu sesión no está disponible. Inicia sesión para gestionar movimientos.",
            "danger"
        );
        return;
    }

    const id = Number($("#idMovimiento").val());
    const $boton = $("#guardarMovimiento");
    const peticion = id
        ? actualizarMovimiento(id, datos, token)
        : crearMovimiento(datos, token);

    $boton.prop("disabled", true).text("Guardando...");

    peticion
        .then(function() {
            if (token !== tokenSesion) {
                return;
            }

            $(document).trigger("kartera:movimientos-cambiados");
            return actualizarListaSiVisible(token);
        })
        .then(function() {
            if (token !== tokenSesion) {
                return;
            }

            const modal = window.bootstrap.Modal.getInstance(
                document.getElementById("modalMovimiento")
            );

            if (modal) {
                modal.hide();
            }
        })
        .catch(function(error) {
            if (token !== tokenSesion) {
                return;
            }

            mostrarEstadoFormulario(
                error.message || "No se pudo guardar el movimiento.",
                "danger"
            );
        })
        .finally(function() {
            if (token !== tokenSesion) {
                return;
            }

            $boton.prop("disabled", false).text(
                id ? "Guardar cambios" : "Guardar movimiento"
            );
        });
}

//-------------------------------------------
// Configurar el envío del formulario
//-------------------------------------------
function configurarFormularioMovimiento(token) {
    $("#formMovimiento")
        .off("submit.movimientos")
        .on("submit.movimientos", function(evento) {
            evento.preventDefault();
            guardarMovimiento(token);
        });
}

//-------------------------------------------
// Configurar apertura y cierre del modal
//-------------------------------------------
function configurarModalMovimiento() {
    $("#modalMovimiento")
        .off("show.bs.modal.movimientos hidden.bs.modal.movimientos")
        .on("show.bs.modal.movimientos", function() {
            if (!$("#idMovimiento").val()) {
                prepararAlta();
            }
        })
        .on("hidden.bs.modal.movimientos", prepararAlta);
}

//-------------------------------------------
// Abrir el modal para editar
//-------------------------------------------
function editarMovimiento(id) {
    const movimiento = movimientosCache.find(function(elemento) {
        return elemento.id === id;
    });

    if (!movimiento) {
        return;
    }

    $("#idMovimiento").val(String(movimiento.id));
    $("#concepto").val(movimiento.concepto);
    $("#importe").val(movimiento.importe);
    $("#tipo").val(movimiento.tipo);
    $("#fecha").val(movimiento.fecha);
    $("#categoria").val(String(movimiento.categoriaId));
    prepararEdicion();

    window.bootstrap.Modal.getOrCreateInstance(
        document.getElementById("modalMovimiento")
    ).show();
}

//-------------------------------------------
// Confirmar y eliminar un movimiento
//-------------------------------------------
function eliminarMovimientoConfirmado(id, token) {
    const movimiento = movimientosCache.find(function(elemento) {
        return elemento.id === id;
    });

    if (!movimiento
        || !window.confirm(`¿Eliminar el movimiento "${movimiento.concepto}"?`)) {
        return;
    }

    if (!token || token !== tokenSesion) {
        mostrarEstadoMovimientos(
            "Tu sesión no está disponible. Inicia sesión para gestionar movimientos.",
            "error"
        );
        return;
    }

    eliminarMovimiento(id, token)
        .then(function() {
            if (token !== tokenSesion) {
                return;
            }

            $(document).trigger("kartera:movimientos-cambiados");
            return cargarMovimientos(token, paginaActual);
        })
        .catch(function(error) {
            if (token !== tokenSesion) {
                return;
            }

            mostrarEstadoMovimientos(
                error.message || "No se pudo eliminar el movimiento.",
                "error"
            );
        });
}

//-------------------------------------------
// Configurar acciones de la lista
//-------------------------------------------
function configurarVistaMovimientos(token) {
    if (token !== tokenSesion) {
        return;
    }

    $("#ordenMovimientos").val(ordenActual);

    $(document)
        .off("click.movimientos", "[data-accion-movimiento]")
        .on("click.movimientos", "[data-accion-movimiento]", function() {
            const accion = $(this).attr("data-accion-movimiento");
            const id = Number($(this).attr("data-id"));

            if (accion === "editar") {
                editarMovimiento(id);
            } else if (accion === "eliminar") {
                eliminarMovimientoConfirmado(id, token);
            }
        });

    $(document)
        .off("change.movimientos", "#ordenMovimientos")
        .on("change.movimientos", "#ordenMovimientos", function() {
            ordenActual = $(this).val();
            paginaActual = 1;
            cargarMovimientos(token, paginaActual);
        })
        .off("click.movimientos", "#paginaAnteriorMovimientos")
        .on("click.movimientos", "#paginaAnteriorMovimientos", function() {
            if (paginaActual > 1) {
                paginaActual -= 1;
                cargarMovimientos(token, paginaActual);
            }
        })
        .off("click.movimientos", "#paginaSiguienteMovimientos")
        .on("click.movimientos", "#paginaSiguienteMovimientos", function() {
            const numeroPaginas = Math.ceil(
                totalMovimientos / TAMANO_PAGINA
            );

            if (paginaActual < numeroPaginas) {
                paginaActual += 1;
                cargarMovimientos(token, paginaActual);
            }
        });

    cargarMovimientos(token, paginaActual);
}

//-------------------------------------------
// Iniciar el módulo de movimientos
//-------------------------------------------
export function configurarMovimientos(token) {
    if (tokenSesion !== token) {
        numeroSolicitudMovimientos += 1;
        numeroSolicitudCategorias += 1;
        movimientosCache = [];
        categoriasCache = [];
        paginaActual = 1;
        totalMovimientos = 0;
        ordenActual = "asc";
        tokenSesion = token;
    }

    configurarFormularioMovimiento(token);
    configurarModalMovimiento();
    cargarCategoriasFormulario(token);

    $(document)
        .off("kartera:pagina-cargada.movimientos")
        .on("kartera:pagina-cargada.movimientos", function(_evento, pagina) {
            if (pagina === "movimientos") {
                configurarVistaMovimientos(token);
            }
        });

    $(document)
        .off("kartera:categorias-cambiadas.movimientos")
        .on("kartera:categorias-cambiadas.movimientos", function() {
            cargarCategoriasFormulario(token);
        });
}

//-------------------------------------------
// Limpiar los datos al cerrar sesión
//-------------------------------------------
export function limpiarMovimientos() {
    numeroSolicitudMovimientos += 1;
    numeroSolicitudCategorias += 1;
    movimientosCache = [];
    categoriasCache = [];
    paginaActual = 1;
    totalMovimientos = 0;
    ordenActual = "asc";
    tokenSesion = null;
    $(document).off(".movimientos");
    limpiarSelectorCategorias("#categoria", "Selecciona");
    $("#formMovimiento").trigger("reset");
    $("#idMovimiento").val("");
    $("#guardarMovimiento")
        .prop("disabled", false)
        .text("Guardar movimiento");
    $("#mensajeMovimiento").addClass("d-none").text("");
}
