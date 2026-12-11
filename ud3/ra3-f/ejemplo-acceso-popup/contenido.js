// Variable global accesible desde index.js mediante ventanaHija.totalVentas
var totalVentas = 15400;

// Función global accesible desde index.js mediante ventanaHija.actualizarGrafica()
function actualizarGrafica() {
  totalVentas += 2500;
  document.getElementById("texto-ventas").textContent = `${totalVentas} €`;
  document.getElementById("barra-grafica").value = 85;
}

// CASO B: Desde la ventana Hija hacia la Padre usando window.opener
document.getElementById("btn-avisar-padre").addEventListener("click", () => {
  // Verificamos que la ventana padre siga abierta
  if (window.opener && !window.opener.closed) {
    window.opener.notificarCierreTarea();
  } else {
    alert("La ventana padre ya no está disponible.");
  }
});

// Notificar al padre y cerrar la propia ventana hija
document.getElementById("btn-autocerrar").addEventListener("click", () => {
  if (window.opener && !window.opener.closed) {
    window.opener.notificarCierreTarea();
  }
  window.close(); // Cierra esta ventana emergente
});
