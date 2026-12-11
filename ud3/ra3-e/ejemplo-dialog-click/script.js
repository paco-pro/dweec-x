

  // Cerrar al hacer clic en el backdrop (fuera del .contenido-modal)
    
    const dialogo = document.getElementById("dialogo");
    const btn_Abrir = document.getElementById("btn-abrir");
    const btnCerrar = document.getElementById("cerrar");

    // Abrir en modo modal
    btn_Abrir.addEventListener("click", () => {
      dialogo.showModal();
    });

    // Cerrar con el botón interior
    btnCerrar.addEventListener("click", () => {
      dialogo.close();
    });

    // Cerrar al hacer clic en el backdrop (fuera del .contenido-modal)
    dialogo.addEventListener("click", (e) => {
      if (e.target === dialogo) {
        dialogo.close();
      }
    });