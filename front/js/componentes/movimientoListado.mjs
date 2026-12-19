//-------------------------------------------
// Crear una tarjeta móvil de movimiento sin acciones
//-------------------------------------------
export function crearTarjetaMovimientoListado(movimiento, nombreCategoria) {
    const tipo = movimiento.tipo === "ingreso" ? "Ingreso" : "Gasto";
    const importe = movimiento.tipo === "ingreso"
        ? movimiento.importe
        : -movimiento.importe;
    const $icono = $("<span>")
        .addClass("movimiento__icono")
        .text(movimiento.concepto.charAt(0).toUpperCase());
    const $datos = $("<span>").append(
        $("<span>").addClass("movimiento__nombre").text(movimiento.concepto),
        $("<span>")
            .addClass("movimiento__meta")
            .text(`${tipo} · ${nombreCategoria} · ${formatearFecha(movimiento.fecha)}`)
    );
    const $importe = $("<strong>")
        .addClass("movimiento__importe")
        .text(formatearMoneda(importe));

    if (movimiento.tipo === "ingreso") {
        $importe.addClass("movimiento__importe--ingreso");
    } else {
        $icono.addClass("movimiento__icono--gasto");
    }

    return $("<div>")
        .addClass("movimiento")
        .append($icono, $datos, $importe);
}

//-------------------------------------------
// Crear una fila de escritorio de movimiento sin acciones
//-------------------------------------------
export function crearFilaMovimientoListado(movimiento, nombreCategoria) {
    const tipo = movimiento.tipo === "ingreso" ? "Ingreso" : "Gasto";
    const importe = movimiento.tipo === "ingreso"
        ? movimiento.importe
        : -movimiento.importe;
    const $importe = $("<td>")
        .addClass("text-end")
        .text(formatearMoneda(importe));

    if (movimiento.tipo === "ingreso") {
        $importe.addClass("text-success");
    }

    return $("<tr>").append(
        $("<td>").text(movimiento.concepto),
        $("<td>").text(tipo),
        $("<td>").text(nombreCategoria),
        $("<td>").text(formatearFecha(movimiento.fecha)),
        $importe
    );
}

//-------------------------------------------
// Formatear importes y fechas del listado
//-------------------------------------------
function formatearMoneda(importe) {
    return new Intl.NumberFormat("es-ES", {
        style: "currency",
        currency: "EUR",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(importe);
}

function formatearFecha(fecha) {
    const partes = fecha.split("-");

    if (partes.length !== 3) {
        return fecha;
    }

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}
