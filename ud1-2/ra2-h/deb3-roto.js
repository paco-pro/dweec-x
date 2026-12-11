function calcularCarrito(productos, descuentoPorcentaje) {
    console.group("Carrito");
    console.table(productos);
    console.log(descuentoPorcentaje);
    //console.trace("Llamada");
    
    let subtotal = 0;

    for (let i = 0; i < productos.length; i++) {
        console.assert(productos[i]!==undefined,`Error ${i}`);
        subtotal += productos[i].precio; 
    }

    const factorDescuento = 1 - (descuentoPorcentaje / 100); 
    console.log(factorDescuento);
    const total = subtotal * factorDescuento;
    console.groupEnd();
    return total;
}

const carrito = [
    { nombre: "Teclado mecánico", precio: 60 },
    { nombre: "Ratón ergonómico", precio: 40 }
];

console.log("Iniciando compra...");
const resultado = calcularCarrito(carrito, 10); 
console.log("Total a pagar:", resultado);

