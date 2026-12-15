import { URL_BACKEND } from "../environment.js";
import { post } from "../lib/http.mjs";

//-------------------------------------------
// Registrar la cuenta de demostración
//-------------------------------------------
export function registrarUsuario(email, password) {
    return post(`${URL_BACKEND}/register`, { email, password });
}

//-------------------------------------------
// Iniciar sesión y obtener el token
//-------------------------------------------
export function iniciarSesion(email, password) {
    return post(`${URL_BACKEND}/login`, { email, password });
}
