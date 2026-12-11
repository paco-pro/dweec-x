function calcularCarrito(productos, descuentoPorcentaje) {

    console.group("Carrito");
    console.log(typeof productos);
    console.log(typeof descuentoPorcentaje);
    console.trace(productos);
    console.table(productos);
    let subtotal = 0;

    for (let i = 0; i < productos.length; i++) {
        console.assert(productos[i]!==undefined,`Cuando la i vale:${i}`);
        subtotal += productos[i].precio; 
    }
    const factorDescuento = 1 - (descuentoPorcentaje / 100); 
    console.log("Descuento:",factorDescuento);
    console.log(subtotal);
    const total = subtotal * factorDescuento;
    console.groupEnd();
    return total;
}

const carrito = [
    { nombre: "Teclado mecánico", precio: 60 },
    { nombre: "Ratón ergonómico", precio: 40 }
];



function pasoC() {
    console.log("Iniciando el carrito");

    const resultado = calcularCarrito(carrito, 10); 
    console.log("resultado:",resultado);
}
function pasoB() { pasoC(); }
function pasoA() { pasoB(); }
pasoA();