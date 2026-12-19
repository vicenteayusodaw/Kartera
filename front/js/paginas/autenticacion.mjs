import {
    iniciarSesion,
    registrarUsuario
} from "../servicios/auth.mjs?v=fase9-auditoria";
import {
    guardarSesion,
    limpiarSesion,
    obtenerTokenSesion
} from "../sesion.mjs";

let usuarioAutenticado = null;
let numeroSolicitudCredenciales = 0;

//-------------------------------------------
// Mostrar un error de validación junto a su campo
//-------------------------------------------
function mostrarErrorCampo(selector, mensaje) {
    const $campo = $(selector);
    const selectorError = `#${$campo.attr("aria-describedby")}`;

    $campo.toggleClass("is-invalid", Boolean(mensaje))
        .attr("aria-invalid", mensaje ? "true" : "false");
    $(selectorError).text(mensaje);
}

//-------------------------------------------
// Validar el correo antes de enviar el formulario
//-------------------------------------------
function validarCorreo(selector) {
    const campo = $(selector)[0];
    const correo = $(selector).val().trim();

    if (!correo) {
        return { correo, error: "Introduce tu correo electrónico." };
    }

    if (!campo.validity.valid) {
        return { correo, error: "Introduce un correo electrónico válido." };
    }

    return { correo, error: "" };
}

//-------------------------------------------
// Mostrar un mensaje general de autenticación
//-------------------------------------------
function mostrarMensaje(mensaje, tipo) {
    $("#mensajeAutenticacion")
        .removeClass("d-none alert-danger alert-success")
        .addClass(`alert-${tipo}`)
        .text(mensaje);
}

//-------------------------------------------
// Traducir errores de la API a mensajes comprensibles
//-------------------------------------------
function obtenerMensajeError(error, esRegistro) {
    const detalle = String(error.message || "").toLowerCase();

    if (!esRegistro && (error.status === 400 || error.status === 401)) {
        return "El correo o la contraseña no son correctos.";
    }

    if (esRegistro && (error.status === 409
        || detalle.includes("already")
        || detalle.includes("exist")
        || detalle.includes("registered"))) {
        return "Ya existe una cuenta con ese correo electrónico.";
    }

    if (error.status >= 500) {
        return "El servicio no está disponible en este momento. Inténtalo más tarde.";
    }

    return error.message || "No se pudo completar la solicitud. Inténtalo de nuevo.";
}

//-------------------------------------------
// Enviar las credenciales y establecer la sesión
//-------------------------------------------
function enviarCredenciales(peticion, $boton, textoOriginal, esRegistro, callbacks) {
    const solicitud = ++numeroSolicitudCredenciales;
    $("#mensajeAutenticacion").addClass("d-none").text("");
    $boton.prop("disabled", true).text("Conectando...");

    peticion
        .then(function(respuesta) {
            if (solicitud !== numeroSolicitudCredenciales) {
                return;
            }

            limpiarSesion();
            const usuario = guardarSesion(respuesta);
            callbacks.alIniciarSesion(obtenerTokenSesion(), usuario);
        })
        .catch(function(error) {
            if (solicitud !== numeroSolicitudCredenciales) {
                return;
            }

            mostrarMensaje(obtenerMensajeError(error, esRegistro), "danger");
        })
        .finally(function() {
            if (solicitud !== numeroSolicitudCredenciales) {
                return;
            }

            $boton.prop("disabled", false).text(textoOriginal);
        });
}

//-------------------------------------------
// Validar e iniciar sesión
//-------------------------------------------
function enviarLogin(evento, callbacks) {
    evento.preventDefault();

    const correo = validarCorreo("#correoLogin");
    const contrasena = $("#contrasenaLogin").val();
    const errorContrasena = contrasena
        ? ""
        : "Introduce tu contraseña.";

    mostrarErrorCampo("#correoLogin", correo.error);
    mostrarErrorCampo("#contrasenaLogin", errorContrasena);

    if (correo.error || errorContrasena) {
        return;
    }

    enviarCredenciales(
        iniciarSesion(correo.correo, contrasena),
        $("#guardarLogin"),
        "Iniciar sesión",
        false,
        callbacks
    );
}

//-------------------------------------------
// Validar, registrar y abrir la nueva sesión
//-------------------------------------------
function enviarRegistro(evento, callbacks) {
    evento.preventDefault();

    const correo = validarCorreo("#correoRegistro");
    const contrasena = $("#contrasenaRegistro").val();
    const confirmar = $("#confirmarContrasena").val();
    const errorContrasena = contrasena
        ? ""
        : "Introduce una contraseña.";
    let errorConfirmar = "";

    if (!confirmar) {
        errorConfirmar = "Repite la contraseña.";
    } else if (contrasena !== confirmar) {
        errorConfirmar = "Las contraseñas no coinciden.";
    }

    mostrarErrorCampo("#correoRegistro", correo.error);
    mostrarErrorCampo("#contrasenaRegistro", errorContrasena);
    mostrarErrorCampo("#confirmarContrasena", errorConfirmar);

    if (correo.error || errorContrasena || errorConfirmar) {
        return;
    }

    enviarCredenciales(
        registrarUsuario(correo.correo, contrasena),
        $("#guardarRegistro"),
        "Crear cuenta",
        true,
        callbacks
    );
}

//-------------------------------------------
// Configurar formularios y cierre de sesión
//-------------------------------------------
export function configurarAutenticacion(callbacks) {
    $(document)
        .off("kartera:pagina-cargada.identidadAutenticacion")
        .on("kartera:pagina-cargada.identidadAutenticacion", function(_evento, pagina) {
            if (pagina === "login" || pagina === "registro") {
                numeroSolicitudCredenciales += 1;
            }

            if (pagina === "inicio" || pagina === "mas") {
                actualizarIdentidadVisible();
            }
        })
        .off("submit.autenticacion", "#formLogin")
        .on("submit.autenticacion", "#formLogin", function(evento) {
            enviarLogin(evento, callbacks);
        })
        .off("submit.autenticacion", "#formRegistro")
        .on("submit.autenticacion", "#formRegistro", function(evento) {
            enviarRegistro(evento, callbacks);
        })
        .off("click.autenticacion", "[data-cerrar-sesion]")
        .on("click.autenticacion", "[data-cerrar-sesion]", function() {
            numeroSolicitudCredenciales += 1;
            limpiarSesion();
            callbacks.alCerrarSesion();
        });
}

//-------------------------------------------
// Mostrar la identidad del usuario con texto seguro
//-------------------------------------------
export function mostrarUsuarioAutenticado(usuario) {
    usuarioAutenticado = usuario;
    actualizarIdentidadVisible();
}

//-------------------------------------------
// Limpiar la identidad visible al cerrar sesión
//-------------------------------------------
export function limpiarUsuarioAutenticado() {
    usuarioAutenticado = null;
    $("[data-usuario-email], [data-saludo-usuario]").text("");
    $("[data-usuario-inicial]").text("?");
}

//-------------------------------------------
// Actualizar la identidad en las partes del shell ya cargadas
//-------------------------------------------
function actualizarIdentidadVisible() {
    if (!usuarioAutenticado) {
        return;
    }

    const email = usuarioAutenticado.email;
    const inicial = email.charAt(0).toUpperCase();

    $("[data-usuario-email]").text(email);
    $("[data-usuario-inicial]").text(inicial);
    $("[data-saludo-usuario]").text(`Hola, ${email}`);
}
