const marco = document.getElementById("marcoExterno");
    const consolaError = document.getElementById("consola-error");

    function mostrarError(error) {
      // También lo lanzamos a la consola real de DevTools (F12)
      console.error("Bloqueo de seguridad capturado:", error);

      // Lo pintamos en pantalla de forma segura con textContent
      consolaError.textContent = "";
      const titulo = document.createElement("strong");
      titulo.append(`❌ ${error.name}: `);
      consolaError.append(titulo, error.message);
    }

    // INTENTO 1: Acceder al árbol DOM de un origen distinto
    document.getElementById("btn-acceder-dom").addEventListener("click", () => {
      try {
        // Esta línea lanza inmediatamente una excepción DOMException (SecurityError)
        const tituloExterno = marco.contentDocument.title;
        console.log(tituloExterno);
      } catch (error) {
        mostrarError(error);
      }
    });

    // INTENTO 2: Leer propiedades o invocar funciones del window externo
    document.getElementById("btn-acceder-window").addEventListener("click", () => {
      try {
        // marco.contentWindow sí devuelve una referencia opaca, pero leer cualquier propiedad falla:
        const urlInterna = marco.contentWindow.location.href;
        console.log(urlInterna);
      } catch (error) {
        mostrarError(error);
      }
    });
