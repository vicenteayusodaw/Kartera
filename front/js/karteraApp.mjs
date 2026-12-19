import {
    appCargar,
    configurarNavegacion,
    establecerSesionActiva
} from "./app.js?v=fase7-dashboard-1";
import {
    configurarAutenticacion,
    mostrarUsuarioAutenticado
} from "./paginas/autenticacion.mjs";
import { configurarCategorias } from "./paginas/categorias.mjs";
import {
    configurarInicio,
    limpiarDashboard
} from "./paginas/inicio.mjs?v=fase7-dashboard-1";
import { configurarListados } from "./paginas/listados.mjs?v=29e4ff3";
import { configurarMovimientos } from "./paginas/movimientos.mjs?v=fase7-dashboard-1";
import { obtenerUsuario } from "./servicios/auth.mjs";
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
    appCargar("inicio");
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
            limpiarDashboard();
            establecerSesionActiva(false);
            appCargar("login");
        }
    });

    $(document)
        .off("kartera:sesion-expirada.karteraApp")
        .on("kartera:sesion-expirada.karteraApp", function() {
            if (!obtenerTokenSesion()) {
                return;
            }

            limpiarSesion();
            limpiarDashboard();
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
            const identidad = actualizarUsuarioSesion(usuario);
            iniciarAplicacionPrivada(token, identidad);
        })
        .catch(function(error) {
            if (error.status === 401) {
                return;
            }

            if (error.status === 403 || error.status === 404) {
                limpiarSesion();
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
