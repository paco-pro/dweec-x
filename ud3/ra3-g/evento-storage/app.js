const CLAVE_TEMA = "preferenciaTema";
const botonTema = document.getElementById("btn-tema");
const botonBorrar = document.getElementById("btn-borrar");
const botonLimpiar = document.getElementById("btn-limpiar");
const registro = document.getElementById("registro-eventos");

// 1. Tema en Pico CSS
function aplicarTema(tema) {
  document.documentElement.setAttribute("data-theme", tema);
  botonTema.textContent = tema === "dark" 
    ? "Cambiar a Modo Claro" 
    : "Cambiar a Modo Oscuro";
}

// 2. Estado inicial al cargar
aplicarTema(localStorage.getItem(CLAVE_TEMA) || "light");

// 3. Acciones en la Pestaña A (disparan el evento en la Pestaña B)
botonTema.addEventListener("click", () => {
  const temaActual = document.documentElement.getAttribute("data-theme");
  const nuevoTema = temaActual === "dark" ? "light" : "dark";
  aplicarTema(nuevoTema);
  localStorage.setItem(CLAVE_TEMA, nuevoTema);
});

botonBorrar.addEventListener("click", () => {
  aplicarTema("light");
  localStorage.removeItem(CLAVE_TEMA);
});

botonLimpiar.addEventListener("click", () => {
  aplicarTema("light");
  localStorage.clear();
});

// 4. Escuchar en la otra pestaña y recoger todas las variables del evento
window.addEventListener("storage", (evento) => {
  console.group("Nuevo evento 'storage' detectado");
  console.log(`Se ha modificado la clave (key): ${evento.key}`);
  console.log(`Valor antiguo (oldValue): ${evento.oldValue}`);
  console.log(`Nuevo valor (newValue): ${evento.newValue}`);
  console.log(`URL origen (url): ${evento.url}`);
  console.log("Área de almacenamiento (storageArea):", evento.storageArea);
  console.log("¿Es localStorage?:", evento.storageArea === window.localStorage);
  console.groupEnd();

  // Sincronización visual
  if (evento.key === CLAVE_TEMA) {
    aplicarTema(evento.newValue);
    registro.textContent = `Clave "${evento.key}" actualizada desde ${evento.url}`;
  } else if (evento.key === null) {
    aplicarTema("light");
    registro.textContent = `Almacenamiento limpiado (.clear()) desde ${evento.url}`;
  }
});
