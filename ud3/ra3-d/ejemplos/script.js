const ejemplo = document.getElementById("ejemplo");
console.log("innerHTML:",ejemplo.innerHTML); //Hola <span style="display: none;">secreto</span> mundo
console.log("outerHTML:", ejemplo.outerHTML); //<div id="ejemplo"> Hola <span style="display: none;">secreto</span> mundo </div>
console.log("textContent:",ejemplo.textContent); //Hola secreto mundo
console.log("innerText:",ejemplo.innerText); //Hola mundo










const fragmento = document.createDocumentFragment();

const estudiantes = ["Alberto Román", "Oleksandr Riabyi", "Hugo Valero", "Elisa Illescas"];

estudiantes.forEach(nombre => {
  const item = document.createElement("li");
  item.textContent = nombre; // Asignación directa de texto
  console.log(item);
  fragmento.appendChild(item); // Operación en memoria, coste cero de renderizado
});

// Un solo reflow para toda la colección:
const contenedor = document.getElementById("listaAlumnos");

contenedor.appendChild(fragmento);
// Tras appendChild, el fragmento se vacía automáticamente en memoria








// 1. Instanciamos el contenedor y sus atributos
const nuevoArticulo = document.createElement("article");
nuevoArticulo.className = "tarjeta-producto";
nuevoArticulo.id = "prod-101";

// 2. Instanciamos un encabezado h4
const titulo = document.createElement("h4");
const textoTitulo = document.createTextNode("Monitor IPS 27\"");
titulo.appendChild(textoTitulo);

// 3. Ensamblamos la jerarquía en memoria
nuevoArticulo.appendChild(titulo);

// 4. Inyectamos en el DOM real en un único punto
document.getElementById("ejemplo").appendChild(nuevoArticulo);
//document.getElementById("ejemplo").insertBefore(nuevoArticulo1,nuevoArticulo);
