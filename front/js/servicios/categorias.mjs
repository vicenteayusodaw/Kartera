import { URL_BACKEND } from "../environment.js";
import { del, get, post, put } from "../lib/http.mjs?v=fase9-auditoria";

const RECURSO = "categorias";

//-------------------------------------------
// Construir la URL de categorías
//-------------------------------------------
function crearUrl(parametros) {
    const consulta = new URLSearchParams(parametros).toString();
    const base = `${URL_BACKEND}/${RECURSO}`;

    return consulta ? `${base}?${consulta}` : base;
}

//-------------------------------------------
// Obtener la colección de categorías
//-------------------------------------------
export function obtenerCategorias(parametros = {}, token) {
    return get(crearUrl(parametros), token);
}

//-------------------------------------------
// Obtener una categoría por id
//-------------------------------------------
export function obtenerCategoria(id, token) {
    return get(`${URL_BACKEND}/${RECURSO}/${id}`, token);
}

//-------------------------------------------
// Crear una categoría
//-------------------------------------------
export function crearCategoria(categoria, token) {
    return post(`${URL_BACKEND}/${RECURSO}`, categoria, token);
}

//-------------------------------------------
// Actualizar una categoría
//-------------------------------------------
export function actualizarCategoria(id, categoria, token) {
    return put(`${URL_BACKEND}/${RECURSO}/${id}`, categoria, token);
}

//-------------------------------------------
// Eliminar una categoría
//-------------------------------------------
export function eliminarCategoria(id, token) {
    return del(`${URL_BACKEND}/${RECURSO}/${id}`, token);
}
