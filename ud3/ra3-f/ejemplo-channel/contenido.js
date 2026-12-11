let puertoPrivado = null; // Aquí guardaremos el port2 recibido del padre
const mensajeRecibido = document.getElementById("mensaje-recibido");

// 1. Escuchamos el único mensaje inicial en window para capturar el puerto transferido
window.addEventListener("message", (evento) => {
  if (evento.data?.tipo === "INICIAR_CANAL" && evento.ports.length > 0) {
    // Guardamos la referencia de port2
    puertoPrivado = evento.ports[0];

    // 2. Escuchamos todos los futuros mensajes privados directamente en port2
    puertoPrivado.onmessage = (e) => {
      mensajeRecibido.textContent = e.data;
    };
  }
});

// 3. Respondemos al documento padre usando exclusivamente port2
document.getElementById("btn-responder").addEventListener("click", () => {
  if (puertoPrivado) {
    puertoPrivado.postMessage(`Confirmado desde el iframe a las ${Temporal.Now.plainTimeISO().toString({ smallestUnit: "second" })}`);
  }
});
