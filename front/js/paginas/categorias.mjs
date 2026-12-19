import {
    actualizarCategoria,
    crearCategoria,
    eliminarCategoria,
    obtenerCategorias
} from "../servicios/categorias.mjs?v=fase9-auditoria";
import {
    obtenerMovimientos
} from "../servicios/movimientos.mjs?v=fase9-auditoria";

let categoriasCache = [];
let tokenSesion = null;
let numeroSolicitudCategorias = 0;

//-------------------------------------------
// Crear un botón de acción seguro
//-------------------------------------------
function crearBotonAccion(texto, accion, categoria) {
    return $("<button>", {
        type: "button",
        "data-accion-categoria": accion,
        "data-id": categoria.id,
        "aria-label": `${texto} ${categoria.nombre}`
    })
        .addClass("btn btn-link btn-sm p-0")
        .text(texto);
}

//-------------------------------------------
// Crear la tarjeta móvil de una categoría
//-------------------------------------------
function crearTarjetaCategoria(categoria) {
    const $datos = $("<div>");
    $datos.append(
        $("<strong>").text(categoria.nombre),
        $("<span>")
            .addClass("d-block texto-secundario")
            .text(categoria.descripcion || "Sin descripción")
    );

    const $acciones = $("<div>")
        .addClass("d-flex gap-2")
        .append(
            crearBotonAccion("Editar", "editar", categoria),
            crearBotonAccion("Eliminar", "eliminar", categoria)
        );

    return $("<div>", { class: "col-12" }).append(
        $("<article>", { class: "tarjeta" }).append(
            $("<div>", {
                class: "d-flex align-items-center justify-content-between gap-3"
            }).append($datos, $acciones)
        )
    );
}

//-------------------------------------------
// Crear la fila de escritorio de una categoría
//-------------------------------------------
function crearFilaCategoria(categoria) {
    const $acciones = $("<td>")
        .addClass("text-end")
        .append(
            crearBotonAccion("Editar", "editar", categoria),
            $("<span>").text(" "),
            crearBotonAccion("Eliminar", "eliminar", categoria)
        );

    return $("<tr>").append(
        $("<td>").text(categoria.nombre),
        $("<td>").text(categoria.descripcion || "Sin descripción"),
        $acciones
    );
}

