
    let ventanaHija = null;

    const btnAbrir = document.getElementById("btnAbrir");
    const btnAgrandar = document.getElementById("btnAgrandar");
    const btnMover = document.getElementById("btnMover");
    const btnFoco = document.getElementById("btnFoco");
    const btnCerrar = document.getElementById("btnCerrar");

    // 1. Apertura parametrizada
    btnAbrir.addEventListener("click", () => {
      ventanaHija = window.open(
        'auxiliar.html',
        'VentanaControlada',
        'width=500,height=400,left=15,top=15,scrollbars=yes,resizable=yes,popup=yes'
      );

      // Verificación de bloqueo de pop-ups por el navegador
      if (!ventanaHija) {
        alert("Aviso: El navegador ha bloqueado la apertura de la ventana emergente.");
      }
    });

    // 2. Redimensionado y movimiento relativo sobre la referencia guardada
    btnAgrandar.addEventListener("click", () => {
      if (ventanaHija && !ventanaHija.closed) {
        ventanaHija.focus();
        ventanaHija.resizeBy(40, 40);
      }
    });

    btnMover.addEventListener("click", () => {
      if (ventanaHija && !ventanaHija.closed) {
        ventanaHija.focus();
        ventanaHija.moveBy(0, 50);
      }
    });

    btnFoco.addEventListener("click", () => {
      if (ventanaHija && !ventanaHija.closed) {
        ventanaHija.focus();
      }
    });

    btnCerrar.addEventListener("click", () => {
      if (ventanaHija && !ventanaHija.closed) {
        ventanaHija.close();
        ventanaHija = null;
      }
    });

