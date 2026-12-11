// 1. Suscripción al canal nombrado (todas las pestañas del mismo origen comparten este nombre)
const canalSesion = new BroadcastChannel("mi-canal");

const estadoUsuario = document.getElementById("estado-usuario");
const ultimoEvento = document.getElementById("ultimo-evento");
const btnLogout = document.getElementById("btn-logout");
const btnLogin = document.getElementById("btn-login");
const btnTema = document.getElementById("btn-cambiar-tema");

// Funciones auxiliares para actualizar la interfaz de la pestaña actual
function aplicarCierreSesion(origen) {
  estadoUsuario.textContent = "Desconectado (Sesión cerrada)";
  ultimoEvento.textContent = `LOGOUT_USUARIO (${origen})`;
  btnLogout.hidden = true;
  btnLogin.hidden = false;
}

function aplicarInicioSesion(origen) {
  estadoUsuario.textContent = "Conectado (Ana García)";
  ultimoEvento.textContent = `LOGIN_USUARIO (${origen})`;
  btnLogout.hidden = false;
  btnLogin.hidden = true;
}

function aplicarTema(nuevoTema, origen) {
  // Pico.css cambia automáticamente entre modo claro y oscuro con data-theme en <html>
  document.documentElement.setAttribute("data-theme", nuevoTema);
  ultimoEvento.textContent = `CAMBIO_TEMA a "${nuevoTema}" (${origen})`;
}

// 2. EMISIÓN DE MENSAJES (Desde la pestaña donde el usuario hace clic)
btnLogout.addEventListener("click", () => {
  // Actualizamos esta pestaña y avisamos al resto
  aplicarCierreSesion("en esta pestaña");
  canalSesion.postMessage({ accion: "LOGOUT_USUARIO" });
});

btnLogin.addEventListener("click", () => {
  aplicarInicioSesion("en esta pestaña");
  canalSesion.postMessage({ accion: "LOGIN_USUARIO" });
});

btnTema.addEventListener("click", () => {
  const temaActual = document.documentElement.getAttribute("data-theme");
  const nuevoTema = temaActual === "dark" ? "light" : "dark";

  aplicarTema(nuevoTema, "en esta pestaña");
  canalSesion.postMessage({ accion: "CAMBIO_TEMA", tema: nuevoTema });
});

// 3. RECEPCIÓN DE MENSAJES (Se ejecuta en todas las DEMÁS pestañas abiertas)
canalSesion.addEventListener("message", (evento) => {
  const datos = evento.data;

  if (datos.accion === "LOGOUT_USUARIO") {
    aplicarCierreSesion("recibido de otra pestaña");
  } else if (datos.accion === "LOGIN_USUARIO") {
    aplicarInicioSesion("recibido de otra pestaña");
  } else if (datos.accion === "CAMBIO_TEMA") {
    aplicarTema(datos.tema, "recibido de otra pestaña");
  }
});

// Buena práctica: cerrar el canal al abandonar la página para liberar memoria
window.addEventListener("beforeunload", () => {
  canalSesion.close();
});
