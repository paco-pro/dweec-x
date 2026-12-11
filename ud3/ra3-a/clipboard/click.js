// Copia un texto al portapapeles con autorización del usuario
async function copiarTexto(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    console.log("Texto copiado al portapapeles.");
  } catch (err) {
    console.error("Fallo al acceder al portapapeles:", err);
  }
}

const boton = document.getElementById("miBoton");


boton.addEventListener("click", () => {
  copiarTexto("El texto que quieres copiar");
});
