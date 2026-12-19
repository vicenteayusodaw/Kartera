import { URL_BACKEND } from "../environment.js";
import { get, post } from "../lib/http.mjs?v=fase9-auditoria";

//-------------------------------------------
// Registrar una cuenta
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

//-------------------------------------------
// Obtener el perfil de la sesión autenticada
//-------------------------------------------
export function obtenerUsuario(id, token) {
    return get(`${URL_BACKEND}/users/${id}`, token);
}
