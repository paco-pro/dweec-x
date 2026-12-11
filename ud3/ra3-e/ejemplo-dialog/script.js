const mi_dialogo = document.querySelector("#mi-dialogo");
const btnAbrir = document.querySelector("#abrir");

// 1. Abrir como modal
btnAbrir.addEventListener("click", () => {
  mi_dialogo.showModal();
});

// 2. Detectar qué botón se pulsó al cerrarse
mi_dialogo.addEventListener("close", () => {
  console.log("Acción elegida:", mi_dialogo.returnValue); // "aceptar", "cancelar" o "" (si usó Esc)
});
mi_dialogo.addEventListener("cancel", () => {
  console.log("El usuario usó ESC para cerrar el diálogo"); // (si usó Esc)
});



