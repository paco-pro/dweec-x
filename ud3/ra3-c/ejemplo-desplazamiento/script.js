// 1. Funciones de desplazamiento
function irAMatriculacion() {
  const seccionDestino = document.getElementById("seccion-matriculacion");
  seccionDestino.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

function irAMiSeccion() {
  document.querySelector("#mi-seccion").scrollIntoView({
    behavior: "smooth",
    block: "center",   // 'start' (arriba), 'center' (centro), 'end' (abajo), 'nearest'
    inline: "nearest"  // Alineación horizontal
  });
}

function bajarUnaPantalla() {
  window.scrollTo({
    top: window.scrollY + window.innerHeight,
    behavior: "smooth"
  });
}

function volverArriba() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// 2. Asignación de eventos (DOM listo gracias al atributo 'defer')
document.getElementById("btn-matriculacion").addEventListener("click", irAMatriculacion);
document.getElementById("btn-mi-seccion").addEventListener("click", irAMiSeccion);

// Para botones que aparecen varias veces en la página, recorremos todos con querySelectorAll
document.querySelectorAll(".btn-bajar").forEach((boton) => {
  boton.addEventListener("click", bajarUnaPantalla);
});

document.querySelectorAll(".btn-subir").forEach((boton) => {
  boton.addEventListener("click", volverArriba);
});
