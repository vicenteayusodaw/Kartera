const CLAVE_TOKEN = "karteraToken";

//-------------------------------------------
// Leer el token provisional de sessionStorage
//-------------------------------------------
export function obtenerTokenSesion() {
    return sessionStorage.getItem(CLAVE_TOKEN);
}
