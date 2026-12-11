/**
 * Genera un número aleatorio decimal en el rango [0, 1) utilizando la API Web Crypto.
 * Es criptográficamente más seguro que Math.random().
 * 
 * @returns {number} Número decimal aleatorio entre 0 (incluido) y 1 (excluido).
 */
function cryptoRandomFloat() {
  const buffer = new Uint32Array(1);
  // Compatible con navegadores (window.crypto) y Node.js moderno (globalThis.crypto)
  globalThis.crypto.getRandomValues(buffer);
  
  // Accedemos a la posición [0] del array y dividimos entre 2^32 (4294967296)
  return buffer[0] / 4294967296;
}

/**
 * Genera un número aleatorio dentro de un rango específico [min, max] con una cantidad
 * determinada de decimales y opción de generación criptográficamente segura.
 *
 * @param {number} [min=0] - Límite inferior del rango (incluido).
 * @param {number} [max=1] - Límite superior del rango (incluido).
 * @param {number} [decimales=0] - Cantidad de cifras decimales del resultado.
 * @param {string} [seguro=""] - Si se pasa "segura", utiliza cryptoRandomFloat().
 * @returns {number} Número aleatorio generado de tipo Number.
 * @throws {Error} Si el valor mínimo (min) es mayor que el valor máximo (max).
 */
function generarAleatorio(min = 0, max = 1, decimales = 0, seguro = "") {
  // 1. Control de errores
  if (min > max) {
    throw new Error(`El valor mínimo (${min}) no puede ser mayor que el valor máximo (${max}).`);
  }

  // 2. Selección del generador base (estándar o seguro)
  const esSeguro = typeof seguro === "string" && seguro.trim().toLowerCase() === "segura";
  const aleatorioBase = esSeguro ? cryptoRandomFloat() : Math.random();

  // 3. Escalado a enteros para mantener distribución uniforme en ambos límites
  const factor = 10 ** decimales;
  const minEscalado = Math.ceil(min * factor);
  const maxEscalado = Math.floor(max * factor);

  // 4. Cálculo del entero aleatorio y restauración de decimales
  const enteroGenerado = Math.floor(aleatorioBase * (maxEscalado - minEscalado + 1)) + minEscalado;
  
  return Number((enteroGenerado / factor).toFixed(decimales));
}

// ==========================================
// Demostración de casos de uso
// ==========================================
console.log("Entero [0, 100]:", generarAleatorio(0, 100));
console.log("Coordenada GPS [0.125, 0.875] de 3 cifras:", generarAleatorio(0.125, 0.875, 3));
console.log("Coordenada GPS [0.125, 0.875] de 3 cifras (Segura):", generarAleatorio(0.125, 0.875, 3, "segura"));
