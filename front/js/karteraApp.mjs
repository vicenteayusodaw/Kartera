import {
    appCargar,
    configurarNavegacion,
    establecerSesionActiva
} from "./app.js?v=fase9-auditoria";
import {
    configurarAutenticacion,
    limpiarUsuarioAutenticado,
    mostrarUsuarioAutenticado
} from "./paginas/autenticacion.mjs?v=fase9-auditoria";
import {
    configurarCategorias,
    limpiarCategorias
} from "./paginas/categorias.mjs?v=fase9-auditoria";
import {
    configurarInicio,
    limpiarDashboard
} from "./paginas/inicio.mjs?v=fase9-auditoria";
import {
    configurarListados,
    limpiarListados
} from "./paginas/listados.mjs?v=fase9-auditoria";
import {
    configurarListadosCategorias,
    limpiarListadosCategorias
} from "./paginas/listadosCategorias.mjs?v=fase9-auditoria";
import {
    configurarMovimientos,
    limpiarMovimientos
} from "./paginas/movimientos.mjs?v=fase9-auditoria";
import { obtenerUsuario } from "./servicios/auth.mjs?v=fase9-auditoria";
import {
    actualizarUsuarioSesion,
    limpiarSesion,
    obtenerTokenSesion,
    obtenerUsuarioSesion
} from "./sesion.mjs";

//-------------------------------------------
// Preparar la aplicación privada con su token vigente
//-------------------------------------------
function iniciarAplicacionPrivada(token, usuario) {
    establecerSesionActiva(true);
    mostrarUsuarioAutenticado(usuario);
    configurarInicio(token);
    configurarMovimientos(token);
    configurarCategorias(token);
    configurarListados(token);
    configurarListadosCategorias(token);
    appCargar("inicio");
}

//-------------------------------------------
// Vaciar los datos privados de la sesión anterior
//-------------------------------------------
function limpiarDatosPrivados() {
    limpiarDashboard();
    limpiarMovimientos();
    limpiarCategorias();
    limpiarListados();
    limpiarListadosCategorias();
    limpiarUsuarioAutenticado();
}

//-------------------------------------------
// Mostrar login con un aviso después de cargar su fragmento
//-------------------------------------------
function mostrarLoginConAviso(mensaje) {
    $(document).one("kartera:pagina-cargada.avisoAutenticacion", function(_evento, pagina) {
        if (pagina === "login") {
            $("#mensajeAutenticacion")
                .removeClass("d-none alert-success")
                .addClass("alert-danger")
                .text(mensaje);
        }
    });

    appCargar("login");
}

//-------------------------------------------
// Iniciar Kartera
//-------------------------------------------
$(function() {
    configurarNavegacion();
    configurarAutenticacion({
        alIniciarSesion: iniciarAplicacionPrivada,
        alCerrarSesion: function() {
            limpiarDatosPrivados();
            establecerSesionActiva(false);
            appCargar("login");
        }
    });

    $(document)
        .off("kartera:sesion-expirada.karteraApp")
        .on("kartera:sesion-expirada.karteraApp", function(_evento, tokenExpirado) {
            if (!tokenExpirado || obtenerTokenSesion() !== tokenExpirado) {
                return;
            }

            limpiarSesion();
            limpiarDatosPrivados();
            establecerSesionActiva(false);
            mostrarLoginConAviso(
                "La sesión ha caducado o no es válida. Inicia sesión de nuevo."
            );
        });

    const token = obtenerTokenSesion();
    const usuarioSesion = obtenerUsuarioSesion();

    if (!token || !usuarioSesion) {
        limpiarDashboard();
        limpiarSesion();
        establecerSesionActiva(false);
        appCargar("login");
        return;
    }

    obtenerUsuario(usuarioSesion.id, token)
        .then(function(usuario) {
            if (obtenerTokenSesion() !== token) {
                return;
            }

            const identidad = actualizarUsuarioSesion(usuario);
            iniciarAplicacionPrivada(token, identidad);
        })
        .catch(function(error) {
            if (obtenerTokenSesion() !== token) {
                return;
            }

            if (error.status === 401) {
                return;
            }

            if (error.status === 403 || error.status === 404) {
                limpiarSesion();
                limpiarDatosPrivados();
                establecerSesionActiva(false);
                mostrarLoginConAviso(
                    "La sesión guardada ya no es válida. Inicia sesión de nuevo."
                );
                return;
            }

            establecerSesionActiva(false);
            mostrarLoginConAviso(
                error.message || "No se pudo validar la sesión. Inténtalo de nuevo."
            );
        });
});
