const CLAVE_TOKEN = "karteraToken";
const CLAVE_USUARIO_ID = "karteraUsuarioId";
const CLAVE_USUARIO_EMAIL = "karteraUsuarioEmail";

//-------------------------------------------
// Leer el token JWT de sessionStorage
//-------------------------------------------
export function obtenerTokenSesion() {
    return sessionStorage.getItem(CLAVE_TOKEN);
}

//-------------------------------------------
// Guardar una sesión devuelta por la API
//-------------------------------------------
export function guardarSesion(respuesta) {
    if (!respuesta || typeof respuesta.accessToken !== "string"
        || !respuesta.accessToken) {
        throw new Error("La API no devolvió un token de sesión válido.");
    }

    const usuario = guardarUsuarioSesion(respuesta.user);
    sessionStorage.setItem(CLAVE_TOKEN, respuesta.accessToken);
    return usuario;
}

//-------------------------------------------
// Leer el identificador de usuario guardado
//-------------------------------------------
export function obtenerIdUsuarioSesion() {
    return sessionStorage.getItem(CLAVE_USUARIO_ID);
}

//-------------------------------------------
// Leer la identidad de la sesión actual
//-------------------------------------------
export function obtenerUsuarioSesion() {
    const id = obtenerIdUsuarioSesion();
    const email = sessionStorage.getItem(CLAVE_USUARIO_EMAIL);
    const idNumerico = Number(id);

    if (!Number.isSafeInteger(idNumerico) || idNumerico < 1 || !email) {
        return null;
    }

    return { id: String(idNumerico), email };
}

//-------------------------------------------
// Actualizar los datos públicos del usuario
//-------------------------------------------
export function actualizarUsuarioSesion(usuario) {
    return guardarUsuarioSesion(usuario);
}

//-------------------------------------------
// Eliminar la sesión local
//-------------------------------------------
export function limpiarSesion() {
    sessionStorage.removeItem(CLAVE_TOKEN);
    sessionStorage.removeItem(CLAVE_USUARIO_ID);
    sessionStorage.removeItem(CLAVE_USUARIO_EMAIL);
}

//-------------------------------------------
// Guardar solo la identidad necesaria para mostrar la sesión
//-------------------------------------------
function guardarUsuarioSesion(usuario) {
    const id = Number(usuario && usuario.id);
    const email = usuario && typeof usuario.email === "string"
        ? usuario.email
        : "";

    if (!Number.isSafeInteger(id) || id < 1 || !email) {
        throw new Error("La API no devolvió los datos de usuario esperados.");
    }

    const identidad = {
        id: String(id),
        email
    };

    sessionStorage.setItem(CLAVE_USUARIO_ID, identidad.id);
    sessionStorage.setItem(CLAVE_USUARIO_EMAIL, identidad.email);
    return identidad;
}
