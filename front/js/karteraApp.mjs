import { appCargar, configurarNavegacion } from "./app.js";

//-------------------------------------------
// Preparar la vista previa del formulario
//-------------------------------------------
function configurarVistaPrevia() {
    $("#formMovimiento").on("submit", function(evento) {
        evento.preventDefault();
        $("#mensajeVistaPrevia").removeClass("d-none");
    });
}

//-------------------------------------------
// Iniciar Kartera
//-------------------------------------------
$(function() {
    configurarNavegacion();
    configurarVistaPrevia();
    appCargar("inicio");
});
