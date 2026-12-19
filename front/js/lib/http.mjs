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
function solicitar(metodo, url, datos, token, incluirMetadatos) {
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
                            $(document).trigger(
                                "kartera:sesion-expirada",
                                [token]
                            );
                        }

                        throw errorHttp;
                    });
            }

            return Promise.resolve(leerRespuesta(respuesta))
                .then(function(datosRespuesta) {
                    if (!incluirMetadatos) {
                        return datosRespuesta;
                    }

                    return {
                        datos: datosRespuesta,
                        total: respuesta.headers.get("X-Total-Count")
                    };
                });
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
    return solicitar("GET", url, undefined, token, false);
}

//-------------------------------------------
// Consultar datos y conservar el total informado por el servidor
//-------------------------------------------
export function getConMetadatos(url, token) {
    return solicitar("GET", url, undefined, token, true);
}

//-------------------------------------------
// Crear datos
//-------------------------------------------
export function post(url, datos, token) {
    return solicitar("POST", url, datos, token, false);
}

//-------------------------------------------
// Reemplazar datos
//-------------------------------------------
export function put(url, datos, token) {
    return solicitar("PUT", url, datos, token, false);
}

//-------------------------------------------
// Borrar datos
//-------------------------------------------
export function del(url, token) {
    return solicitar("DELETE", url, undefined, token, false);
}
