import { appCargar, configurarNavegacion } from "./app.js";
import { configurarMovimientos } from "./paginas/movimientos.mjs";
import { obtenerTokenSesion } from "./sesion.mjs";

//-------------------------------------------
// Iniciar Kartera
//-------------------------------------------
$(function() {
    configurarNavegacion();
    configurarMovimientos(obtenerTokenSesion());
    appCargar("inicio");
});
