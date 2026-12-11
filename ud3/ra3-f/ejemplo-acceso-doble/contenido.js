// Variable global (con var para que pertenezca a window)
//var totalVentas = 15400;

let totalVentas = 15400; // Privada con let (no ensucia window)

function obtenerTotalVentas() {
  return totalVentas;
}

// Función global accesible desde index.js mediante contentWindow
function actualizarGrafica() {
  totalVentas += 2500;
  document.getElementById("texto-ventas").textContent = `${totalVentas} €`;
  document.getElementById("barra-grafica").value = 85;
}

// CASO B: Desde contenido.js hacia index.js (ventana padre)
document.getElementById("btn-avisar-padre").addEventListener("click", () => {
  window.parent.document.title = "Reporte procesado con éxito";
  window.parent.notificarCierreTarea();
});
