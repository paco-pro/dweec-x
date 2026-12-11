const marco = document.getElementById("marcoPrivado");
const inputMensaje = document.getElementById("input-mensaje");
const respuestaIframe = document.getElementById("respuesta-iframe");

// 1. Creamos el canal de mensajes con sus dos puertos enlazados (port1 y port2)
const canal = new MessageChannel();

// 2. Escuchamos los mensajes que lleguen de vuelta a nuestro puerto (port1)
canal.port1.onmessage = (evento) => {
  respuestaIframe.textContent = evento.data;
};

// 3. Cuando el iframe termine de cargar, le transferimos la propiedad de port2
marco.addEventListener("load", () => {
  // El tercer argumento [canal.port2] transfiere el puerto de forma exclusiva al iframe
  marco.contentWindow.postMessage(
    { tipo: "INICIAR_CANAL" },
    "*",
    [canal.port2]
  );
  respuestaIframe.textContent = "Canal enlazado (port2 transferido al iframe).";
});

// 4. Enviamos mensajes privados usando port1 directamente (ya no usamos marco.contentWindow.postMessage)
document.getElementById("btn-enviar").addEventListener("click", () => {
  const texto = inputMensaje.value.trim() || "Hola desde port1";
  canal.port1.postMessage(texto);
  inputMensaje.value = "";
});
