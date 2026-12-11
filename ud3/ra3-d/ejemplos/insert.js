const diana = document.getElementById("elementoDiana");
let contador = 1;

function insertar(posicion) {
  let etiqueta = "";

  // Usamos un if / else normal, mucho más fácil de leer
  if (posicion === "afterbegin" || posicion === "beforeend") {
    etiqueta = `<p><mark>#${contador} - ${posicion}</mark> (Hijo interior)</p>`;
  } else {
    etiqueta = `<blockquote><strong>#${contador} - ${posicion}</strong> (Hermano exterior)</blockquote>`;
  }

  diana.insertAdjacentHTML(posicion, etiqueta);
  contador++;
}

// Conectamos cada botón directamente por su ID
document.getElementById("btn-beforebegin").addEventListener("click", () => insertar("beforebegin"));
document.getElementById("btn-afterbegin").addEventListener("click", () => insertar("afterbegin"));
document.getElementById("btn-beforeend").addEventListener("click", () => insertar("beforeend"));
document.getElementById("btn-afterend").addEventListener("click", () => insertar("afterend"));

// Botón de reinicio
document.getElementById("btn-reiniciar").addEventListener("click", () => location.reload());

