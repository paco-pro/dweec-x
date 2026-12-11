    const modal = document.getElementById("modal-libro");
    const form = document.getElementById("form-libro");
    const btnNuevo = document.getElementById("btn-nuevo-libro");
    const btnCancelar = document.getElementById("btn-cancelar");
    const btnCerrarX = document.getElementById("btn-cerrar-x");
    const cuerpoTabla = document.getElementById("cuerpo-tabla");

    let contadorISBN = 1001;

    // 1. Abrir modal limpiando datos previos
    btnNuevo.addEventListener("click", () => {
      form.reset();
      modal.showModal();
    });

    // 2. Cerrar modal desde la X, el botón Cancelar o haciendo clic fuera (<article>)
    btnCancelar.addEventListener("click", () => modal.close());
    btnCerrarX.addEventListener("click", () => modal.close());

    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.close();
      }
    });

    // 3. Capturar el envío del formulario con submit y FormData
    form.addEventListener("submit", (e) => {
      e.preventDefault(); // Evita recargar la página

      const datos = new FormData(form);
      const titulo = datos.get("titulo");
      const genero = datos.get("genero");
      const anio = datos.get("anio");

      // Crear fila dinámicamente
      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td>ISBN-${contadorISBN++}</td>
        <td><strong>${titulo}</strong></td>
        <td>${genero}</td>
        <td>${anio}</td>
        <td><button type="button" class="btn-eliminar">Eliminar</button></td>
      `;

      cuerpoTabla.appendChild(fila);

      // Limpiar y cerrar
      form.reset();
      modal.close();
    });

    // 4. Delegación de eventos para eliminar filas
    cuerpoTabla.addEventListener("click", (e) => {
      if (e.target.classList.contains("btn-eliminar")) {
        console.log(e.target);
        //console.log(e.target.classList);
        console.log(e.target.closest("tr"));

        e.target.closest("tr").remove();
      }
    });