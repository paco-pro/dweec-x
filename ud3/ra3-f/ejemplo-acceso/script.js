const elementoIframe = document.getElementById("marcoReportes");
const inputTitulo = document.getElementById("input-titulo");
const salidaEstado = document.getElementById("salida-estado");

const documentoMarco = elementoIframe.contentDocument;
const ventanaMarco = elementoIframe.contentWindow;


// CASO A: Manipular el DOM interior al hacer clic
document.getElementById("btn-cambiar-dom").addEventListener("click", () => {
  // Consultamos contentDocument justo en el instante del clic
  const texto = inputTitulo.value.trim() || "Reporte Actualizado";
  
  const tituloInterior = documentoMarco.getElementById("titulo-reporte");
  tituloInterior.textContent = texto;
  tituloInterior.style.color = "#38bdf8";
});

// CASO B: Invocar funciones globales al hacer clic
document.getElementById("btn-llamar-funcion").addEventListener("click", () => {
  // Consultamos contentWindow justo en el instante del clic
  const totalVisitas = ventanaMarco.actualizarEstadisticas("Actualizado desde el panel padre");
  
  salidaEstado.textContent = `Función ejecutada. Total de visitas en el marco: ${totalVisitas}`;
});
