import {
    obtenerCategorias
} from "../servicios/categorias.mjs?v=fase9-auditoria";
import {
    obtenerMovimientos
} from "../servicios/movimientos.mjs?v=fase9-auditoria";

let tokenActivo = null;
let numeroSolicitud = 0;

const formatoMoneda = new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
});

//-------------------------------------------
// Sumar céntimos sin perder precisión
//-------------------------------------------
function sumarCentimos(total, importe) {
    const resultado = total + importe;

    if (!Number.isSafeInteger(resultado)) {
        throw new Error("El importe total supera el rango que se puede calcular.");
    }

    return resultado;
}

//-------------------------------------------
// Convertir un importe de la API a céntimos
//-------------------------------------------
function convertirACentimos(importe) {
    const valor = Number(importe);
    const centimos = Math.round(valor * 100);

    if (!Number.isFinite(valor)
        || valor <= 0
        || !Number.isSafeInteger(centimos)
        || centimos <= 0) {
        throw new Error("La API devolvió un importe no válido.");
    }

    return centimos;
}

//-------------------------------------------
// Validar una fecha ISO y obtener su mes
//-------------------------------------------
function obtenerClaveMes(fecha) {
    const coincidencia = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(fecha));

    if (!coincidencia) {
        throw new Error("La API devolvió una fecha no válida.");
    }

    const anio = Number(coincidencia[1]);
    const mes = Number(coincidencia[2]);
    const dia = Number(coincidencia[3]);
    const diasDelMes = new Date(Date.UTC(anio, mes, 0)).getUTCDate();

    if (mes < 1 || mes > 12 || dia < 1 || dia > diasDelMes) {
        throw new Error("La API devolvió una fecha no válida.");
    }

    return `${coincidencia[1]}-${coincidencia[2]}`;
}

//-------------------------------------------
// Crear los seis meses naturales de la gráfica
//-------------------------------------------
function crearMesesGrafica(fechaActual) {
    const meses = [];

    for (let desplazamiento = -5; desplazamiento <= 0; desplazamiento += 1) {
        const fecha = new Date(
            fechaActual.getFullYear(),
            fechaActual.getMonth() + desplazamiento,
            1
        );
        const clave = `${fecha.getFullYear()}-${String(
            fecha.getMonth() + 1
        ).padStart(2, "0")}`;

        meses.push({
            clave,
            etiqueta: new Intl.DateTimeFormat("es-ES", {
                month: "short"
            }).format(fecha).replace(".", "")
        });
    }

    return meses;
}

//-------------------------------------------
// Calcular totales históricos y agrupaciones mensuales
//-------------------------------------------
function calcularResumen(movimientos, categorias, fechaActual) {
    let ingresosHistoricos = 0;
    let gastosHistoricos = 0;
    let gastosMesActual = 0;
    const mesActual = `${fechaActual.getFullYear()}-${String(
        fechaActual.getMonth() + 1
    ).padStart(2, "0")}`;
    const totalesPorMes = new Map();
    const gastosPorCategoria = new Map();
    const mesesGrafica = crearMesesGrafica(fechaActual);

    mesesGrafica.forEach(function(mes) {
        totalesPorMes.set(mes.clave, { ingresos: 0, gastos: 0 });
    });

    movimientos.forEach(function(movimiento) {
        if (movimiento.tipo !== "ingreso" && movimiento.tipo !== "gasto") {
            throw new Error("La API devolvió un tipo de movimiento no válido.");
        }

        const centimos = convertirACentimos(movimiento.importe);
        const claveMes = obtenerClaveMes(movimiento.fecha);

        if (movimiento.tipo === "ingreso") {
            ingresosHistoricos = sumarCentimos(ingresosHistoricos, centimos);
        } else {
            gastosHistoricos = sumarCentimos(gastosHistoricos, centimos);

            if (claveMes === mesActual) {
                gastosMesActual = sumarCentimos(gastosMesActual, centimos);
                const claveCategoria = String(movimiento.categoriaId);
                const totalCategoria = gastosPorCategoria.get(claveCategoria) || 0;
                gastosPorCategoria.set(
                    claveCategoria,
                    sumarCentimos(totalCategoria, centimos)
                );
            }
        }

        const totalMes = totalesPorMes.get(claveMes);

        if (totalMes) {
            const tipo = movimiento.tipo === "ingreso" ? "ingresos" : "gastos";
            totalMes[tipo] = sumarCentimos(totalMes[tipo], centimos);
        }
    });

    const meses = mesesGrafica.map(function(mes) {
        const totales = totalesPorMes.get(mes.clave);
        return {
            etiqueta: mes.etiqueta,
            ingresos: totales.ingresos,
            gastos: totales.gastos
        };
    });

    const categoriasMes = Array.from(gastosPorCategoria.entries())
        .map(function(entrada) {
            const categoria = categorias.find(function(elemento) {
                return String(elemento.id) === entrada[0];
            });

            return {
                nombre: categoria ? categoria.nombre : "Categoría no disponible",
                importe: entrada[1]
            };
        })
        .sort(function(a, b) {
            return b.importe - a.importe;
        });

    const movimientosRecientes = movimientos.slice()
        .sort(function(a, b) {
            return String(b.fecha).localeCompare(String(a.fecha));
        })
        .slice(0, 5);
    const saldoHistorico = ingresosHistoricos - gastosHistoricos;

    if (!Number.isSafeInteger(saldoHistorico)) {
        throw new Error("El saldo supera el rango que se puede calcular.");
    }

    return {
        ingresosHistoricos,
        gastosHistoricos,
        saldoHistorico,
        gastosMesActual,
        meses,
        categoriasMes,
        movimientosRecientes
    };
}

