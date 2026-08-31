// Configuración de Mocha y Chai
const chai = require('chai');
const { it } = require('mocha');

const { expect } = chai;
// Importamos la función que vamos a implementar con TDD
const { validarPedido } = require('../src/validarPedido');

describe("test validarPedido", () => {

    it("pedido no tiene productos", () => {

        // Arrange , primer pedido que vamos a validar
        // , no tiene productos, pero si tiene un total 
        // y un metodo de pago

        const pedido = {
            items: [],
            total: 100000,
            metodoPago: "tarjeta"
        };

        // Act
        const resultado = validarPedido(pedido);

        // [NUEVO CODIGO] parra ssaber que trajo o imprimir el resultado , en el hacer que pasen 
        // hacemso esto siempre que queremos ver que trajo la funcion validarPedido, para saber
        //  que trajo o imprimir el resultado

        // console.log("resultado  \n--->", resultado);

        // Assert, Verifica que valido sea exactamente false
        expect(resultado.valido).to.be.false;

        //Verifica que el arreglo errores contenga ese mensaje.
        expect(resultado.errores).to.include(
            "El pedido debe tener al menos un producto"
        );
    });

    it("pedido tiene total igual a 0", () => {

        // Arrange , segundo pedido que vamos a validar
        // , tiene productos, pero su total es igual a 0
        // y tiene un metodo de pago valido

        const pedido = {
            items: ["Producto 1"],
            total: 0,
            metodoPago: "tarjeta"
        };

        // Act
        const resultado = validarPedido(pedido);

        // [NUEVO CODIGO] para saber que trajo o imprimir el resultado , en el hacer que pasen 
        // hacemso esto siempre que queremos ver que trajo la funcion validarPedido, para saber
        //  que trajo o imprimir el resultado

        //console.log("resultado  \n--->", resultado);

        // Assert, Verifica que valido sea exactamente false
        expect(resultado.valido).to.be.false;

        // Verifica que el arreglo errores contenga ese mensaje.
        expect(resultado.errores).to.include(
            "El total debe ser mayor a 0"
        );
    });

    it("pedido tiene metodo de pago no valido", () => {

        // Arrange , tercer pedido que vamos a validar
        // , tiene productos y un total positivo
        // , pero tiene un metodo de pago no permitido

        const pedido = {
            items: ["Producto 1"],
            total: 100000,
            metodoPago: "efectivo"
        };

        // Act
        const resultado = validarPedido(pedido);

        // [NUEVO CODIGO] para saber que trajo o imprimir el resultado
        // console.log("resultado  \n--->", resultado);

        // Assert, Verifica que valido sea exactamente false
        expect(resultado.valido).to.be.false;

        // Verifica que el arreglo errores contenga ese mensaje.
        expect(resultado.errores).to.include(
            "Método de pago no válido"
        );
    });

    it("pedido contraentrega supera los 500000", () => {

        // Arrange , cuarto pedido que vamos a validar
        // , tiene productos y un total positivo
        // , pero el metodo contraentrega supera el limite permitido

        const pedido = {
            items: ["Producto 1"],
            total: 600000,
            metodoPago: "contraentrega"
        };

        // Act
        const resultado = validarPedido(pedido);

        // [NUEVO CODIGO] para saber que trajo o imprimir el resultado
        // console.log("resultado  \n--->", resultado);

        // Assert, Verifica que valido sea exactamente false
        expect(resultado.valido).to.be.false;

        // Verifica que el arreglo errores contenga ese mensaje.
        expect(resultado.errores).to.include(
            "El pago contraentrega no admite pedidos mayores a $500.000"
        );
    });


    // camino feliz, el pedido es valido, tiene productos, un total positivo y un metodo de pago valido
    it("pedido valido", () => {

        // Arrange , quinto pedido que vamos a validar
        // , tiene productos, un total positivo
        // , y un metodo de pago valido

        const pedido = {
            items: ["Producto 1"],
            total: 100000,
            metodoPago: "tarjeta"
        };

        // Act
        const resultado = validarPedido(pedido);

        // [NUEVO CODIGO] para saber que trajo o imprimir el resultado
        // console.log("resultado  \n--->", resultado);

        // Assert, Verifica que valido sea exactamente true
        expect(resultado.valido).to.be.true;

        // Verifica que el arreglo errores este vacio.
        expect(resultado.errores).to.be.an("array").that.is.empty;
    });

});