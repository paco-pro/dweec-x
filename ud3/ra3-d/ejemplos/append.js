// 1. Selección de elementos del DOM
const lista = document.getElementById("lista");
const btnPrepend = document.getElementById("btn-prepend");
const btnAppend = document.getElementById("btn-append");
const btnReplace = document.getElementById("btn-replace");
const btnVaciar = document.getElementById("btn-vaciar");
const btnXss = document.getElementById("btn-xss");

let contador = 1;

// 2. Función auxiliar para crear un <li> rápidamente
function crearItem(texto) {
  const li = document.createElement("li");
  li.textContent = texto;
  return li;
}

// 3. Funciones de cada acción
function probarPrepend() {
  const etiqueta = document.createElement("mark");
  etiqueta.textContent = "NUEVO";

  // Inserta el nodo <mark> y un nodo <li> antes del primer hijo
  lista.prepend(etiqueta, crearItem(`Elemento al principio #${contador++}`));
}

function probarAppend() {
  const itemA = crearItem(`Elemento al final #${contador++}`);
  const itemB = crearItem(`Otro más #${contador++}`);

  // Mezcla nodos <li> y texto plano al final de la lista
  lista.append(itemA, itemB, " -> (Texto suelto añadido con append)");
}

function probarReplace() {
  const nuevosModulos = [
    crearItem("DWEC - Desarrollo Web en Entorno Cliente"),
    crearItem("DWES - Desarrollo Web en Entorno Servidor"),
    crearItem("DIW - Diseño de Interfaces Web")
  ];

  // Sustituye todo el contenido anterior de la lista
  lista.replaceChildren(...nuevosModulos);
}

function vaciarLista() {
  // Vacía el contenedor sin argumentos
  lista.replaceChildren();
}

function probarSeguridadXSS() {
  const xss = '<img src="x" onerror="alert(\'Hackeado\')">';
  lista.append(crearItem(xss));
}

// 4. Asignación de eventos desde JavaScript
btnPrepend.addEventListener("click", probarPrepend);
btnAppend.addEventListener("click", probarAppend);
btnReplace.addEventListener("click", probarReplace);
btnVaciar.addEventListener("click", vaciarLista);
btnXss.addEventListener("click", probarSeguridadXSS);
