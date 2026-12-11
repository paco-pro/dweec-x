const btnGenerar = document.getElementById("btnGenerar");
const contenedor = document.getElementById("contenedorLista");

btnGenerar.addEventListener("click", () => {

  const modulos = ["DWEC", "DWES", "DIW"];

  // 1. Creamos el nodo contenedor <ul>
  const listaUl = document.createElement("ul");

  // 2. Recorremos los módulos creando cada <li> y su nodo de texto
  modulos.forEach((modulo) => {
    const itemLi = document.createElement("li");
    const nodoTexto = document.createTextNode(modulo);

    itemLi.appendChild(nodoTexto); // Insertamos el texto dentro del <li>
    listaUl.appendChild(itemLi);   // Insertamos el <li> dentro del <ul>
  });

  // 3. Insertamos la lista completa dentro del <div id="contenedorLista">
  contenedor.appendChild(listaUl);
});
