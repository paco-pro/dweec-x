const btnTop = document.getElementById("btnTop");

btnTop.addEventListener("click", () => {
  // Desplazamiento suave al origen mediante scrollTo con opciones modernas
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth"
  });
});
