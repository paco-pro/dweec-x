const caja = document.getElementById("miCaja");
const btnModificar = document.getElementById("btnModificar");
const btnRestablecer = document.getElementById("btnRestablecer");

btnModificar.addEventListener("click", () => {
  // Modificación de propiedades de estilo individuales mediante camelCase
  caja.style.width = "300px";
  caja.style.height = "250px";
  caja.style.border = "5px dashed #00aa00";
  caja.style.backgroundColor = "#f0fff0";
});

btnRestablecer.addEventListener("click", () => {
  // Limpieza de estilos en línea asignando cadena vacía para que prevalezca el CSS de origen
  caja.style.width = "";
  caja.style.height = "";
  caja.style.border = "";
  caja.style.backgroundColor = "";
});
