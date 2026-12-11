    const indicador = document.getElementById("indicadorEstado");
    const cuerpoHistorial = document.getElementById("cuerpoHistorial");
    const btnRedireccion = document.getElementById("btnRedireccion");

    // Función encargada de actualizar la interfaz gráfica según el estado del BOM
    function actualizarEstadoRed() {
      const estaConectado = navigator.onLine;
      const ahora = Temporal.Now.plainTimeISO();
      const horaFormateada = ahora.toString({ smallestUnit: 'seconds' });

      if (!estaConectado) {
        indicador.textContent = "Conexión Estable (O)nline)";
        indicador.style.color = "green";
      } else {
        indicador.textContent = "Sin Conexión (Offline)";
        indicador.style.color = "red";
      }

      // Añadimos al historial
      cuerpoHistorial.innerHTML = `
        <td>${estaConectado ? 'ONLINE' : 'OFFLINE'}</td>
        <td>${horaFormateada}</td>
      `; 
    }

    // Escucha activa de eventos de red del objeto window
    window.addEventListener("online", actualizarEstadoRed);
    window.addEventListener("offline", actualizarEstadoRed);

    // Redirección profesional segura: elimina la entrada actual del historial del cliente
    btnRedireccion.addEventListener("click", () => {
      // Usamos location.replace para impedir que el usuario retroceda con el botón Atrás
      location.replace("https://ieskursaal.es");
    });

    // Ejecución inicial al cargar el documento
    actualizarEstadoRed();