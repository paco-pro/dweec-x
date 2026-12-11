/**
 * Genera un número aleatorio decimal en el rango [0, 1) utilizando la API Web Crypto.
 * @returns {number} Número decimal aleatorio entre 0 (incluido) y 1 (excluido).
 */
function cryptoRandomFloat() {
  const buffer = new Uint32Array(1);
  globalThis.crypto.getRandomValues(buffer);
  return buffer[0] / 4294967296;
}

/**
 * Genera un número aleatorio dentro de un rango [min, max] con los decimales indicados.
 *
 * @param {number} [min=0] - Límite inferior del rango.
 * @param {number} [max=1] - Límite superior del rango.
 * @param {number} [decimales=0] - Cantidad de decimales del número devuelto.
 * @param {string} [seguro=""] - Si recibe "segura", utiliza cryptoRandomFloat().
 * @returns {number} Número aleatorio de tipo Number.
 * @throws {Error} Si min es mayor que max.
 */
function generarAleatorio(min = 0, max = 1, decimales = 0, seguro = "") {
  if (min > max) {
    throw new Error(`El valor mínimo (${min}) no puede ser mayor que el valor máximo (${max}).`);
  }

  const esSeguro = typeof seguro === "string" && seguro.trim().toLowerCase() === "segura";
  const aleatorioBase = esSeguro ? cryptoRandomFloat() : Math.random();

  // Cálculo directo sin escalar ni redondear previamente
  const numero = aleatorioBase * (max - min) + min;

  // Se recortan los decimales al final y se convierte de String a Number
  return Number(numero.toFixed(decimales));
}

// Demostración de casos de uso
console.log("Entero [0, 100]:", generarAleatorio(0, 100));
console.log("Coordenada GPS [0.125, 0.875] de 3 cifras:", generarAleatorio(0.125, 0.875, 3));
console.log("Coordenada GPS [0.125, 0.875] de 3 cifras (Segura):", generarAleatorio(0.125, 0.875, 3, "segura"));
