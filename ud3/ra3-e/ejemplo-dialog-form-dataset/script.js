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
      modal.show();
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
      const titulo = datos.get("titulo").trim();
      const genero = datos.get("genero");
      const anio = datos.get("anio");
      const isbnActual = contadorISBN++;
    
      // 1. Asignamos el data-isbn tanto al <tr> como al <button>
      const fila = document.createElement("tr");
      fila.dataset.isbn = isbnActual; // Genera <tr data-isbn="1001">
    
      fila.innerHTML = `
        <td data-campo="isbn"></td>
        <td><strong data-campo="titulo"></strong></td>
        <td data-campo="genero"></td>
        <td data-campo="anio"></td>
        <td><button type="button" class="outline contrast" data-accion="eliminar" data-isbn="${isbnActual}">Eliminar</button></td>
      `;
    
      // 2. Rellenamos de forma segura con .append()
      fila.querySelector('[data-campo="isbn"]').append(`ISBN-${isbnActual}`);
      fila.querySelector('[data-campo="titulo"]').append(titulo);
      fila.querySelector('[data-campo="genero"]').append(genero);
      fila.querySelector('[data-campo="anio"]').append(anio);
    
      cuerpoTabla.append(fila);
    
      form.reset();
      modal.close();
    });

    // 4. Delegación de eventos usando exclusivamente data-* (sin closest)
    cuerpoTabla.addEventListener("click", (e) => {
      if (e.target.dataset.accion === "eliminar") {
        const isbn = e.target.dataset.isbn;
        console.log(e.target);
        console.log("ISBN a borrar:" , isbn);
        // Buscamos la fila que coincida con ese data-isbn y la eliminamos
        const fila_isbn = cuerpoTabla.querySelector(`tr[data-isbn="${isbn}"]`);
        console.log("Fila a borrar: ", fila_isbn);
        fila_isbn.remove();
      }
    });

