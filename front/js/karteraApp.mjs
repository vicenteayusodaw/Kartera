import { appCargar, configurarNavegacion } from "./app.js";
import { configurarCategorias } from "./paginas/categorias.mjs";
import { configurarMovimientos } from "./paginas/movimientos.mjs";
import { obtenerTokenSesion } from "./sesion.mjs";

//-------------------------------------------
// Iniciar Kartera
//-------------------------------------------
$(function() {
    configurarNavegacion();
    const token = obtenerTokenSesion();
    configurarMovimientos(token);
    configurarCategorias(token);
    appCargar("inicio");
});