//-------------------------------------------
// Formatear céntimos como euros
//-------------------------------------------
function formatearMoneda(centimos) {
    return formatoMoneda.format(centimos / 100);
}

//-------------------------------------------
// Formatear la fecha ISO para mostrarla
//-------------------------------------------
function formatearFecha(fecha) {
    const partes = fecha.split("-");
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

//-------------------------------------------
// Mostrar el estado de carga o error
//-------------------------------------------
function mostrarEstadoDashboard(mensaje, tipo) {
    const $estado = $("#estadoDashboard");

    $estado
        .removeClass("d-none estado-vacio alert alert-info alert-danger")
        .attr("aria-busy", tipo === "cargando" ? "true" : "false")
        .text(mensaje);

    if (tipo === "error") {
        $estado.addClass("alert alert-danger");
    } else {
        $estado.addClass("estado-vacio");
    }
}

//-------------------------------------------
// Vaciar los datos de Inicio al cambiar de sesión
//-------------------------------------------
function limpiarVistaInicio() {
    if (!$("#dashboardInicio").length) {
        return;
    }

    $("#saldoDisponible, #totalIngresosHistorico, #totalGastosHistorico")
        .text("—");
    $("#graficaBarras, #resumenGraficaBarras, #listaGastosCategoria")
        .empty();
    $("#listaUltimosMovimientosMovil, #tablaUltimosMovimientos")
        .empty();
    $("#estadoGraficaIngresos, #estadoGastosCategoria, #estadoUltimosMovimientos")
        .addClass("d-none")
        .text("");
    $("#ultimosMovimientosMovil, #ultimosMovimientosTabla")
        .addClass("inicio-contenedor-vacio");
    $("#estadoDashboard").addClass("d-none").text("");
}

//-------------------------------------------
// Mostrar un error sin conservar cifras anteriores
//-------------------------------------------
function mostrarErrorDashboard(error) {
    limpiarVistaInicio();
    mostrarEstadoDashboard(
        error.message || "No se pudo cargar el resumen. Inténtalo de nuevo.",
        "error"
    );
}

//-------------------------------------------
// Crear una barra de la gráfica mensual
//-------------------------------------------
function crearBarra(tipo, importe, maximo) {
    const porcentaje = maximo > 0 ? (importe / maximo) * 100 : 0;

    return $("<span>")
        .addClass(`grafica-barras__barra grafica-barras__barra--${tipo}`)
        .attr("aria-hidden", "true")
        .css("height", `${porcentaje}%`);
}

//-------------------------------------------
// Dibujar ingresos y gastos de los últimos seis meses
//-------------------------------------------
function renderizarGraficaIngresos(meses) {
    const $grafica = $("#graficaBarras");
    const $resumen = $("#resumenGraficaBarras");
    const maximo = Math.max.apply(null, meses.map(function(mes) {
        return Math.max(mes.ingresos, mes.gastos);
    }));

    $grafica.empty();
    $resumen.empty();

    meses.forEach(function(mes) {
        $grafica.append(
            $("<div>")
                .addClass("grafica-barras__grupo")
                .append(
                    crearBarra("ingreso", mes.ingresos, maximo),
                    crearBarra("gasto", mes.gastos, maximo)
                )
        );

        $resumen.append(
            $("<div>")
                .addClass("grafica-barras__mes")
                .append(
                    $("<strong>").text(mes.etiqueta),
                    $("<span>")
                        .addClass("grafica-barras__valor grafica-barras__valor--ingreso")
                        .text(`Ingresos ${formatearMoneda(mes.ingresos)}`),
                    $("<span>")
                        .addClass("grafica-barras__valor grafica-barras__valor--gasto")
                        .text(`Gastos ${formatearMoneda(mes.gastos)}`)
                )
        );
    });

    const hayMovimientos = meses.some(function(mes) {
        return mes.ingresos > 0 || mes.gastos > 0;
    });

    $("#graficaBarras").attr(
        "aria-label",
        "Ingresos y gastos de los últimos seis meses, con cantidades por mes"
    );
    $("#estadoGraficaIngresos")
        .toggleClass("d-none", hayMovimientos)
        .text(hayMovimientos
            ? ""
            : "No hay movimientos en los últimos seis meses.");
}

//-------------------------------------------
// Dibujar los gastos del mes actual por categoría
//-------------------------------------------
function renderizarGastosCategoria(categoriasMes, totalGastosMes) {
    const $lista = $("#listaGastosCategoria");
    $lista.empty();

    if (totalGastosMes === 0) {
        $("#estadoGastosCategoria")
            .removeClass("d-none")
            .text("No hay gastos este mes.");
        return;
    }

    $("#estadoGastosCategoria").addClass("d-none").text("");

    categoriasMes.forEach(function(categoria) {
        const porcentaje = categoria.importe / totalGastosMes * 100;
        const porcentajeVisible = new Intl.NumberFormat("es-ES", {
            maximumFractionDigits: 1
        }).format(porcentaje);
        const $nombre = $("<span>")
            .addClass("categoria-fila__nombre")
            .attr("title", categoria.nombre)
            .text(categoria.nombre);
        const $importe = $("<strong>")
            .addClass("categoria-fila__importe")
            .text(formatearMoneda(categoria.importe));
        const $porcentaje = $("<strong>")
            .addClass("categoria-fila__porcentaje")
            .text(`${porcentajeVisible}%`);
        const $progreso = $("<span>")
            .addClass("categoria-fila__progreso")
            .css("width", `${porcentaje}%`);

        $lista.append(
            $("<div>")
                .addClass("categoria-fila")
                .append(
                    $nombre,
                    $importe,
                    $porcentaje,
                    $("<span>")
                        .addClass("categoria-fila__barra")
                        .append($progreso)
                )
        );
    });
}

//-------------------------------------------
// Crear la tarjeta móvil de un movimiento reciente
//-------------------------------------------
function crearMovimientoMovil(movimiento, categorias) {
    const categoria = categorias.find(function(elemento) {
        return String(elemento.id) === String(movimiento.categoriaId);
    });
    const nombreCategoria = categoria
        ? categoria.nombre
        : "Categoría no disponible";
    const $icono = $("<span>")
        .addClass("movimiento__icono")
        .text(nombreCategoria.charAt(0).toUpperCase());
    const $datos = $("<span>").append(
        $("<span>")
            .addClass("movimiento__nombre")
            .text(movimiento.concepto),
        $("<span>")
            .addClass("movimiento__meta")
            .text(`${nombreCategoria} · ${formatearFecha(movimiento.fecha)}`)
    );
    const importe = convertirACentimos(movimiento.importe);
    const $cantidad = $("<strong>")
        .addClass("movimiento__importe")
        .text(`${movimiento.tipo === "ingreso" ? "+" : "−"}${formatearMoneda(importe)}`);

    if (movimiento.tipo === "gasto") {
        $icono.addClass("movimiento__icono--gasto");
    } else {
        $cantidad.addClass("movimiento__importe--ingreso");
    }

    return $("<div>")
        .addClass("movimiento")
        .append($icono, $datos, $cantidad);
}

//-------------------------------------------
// Crear la fila de escritorio de un movimiento reciente
//-------------------------------------------
function crearFilaMovimiento(movimiento, categorias) {
    const categoria = categorias.find(function(elemento) {
        return String(elemento.id) === String(movimiento.categoriaId);
    });
    const cantidad = convertirACentimos(movimiento.importe);
    const $importe = $("<td>")
        .addClass("text-end")
        .text(`${movimiento.tipo === "ingreso" ? "+" : "−"}${formatearMoneda(cantidad)}`);

    if (movimiento.tipo === "ingreso") {
        $importe.addClass("text-success");
    }

    return $("<tr>").append(
        $("<td>").text(movimiento.concepto),
        $("<td>").text(categoria ? categoria.nombre : "Categoría no disponible"),
        $("<td>").text(formatearFecha(movimiento.fecha)),
        $importe
    );
}

//-------------------------------------------
// Dibujar los cinco movimientos más recientes
//-------------------------------------------
function renderizarMovimientosRecientes(movimientos, categorias) {
    const $listaMovil = $("#listaUltimosMovimientosMovil");
    const $tabla = $("#tablaUltimosMovimientos");
    $listaMovil.empty();
    $tabla.empty();

    if (movimientos.length === 0) {
        $("#ultimosMovimientosMovil, #ultimosMovimientosTabla")
            .addClass("inicio-contenedor-vacio");
        $("#estadoUltimosMovimientos")
            .removeClass("d-none")
            .text("Todavía no hay movimientos.");
        return;
    }

    $("#estadoUltimosMovimientos").addClass("d-none").text("");
    $("#ultimosMovimientosMovil, #ultimosMovimientosTabla")
        .removeClass("inicio-contenedor-vacio");

    movimientos.forEach(function(movimiento) {
        $listaMovil.append(crearMovimientoMovil(movimiento, categorias));
        $tabla.append(crearFilaMovimiento(movimiento, categorias));
    });
}

//-------------------------------------------
// Mostrar los indicadores históricos y las gráficas
//-------------------------------------------
function renderizarDashboard(resumen, categorias) {
    $("#saldoDisponible").text(formatearMoneda(resumen.saldoHistorico));
    $("#totalIngresosHistorico").text(
        formatearMoneda(resumen.ingresosHistoricos)
    );
    $("#totalGastosHistorico").text(
        formatearMoneda(resumen.gastosHistoricos)
    );
    $("#graficaBarras").attr(
        "aria-label",
        "Gráfica de ingresos y gastos de los últimos seis meses"
    );

    renderizarGraficaIngresos(resumen.meses);
    renderizarGastosCategoria(
        resumen.categoriasMes,
        resumen.gastosMesActual
    );
    renderizarMovimientosRecientes(
        resumen.movimientosRecientes,
        categorias
    );
}

//-------------------------------------------
// Cargar datos completos de la cuenta autenticada
//-------------------------------------------
function cargarDashboard(token) {
    if (!token || !$("#dashboardInicio").length) {
        return Promise.resolve();
    }

    const solicitud = ++numeroSolicitud;
    mostrarEstadoDashboard("Cargando tu resumen...", "cargando");

    return Promise.all([
        obtenerMovimientos({ _sort: "fecha", _order: "desc" }, token),
        obtenerCategorias({}, token)
    ])
        .then(function(respuestas) {
            if (solicitud !== numeroSolicitud
                || token !== tokenActivo
                || !$("#dashboardInicio").length) {
                return;
            }

            if (!Array.isArray(respuestas[0]) || !Array.isArray(respuestas[1])) {
                throw new Error("La API devolvió una respuesta no válida.");
            }

            const resumen = calcularResumen(
                respuestas[0],
                respuestas[1],
                new Date()
            );
            renderizarDashboard(resumen, respuestas[1]);
            $("#estadoDashboard")
                .addClass("d-none")
                .attr("aria-busy", "false")
                .text("");
        })
        .catch(function(error) {
            if (solicitud === numeroSolicitud
                && token === tokenActivo
                && $("#dashboardInicio").length) {
                mostrarErrorDashboard(error);
            }
        });
}

//-------------------------------------------
// Borrar el estado del dashboard al cerrar sesión
//-------------------------------------------
export function limpiarDashboard() {
    tokenActivo = null;
    numeroSolicitud += 1;
    limpiarVistaInicio();
}

//-------------------------------------------
// Configurar Inicio y sincronizar cambios de datos
//-------------------------------------------
export function configurarInicio(token) {
    if (tokenActivo !== token) {
        numeroSolicitud += 1;
        tokenActivo = token;
        limpiarVistaInicio();
    }

    $(document)
        .off("kartera:pagina-cargada.inicio")
        .on("kartera:pagina-cargada.inicio", function(_evento, pagina) {
            if (pagina === "inicio") {
                cargarDashboard(token);
            }
        })
        .off("kartera:movimientos-cambiados.inicio")
        .on("kartera:movimientos-cambiados.inicio", function() {
            if (token === tokenActivo && $("#dashboardInicio").length) {
                cargarDashboard(token);
            }
        })
        .off("kartera:categorias-cambiadas.inicio")
        .on("kartera:categorias-cambiadas.inicio", function() {
            if (token === tokenActivo && $("#dashboardInicio").length) {
                cargarDashboard(token);
            }
        });
}
