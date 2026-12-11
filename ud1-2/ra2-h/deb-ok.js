function calcularCarrito(productos, descuentoPorcentaje) {
    console.group("carrito");
    console.trace("Llamada");
    console.log(typeof productos);
    console.log(descuentoPorcentaje);
    console.table(productos);
    let subtotal = 0;

    for (let i = 0; i <= productos.length; i++) {
        console.log(`valor de productos[${i}]`,productos[i]);
        console.assert(productos[i]!==undefined, `Valor undefined cuando i vale ${i}`);
        
        subtotal += productos[i].precio; 
    }
    const factorDescuento = 1 - (descuentoPorcentaje / 10); 
    const total = subtotal * factorDescuento;
    
    console.groupEnd("carrito");

    return total;
}

const carrito = [
    { nombre: "Teclado mecánico", precio: 60 },
    { nombre: "Ratón ergonómico", precio: 40 }
];



function pasoC() {
    console.log("Iniciando compra...");
    const resultado = calcularCarrito(carrito, 10); 
    console.log("Total a pagar:", resultado);
}
function pasoB() { pasoC(); }
function pasoA() { pasoB(); }
pasoA();
