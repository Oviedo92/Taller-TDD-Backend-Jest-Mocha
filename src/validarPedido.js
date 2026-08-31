const metodosPagoValidos = ["tarjeta", "PSE", "contraentrega"];

function validarPedido(pedido) {

    const errores = [];

    if (pedido.items.length === 0) {
        errores.push("El pedido debe tener al menos un producto");
    }

    if (pedido.total <= 0) {
        errores.push("El total debe ser mayor a 0");
    }

    if (!metodosPagoValidos.includes(pedido.metodoPago)) {
        errores.push("Método de pago no válido");
    }

    if (pedido.metodoPago === "contraentrega" && pedido.total > 500000) {
        errores.push("El pago contraentrega no admite pedidos mayores a $500.000");
    }
  
    return {
        valido: errores.length === 0,
        errores: errores
    };
}

module.exports = { validarPedido };