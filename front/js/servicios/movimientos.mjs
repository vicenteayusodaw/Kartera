import { URL_BACKEND } from "../environment.js";
import {
    del,
    get,
    getConMetadatos,
    post,
    put
} from "../lib/http.mjs?v=fase9-auditoria";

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
// Obtener movimientos paginados y el total de coincidencias
//-------------------------------------------
export function obtenerMovimientosPaginados(parametros, token) {
    return getConMetadatos(crearUrl(parametros), token)
        .then(function(respuesta) {
            const total = Number(respuesta.total);

            if (!Array.isArray(respuesta.datos)
                || respuesta.total === null
                || !Number.isSafeInteger(total)
                || total < 0) {
                throw new Error("La API no informó correctamente el total de movimientos.");
            }

            return {
                movimientos: respuesta.datos,
                total
            };
        });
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
