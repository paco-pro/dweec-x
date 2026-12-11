// 1. SELECCIÓN DE ELEMENTOS DEL DOM
const tarjeta = document.querySelector("#tarjeta");
const btnOscuro = document.querySelector("#btn-oscuro");
const btnOcultar = document.querySelector("#btn-ocultar");
const btnExito = document.querySelector("#btn-exito");
const btnBorde = document.querySelector("#btn-borde");
const btnReset = document.querySelector("#btn-reset");


// 2. EVENTOS Y MANIPULACIÓN DE CLASES

// CASO A: classList.toggle() -> Ideal para interruptores (on/off)
btnOscuro.addEventListener("click", () => {
  // Si 'modo-oscuro' existe en el body la quita; si no existe, la añade
  document.body.classList.toggle("modo-oscuro");
  if (document.body.classList.contains("modo-oscuro")) {
    btnOscuro.textContent = "Modo Claro";
  } else {
    btnOscuro.textContent = "Modo Oscuro";
  }
});

btnOcultar.addEventListener("click", () => {
  // Alterna la visibilidad de la tarjeta añadiendo o quitando .oculto
  tarjeta.classList.toggle("oculto");
});


// CASO B: classList.replace() -> Sustituir un estado por otro
btnExito.addEventListener("click", () => {
  // Reemplaza la clase antigua por la nueva sin afectar a '.caja' o '.resaltado'
  tarjeta.classList.replace("estado-pendiente", "estado-completado");
  tarjeta.textContent = "Estado actual: ¡Tarea completada!";
});


// CASO C: classList.contains(), add() y remove() -> Lógica condicional
btnBorde.addEventListener("click", () => {
  // Comprobamos si la tarjeta ya tiene la clase 'resaltado' (devuelve true o false)
  if (tarjeta.classList.contains("resaltado")) {
    tarjeta.classList.remove("resaltado"); // Si la tiene, la quitamos
  } else {
    tarjeta.classList.add("resaltado");    // Si no la tiene, la añadimos
  }
});


// CASO D: element.className -> Sobrescribir TODAS las clases de golpe
btnReset.addEventListener("click", () => {
  // Borra cualquier clase extra (.resaltado, .estado-completado) y deja solo las iniciales
  tarjeta.className = "caja estado-pendiente";
  tarjeta.textContent = "Estado actual: Tarea pendiente de revisión.";
});

const btnError = document.querySelector("#btn-error");

btnError.addEventListener("click", () => {
  tarjeta.classList.remove("estado-pendiente", "estado-completado");
  tarjeta.classList.add("estado-error");
  tarjeta.textContent = "Estado actual: Error en la revisión.";
});
