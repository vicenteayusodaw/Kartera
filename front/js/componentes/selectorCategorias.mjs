import {
    obtenerCategorias
} from "../servicios/categorias.mjs?v=fase9-auditoria";

const solicitudes = new WeakMap();

//-------------------------------------------
// Cargar categorías en cualquier selector indicado
//-------------------------------------------
export function cargarSelectorCategorias(selector, token, textoInicial) {
    const $selector = $(selector);
    const elemento = $selector[0];

    if (!elemento) {
        return Promise.reject(
            new Error("No se encontró el selector de categorías.")
        );
    }

    if (!token) {
        return Promise.reject(new Error("Tu sesión no está disponible."));
    }

    const solicitud = (solicitudes.get(elemento) || 0) + 1;
    solicitudes.set(elemento, solicitud);
    $selector
        .prop("disabled", true)
        .attr("aria-busy", "true");

    return obtenerCategorias({}, token)
        .then(function(categorias) {
            if (!Array.isArray(categorias)) {
                throw new Error("La API devolvió categorías no válidas.");
            }

            if (!elemento.isConnected || solicitudes.get(elemento) !== solicitud) {
                return categorias;
            }

            $selector.empty().append(
                $("<option>", { value: "" }).text(textoInicial)
            );

            categorias.forEach(function(categoria) {
                $selector.append(
                    $("<option>", { value: categoria.id }).text(categoria.nombre)
                );
            });

            $selector
                .prop("disabled", false)
                .attr("aria-busy", "false");

            return categorias;
        })
        .catch(function(error) {
            if (elemento.isConnected && solicitudes.get(elemento) === solicitud) {
                $selector
                    .empty()
                    .append($("<option>", { value: "" }).text(textoInicial))
                    .prop("disabled", true)
                    .attr("aria-busy", "false");
            }

            throw error;
        });
}

//-------------------------------------------
// Vaciar y cancelar solicitudes de un selector
//-------------------------------------------
export function limpiarSelectorCategorias(selector, textoInicial) {
    $(selector).each(function() {
        const solicitud = (solicitudes.get(this) || 0) + 1;
        solicitudes.set(this, solicitud);

        $(this)
            .empty()
            .append($("<option>", { value: "" }).text(textoInicial))
            .prop("disabled", true)
            .attr("aria-busy", "false");
    });
}
