const expediente = {
  nombre: "Alberto Román Segura",
  matricula: "DAW-2026",
  calificaciones: [8.5, 9.25, 7.8],
  becaConcedida: true
};

// 1. Serialización y almacenamiento seguro:
const jsonSerializado = JSON.stringify(expediente);
localStorage.setItem("expediente_101", jsonSerializado);
localStorage.setItem("expediente",expediente);
console.log(localStorage.getItem("expediente"));

// 2. Recuperación y deserialización con control de excepciones:
const datosCadena = localStorage.getItem("expediente_101");

if (datosCadena !== null) {
  try {
    const objetoRecuperado = JSON.parse(datosCadena);
    console.log(`Estudiante: ${objetoRecuperado.nombre}`);
    console.log(`Primera nota: ${objetoRecuperado.calificaciones[0]} (tipo: ${typeof(objetoRecuperado.calificaciones[0])})`); // 8.5 (tipo Number real)

  } catch (error) {
    console.error("Fallo crítico de deserialización: El JSON almacenado está corrupto.", error);
  }
}
