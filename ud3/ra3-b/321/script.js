 const btnAuditar = document.getElementById("btnAuditar");
    const listaDatos = document.getElementById("listaDatos");

    btnAuditar.addEventListener("click", () => {
      // 1. Extracción de propiedades desde navigator
      const idioma = navigator.language;
      const estadoRed = navigator.onLine ? "Online (Conectado)" : "Offline (Sin red)";

      // 2. Extracción de dimensiones desde window
      const anchoVentana = window.innerWidth;
      const altoVentana = window.innerHeight;

      // 3. Extracción de métricas desde screen
      const anchoMonitor = screen.width;
      const altoMonitor = screen.height;

      // 4. Inyección en el DOM
      listaDatos.innerHTML = `
        <li><strong>Idioma:</strong> ${idioma}</li>
        <li><strong>Estado de red:</strong> ${estadoRed}</li>
        <li><strong>Ventana útil:</strong> ${anchoVentana} x ${altoVentana} px</li>
        <li><strong>Resolución monitor:</strong> ${anchoMonitor} x ${altoMonitor} px</li>
      `;
    });
