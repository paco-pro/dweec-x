const marco = document.getElementById("marcoCalculos");
const resultadoCasoA = document.getElementById("resultado-caso-a");
const estadoPadre = document.getElementById("estado-padre");

// CASO A: Desde la ventana contenedora hacia el interior del iframe
document.getElementById("btn-leer-iframe").addEventListener("click", () => {
//  const totalCalculado = marco.contentWindow.totalVentas;
  const totalCalculado = marco.contentWindow.obtenerTotalVentas();
//  const textoVentas = marco.contentDocument.getElementById("texto-ventas").textContent;

  marco.contentWindow.actualizarGrafica();
//  const textoVentasActualizado = marco.contentDocument.getElementById("texto-ventas").textContent;
//  const totalCalculadoActualizado = marco.contentWindow.totalVentas;
  const totalCalculadoActualizado = marco.contentWindow.obtenerTotalVentas();
  resultadoCasoA.textContent = `Valor leído antes de actualizar: ${totalCalculado} €. Nuevo total: ${totalCalculadoActualizado} €.`;
//  resultadoCasoA.textContent = `Valor leído antes de actualizar: ${textoVentas} €. Nuevo total: ${textoVentasActualizado} €.`;
});

// Función global declarada en el padre para que contenido.js pueda invocarla (CASO B)
function notificarCierreTarea() {
  estadoPadre.textContent = "";
  const mensaje = document.createElement("strong");
  mensaje.append("¡Tarea finalizada! (Notificado desde contenido.html y título actualizado)");
  estadoPadre.append("Estado: ", mensaje);
}