//-------------------------------------------
// Mostrar un estado de la lista
//-------------------------------------------
function mostrarEstadoCategorias(mensaje, tipo) {
    const $estado = $("#estadoCategorias");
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
// Pintar categorías en móvil y escritorio
//-------------------------------------------
function renderizarCategorias(categorias) {
    const $listaMovil = $("#listaCategoriasMovil");
    const $tabla = $("#tablaCategoriasCuerpo");
    $listaMovil.empty();
    $tabla.empty();

    if (categorias.length === 0) {
        mostrarEstadoCategorias("No hay categorías para mostrar.", "vacio");
        return;
    }

    $("#estadoCategorias").addClass("d-none").text("");

    categorias.forEach(function(categoria) {
        $listaMovil.append(crearTarjetaCategoria(categoria));
        $tabla.append(crearFilaCategoria(categoria));
    });
}

//-------------------------------------------
// Cargar categorías reales desde la API
//-------------------------------------------
function cargarCategorias(token) {
    const $estado = $("#estadoCategorias");

    if (!$estado.length || token !== tokenSesion) {
        return Promise.resolve();
    }

    if (!token) {
        mostrarEstadoCategorias(
            "Tu sesión no está disponible. Inicia sesión para gestionar categorías.",
            "error"
        );
        return Promise.resolve();
    }

    const solicitud = ++numeroSolicitudCategorias;

    $estado
        .removeClass("d-none estado-vacio alert alert-danger")
        .addClass("estado-vacio")
        .attr("aria-busy", "true")
        .text("Cargando categorías...");
    $("#listaCategoriasMovil").empty();
    $("#tablaCategoriasCuerpo").empty();

    return obtenerCategorias({}, token)
        .then(function(categorias) {
            if (token !== tokenSesion
                || solicitud !== numeroSolicitudCategorias
                || !$estado[0].isConnected) {
                return;
            }

            categoriasCache = categorias;
            renderizarCategorias(categorias);
        })
        .catch(function(error) {
            if (token !== tokenSesion
                || solicitud !== numeroSolicitudCategorias
                || !$estado[0].isConnected) {
                return;
            }

            mostrarEstadoCategorias(
                error.message || "No se pudieron cargar las categorías.",
                "error"
            );
        });
}

//-------------------------------------------
// Mostrar el estado del formulario
//-------------------------------------------
function mostrarEstadoFormulario(mensaje, tipo) {
    const $mensaje = $("#mensajeCategoria");
    $mensaje
        .removeClass("d-none alert-success alert-danger alert-warning")
        .addClass(`alert-${tipo}`)
        .text(mensaje);
}

//-------------------------------------------
// Leer y normalizar el formulario
//-------------------------------------------
function leerFormularioCategoria() {
    return {
        nombre: $("#nombreCategoria").val().trim(),
        descripcion: $("#descripcionCategoria").val().trim()
    };
}

//-------------------------------------------
// Validar los datos de la categoría
//-------------------------------------------
function validarCategoria(datos) {
    const errores = {};
    const idActual = Number($("#idCategoria").val());
    const nombreNormalizado = datos.nombre.toLocaleLowerCase("es");

    if (!datos.nombre) {
        errores.nombre = "Escribe un nombre.";
    } else if (categoriasCache.some(function(categoria) {
        return categoria.id !== idActual
            && categoria.nombre.trim().toLocaleLowerCase("es")
                === nombreNormalizado;
    })) {
        errores.nombre = "Ya existe una categoría con ese nombre.";
    }

    return errores;
}

//-------------------------------------------
// Mostrar errores por campo
//-------------------------------------------
function mostrarErroresCategoria(errores) {
    $("#formCategoria .is-invalid")
        .removeClass("is-invalid")
        .removeAttr("aria-invalid");
    $("#formCategoria .invalid-feedback").text("");

    if (errores.nombre) {
        $("#nombreCategoria")
            .addClass("is-invalid")
            .attr("aria-invalid", "true");
        $("#errorNombreCategoria").text(errores.nombre);
    }
}

//-------------------------------------------
// Preparar el modal para crear
//-------------------------------------------
function prepararAltaCategoria() {
    $("#formCategoria")[0].reset();
    $("#idCategoria").val("");
    $("#formCategoria .is-invalid")
        .removeClass("is-invalid")
        .removeAttr("aria-invalid");
    $("#formCategoria .invalid-feedback").text("");
    $("#mensajeCategoria").addClass("d-none").text("");
    $("#subtituloModalCategoria").text("Nueva categoría");
    $("#tituloModalCategoria").text("Añadir categoría");
    $("#guardarCategoria").text("Guardar categoría");
}

//-------------------------------------------
// Preparar el modal para editar
//-------------------------------------------
function prepararEdicionCategoria() {
    $("#subtituloModalCategoria").text("Editar categoría");
    $("#tituloModalCategoria").text("Editar categoría");
    $("#guardarCategoria").text("Guardar cambios");
    $("#mensajeCategoria").addClass("d-none").text("");
}

//-------------------------------------------
// Actualizar la lista si está visible
//-------------------------------------------
function actualizarListaSiVisible(token) {
    if ($("#estadoCategorias").length) {
        return cargarCategorias(token);
    }

    return Promise.resolve();
}

//-------------------------------------------
// Guardar alta o edición
//-------------------------------------------
function guardarCategoria(token) {
    const datos = leerFormularioCategoria();
    const errores = validarCategoria(datos);
    mostrarErroresCategoria(errores);

    if (Object.keys(errores).length > 0) {
        return;
    }

    if (!token || token !== tokenSesion) {
        mostrarEstadoFormulario(
            "Tu sesión no está disponible. Inicia sesión para gestionar categorías.",
            "danger"
        );
        return;
    }

    const id = Number($("#idCategoria").val());
    const $boton = $("#guardarCategoria");
    const peticion = id
        ? actualizarCategoria(id, datos, token)
        : crearCategoria(datos, token);

    $boton.prop("disabled", true).text("Guardando...");

    peticion
        .then(function() {
            if (token !== tokenSesion) {
                return;
            }

            return actualizarListaSiVisible(token);
        })
        .then(function() {
            if (token !== tokenSesion) {
                return;
            }

            $(document).trigger("kartera:categorias-cambiadas");
            const modal = window.bootstrap.Modal.getInstance(
                document.getElementById("modalCategoria")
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
                error.message || "No se pudo guardar la categoría.",
                "danger"
            );
        })
        .finally(function() {
            if (token !== tokenSesion) {
                return;
            }

            $boton.prop("disabled", false).text(
                id ? "Guardar cambios" : "Guardar categoría"
            );
        });
}

//-------------------------------------------
// Configurar el envío del formulario
//-------------------------------------------
function configurarFormularioCategoria(token) {
    $("#formCategoria")
        .off("submit.categorias")
        .on("submit.categorias", function(evento) {
            evento.preventDefault();
            guardarCategoria(token);
        });
}

//-------------------------------------------
// Configurar apertura y cierre del modal
//-------------------------------------------
function configurarModalCategoria() {
    $("#modalCategoria")
        .off("show.bs.modal.categorias hidden.bs.modal.categorias")
        .on("show.bs.modal.categorias", function() {
            if (!$("#idCategoria").val()) {
                prepararAltaCategoria();
            }
        })
        .on("hidden.bs.modal.categorias", prepararAltaCategoria);
}

//-------------------------------------------
// Abrir el modal para editar
//-------------------------------------------
function editarCategoria(id) {
    const categoria = categoriasCache.find(function(elemento) {
        return elemento.id === id;
    });

    if (!categoria) {
        return;
    }

    $("#idCategoria").val(String(categoria.id));
    $("#nombreCategoria").val(categoria.nombre);
    $("#descripcionCategoria").val(categoria.descripcion || "");
    prepararEdicionCategoria();

    window.bootstrap.Modal.getOrCreateInstance(
        document.getElementById("modalCategoria")
    ).show();
}

//-------------------------------------------
// Confirmar y eliminar una categoría libre
//-------------------------------------------
function eliminarCategoriaConfirmado(id, token) {
    const categoria = categoriasCache.find(function(elemento) {
        return elemento.id === id;
    });

    if (!categoria) {
        return;
    }

    if (!token) {
        mostrarEstadoCategorias(
            "Tu sesión no está disponible. Inicia sesión para gestionar categorías.",
            "error"
        );
        return;
    }

    obtenerMovimientos({ categoriaId: id }, token)
        .then(function(movimientos) {
            if (token !== tokenSesion) {
                return;
            }

            if (movimientos.length > 0) {
                mostrarEstadoCategorias(
                    "Esta categoría tiene movimientos asociados y no se puede eliminar.",
                    "error"
                );
                return;
            }

            if (!window.confirm(
                `¿Eliminar la categoría "${categoria.nombre}"?`
            )) {
                return;
            }

            return eliminarCategoria(id, token)
                .then(function() {
                    if (token !== tokenSesion) {
                        return;
                    }

                    return cargarCategorias(token);
                })
                .then(function() {
                    if (token !== tokenSesion) {
                        return;
                    }

                    $(document).trigger("kartera:categorias-cambiadas");
                });
        })
        .catch(function(error) {
            if (token !== tokenSesion) {
                return;
            }

            mostrarEstadoCategorias(
                error.message || "No se pudo comprobar la categoría.",
                "error"
            );
        });
}

//-------------------------------------------
// Configurar acciones de la lista
//-------------------------------------------
function configurarAccionesCategorias(token) {
    $(document)
        .off("click.categorias", "[data-accion-categoria]")
        .on("click.categorias", "[data-accion-categoria]", function() {
            const accion = $(this).attr("data-accion-categoria");
            const id = Number($(this).attr("data-id"));

            if (accion === "editar") {
                editarCategoria(id);
            } else if (accion === "eliminar") {
                eliminarCategoriaConfirmado(id, token);
            }
        });
}

//-------------------------------------------
// Configurar la vista de categorías
//-------------------------------------------
function configurarVistaCategorias(token) {
    configurarAccionesCategorias(token);
    cargarCategorias(token);
}

//-------------------------------------------
// Iniciar el módulo de categorías
//-------------------------------------------
export function configurarCategorias(token) {
    if (tokenSesion !== token) {
        numeroSolicitudCategorias += 1;
        categoriasCache = [];
        tokenSesion = token;
    }

    configurarFormularioCategoria(token);
    configurarModalCategoria();

    $(document)
        .off("kartera:pagina-cargada.categorias")
        .on("kartera:pagina-cargada.categorias", function(_evento, pagina) {
            if (pagina === "categorias") {
                configurarVistaCategorias(token);
            }
        });
}

//-------------------------------------------
// Limpiar los datos al cerrar sesión
//-------------------------------------------
export function limpiarCategorias() {
    numeroSolicitudCategorias += 1;
    categoriasCache = [];
    tokenSesion = null;
    $(document).off(".categorias");
    $("#formCategoria").off(".categorias");
    $("#modalCategoria").off(".categorias");

    if ($("#formCategoria").length) {
        $("#formCategoria")[0].reset();
        $("#idCategoria").val("");
        $("#mensajeCategoria").addClass("d-none").text("");
    }

    $("#guardarCategoria")
        .prop("disabled", false)
        .text("Guardar categoría");
}
