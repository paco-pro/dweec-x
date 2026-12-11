// 1. Clasificación por niveles de severidad (filtrables en DevTools):
console.log("Mensaje informativo estándar.");
console.warn("Advertencia: Parámetro obsoleto en la llamada.");
console.error("Fallo crítico: No se obtuvo respuesta de la API.");

// 2. Agrupación jerárquica de trazas complejas:
console.group("Proceso de Autenticación");
console.log("Validando formato de usuario...");
console.log("Calculando hash de credenciales...");
console.groupEnd();

// 3. Inspección del árbol de propiedades de un objeto/nodo DOM:
const boton = document.querySelector("#btnEnviar");
console.log(boton); // Imprime el elemento en formato etiqueta HTML <button>
console.dir(boton); // Imprime el elemento como objeto JavaScript nativo con todas sus propiedades y prototipos

// 4. Rastreo de la pila de llamadas (Call Stack):
function pasoC() {
  console.trace("Ruta de llamadas recorrida hasta pasoC"); // Muestra qué funciones llamaron a esta
}
function pasoB() { pasoC(); }
function pasoA() { pasoB(); }
pasoA();

