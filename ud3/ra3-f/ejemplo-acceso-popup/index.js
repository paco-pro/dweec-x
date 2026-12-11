let ventanaHija = null; // Guardará la referencia al objeto Window de la ventana abierta

const estadoPadre = document.getElementById("estado-padre");
const resultadoCasoA = document.getElementById("resultado-caso-a");

// 1. Abrir la ventana hija con window.open()
document.getElementById("btn-abrir-hija").addEventListener("click", () => {
  // Si no está abierta o el usuario la cerró manualmente (.closed)
  if (!ventanaHija || ventanaHija.closed) {
    ventanaHija = window.open(
      "contenido.html",
      "VentanaReportes",
      "width=650,height=450,left=200,top=150"
    );
    actualizarEstado("Ventana hija abierta y lista.");
  } else {
    // Si ya estaba abierta, la traemos al frente
    ventanaHija.focus();
  }
});

// 2. Cerrar la ventana hija desde el padre
document.getElementById("btn-cerrar-hija").addEventListener("click", () => {
  if (ventanaHija && !ventanaHija.closed) {
    ventanaHija.close();
    actualizarEstado("Ventana hija cerrada desde el padre.");
  }
});

// 3. CASO A: Invocación desde el Padre hacia la Hija (usando la referencia ventanaHija)
document.getElementById("btn-leer-hija").addEventListener("click", () => {
  // Comprobamos que exista y no haya sido cerrada por el usuario
  if (!ventanaHija || ventanaHija.closed) {
    resultadoCasoA.textContent = "Primero debes abrir la ventana hija.";
    return;
  }

  // Leemos variable global e invocamos función de contenido.js
  
  const totalAnterior = ventanaHija.totalVentas;
  ventanaHija.focus();

  ventanaHija.actualizarGrafica();

  resultadoCasoA.textContent = `Valor leído antes: ${totalAnterior} €. Nuevo total en hija: ${ventanaHija.totalVentas} €.`;
});

// 4. Función global del Padre para que la Hija la invoque mediante window.opener (CASO B)
function notificarCierreTarea() {
  document.title = "Reporte procesado con éxito";
  actualizarEstado("¡Tarea finalizada! (Notificado desde la ventana hija mediante window.opener)");
}

function actualizarEstado(mensaje) {
  estadoPadre.textContent = "";
  const fuerte = document.createElement("strong");
  fuerte.append(mensaje);
  estadoPadre.append("Estado: ", fuerte);
}
