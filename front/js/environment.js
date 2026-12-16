const esDesarrolloLocal = window.location.hostname === "localhost"
    || window.location.hostname === "127.0.0.1";

export const URL_BACKEND = esDesarrolloLocal
    ? "http://localhost:3000"
    : "https://kartera-api.onrender.com";
export const TAMANO_PAGINA = 5;
