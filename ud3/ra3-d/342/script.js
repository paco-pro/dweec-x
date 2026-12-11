const listaTareas = document.getElementById("listaTareas");
const inputTarea = document.getElementById("inputTarea");
const btnFinal = document.getElementById("btnFinal");
const btnPrincipio = document.getElementById("btnPrincipio");
const btnReiniciar = document.getElementById("btnReiniciar");

// Función auxiliar para validar el campo y crear el nodo <li>
function crearElementoTarea() {
  const texto = inputTarea.value.trim();

  // Si está vacío (o solo tiene espacios), devolvemos null
  if (texto === "") {
    return null;
  }

  const nuevaLi = document.createElement("li");
  nuevaLi.textContent = texto;

  // Limpiamos el input y devolvemos el foco para escribir cómodamente
  inputTarea.value = "";
  inputTarea.focus();

  return nuevaLi;
}

// 1. Insertar al final con append()
btnFinal.addEventListener("click", () => {
  const nuevaLi = crearElementoTarea();
  if (nuevaLi) {
    listaTareas.append(nuevaLi);
  }
});

// 2. Insertar al principio con prepend()
btnPrincipio.addEventListener("click", () => {
  const nuevaLi = crearElementoTarea();
  if (nuevaLi) {
    listaTareas.prepend(nuevaLi);
  }
});

// 3. Sustituir todo el contenido en un solo paso con replaceChildren()
btnReiniciar.addEventListener("click", () => {
  const liReinicio = document.createElement("li");
  liReinicio.textContent = "Lista reiniciada";

  listaTareas.replaceChildren(liReinicio);
});
