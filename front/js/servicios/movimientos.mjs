import { URL_BACKEND } from "../environment.js";
import { del, get, post, put } from "../lib/http.mjs";

const RECURSO = "movimientos";

//-------------------------------------------
// Construir la URL de movimientos
//-------------------------------------------
function crearUrl(parametros) {
    const consulta = new URLSearchParams(parametros).toString();
    const base = `${URL_BACKEND}/${RECURSO}`;

    return consulta ? `${base}?${consulta}` : base;
}

//-------------------------------------------
// Obtener la colección de movimientos
//-------------------------------------------
export function obtenerMovimientos(parametros = {}, token) {
    return get(crearUrl(parametros), token);
}

//-------------------------------------------
// Obtener un movimiento por id
//-------------------------------------------
export function obtenerMovimiento(id, token) {
    return get(`${URL_BACKEND}/${RECURSO}/${id}`, token);
}

//-------------------------------------------
// Crear un movimiento
//-------------------------------------------
export function crearMovimiento(movimiento, token) {
    return post(`${URL_BACKEND}/${RECURSO}`, movimiento, token);
}

//-------------------------------------------
// Actualizar un movimiento
//-------------------------------------------
export function actualizarMovimiento(id, movimiento, token) {
    return put(`${URL_BACKEND}/${RECURSO}/${id}`, movimiento, token);
}

//-------------------------------------------
// Eliminar un movimiento
//-------------------------------------------
export function eliminarMovimiento(id, token) {
    return del(`${URL_BACKEND}/${RECURSO}/${id}`, token);
}
