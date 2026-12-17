//-------------------------------------------
// Crear cabeceras de una petición
//-------------------------------------------
function crearCabeceras(datos, token) {
    const cabeceras = {
        Accept: "application/json"
    };

    if (datos !== undefined) {
        cabeceras["Content-Type"] = "application/json";
    }

    if (token) {
        cabeceras.Authorization = `Bearer ${token}`;
    }

    return cabeceras;
}

//-------------------------------------------
// Leer una respuesta JSON o devolver null
//-------------------------------------------
function leerRespuesta(respuesta) {
    if (respuesta.status === 204) {
        return null;
    }

    return respuesta.json();
}

//-------------------------------------------
// Ejecutar una petición Fetch
//-------------------------------------------
function solicitar(metodo, url, datos, token) {
    const opciones = {
        method: metodo,
        headers: crearCabeceras(datos, token)
    };

    if (datos !== undefined) {
        opciones.body = JSON.stringify(datos);
    }

    return fetch(url, opciones)
        .then(function(respuesta) {
            if (!respuesta.ok) {
                return respuesta.json()
                    .catch(function() {
                        return {};
                    })
                    .then(function(cuerpo) {
                        const mensaje = typeof cuerpo === "string"
                            ? cuerpo
                            : cuerpo.message || `Error HTTP ${respuesta.status}`;
                        const errorHttp = new Error(mensaje);
                        errorHttp.status = respuesta.status;

                        if (respuesta.status === 401 && token) {
                            $(document).trigger("kartera:sesion-expirada");
                        }

                        throw errorHttp;
                    });
            }

            return leerRespuesta(respuesta);
        })
        .catch(function(error) {
            if (error instanceof TypeError) {
                throw new Error("No se pudo conectar con la API.");
            }

            throw error;
        });
}

//-------------------------------------------
// Consultar datos
//-------------------------------------------
export function get(url, token) {
    return solicitar("GET", url, undefined, token);
}

//-------------------------------------------
// Crear datos
//-------------------------------------------
export function post(url, datos, token) {
    return solicitar("POST", url, datos, token);
}

//-------------------------------------------
// Reemplazar datos
//-------------------------------------------
export function put(url, datos, token) {
    return solicitar("PUT", url, datos, token);
}

//-------------------------------------------
// Borrar datos
//-------------------------------------------
export function del(url, token) {
    return solicitar("DELETE", url, undefined, token);
}
