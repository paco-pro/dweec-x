const inputTexto = document.getElementById("inputTexto");
const btnTextoSeguro = document.getElementById("btnTextoSeguro");
const btnHtml = document.getElementById("btnHtml");
const contenedorResultado = document.getElementById("contenedorResultado");

// 1. Inserción segura: escapa las etiquetas y las muestra literalmente
btnTextoSeguro.addEventListener("click", () => {
  contenedorResultado.textContent = inputTexto.value;
});

// 2. Inserción HTML: el navegador interpreta y renderiza las etiquetas HTML
btnHtml.addEventListener("click", () => {
  contenedorResultado.innerHTML = inputTexto.value;
});
