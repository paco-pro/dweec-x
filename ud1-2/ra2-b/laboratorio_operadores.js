function procesarEvaluacion() {
  const txtA = document.getElementById("campoValor1").value.trim();
  const txtB = document.getElementById("campoValor2").value.trim();
  const visor = document.getElementById("pantallaSalida");

  // Conversión segura de cadenas literales a primitivos reales usando JSON.parse
  let valA, valB;
  try {
    valA = JSON.parse(txtA);
  } catch (e) {
    valA = txtA; // Si no es JSON válido, lo trata como string puro
  }

  try {
    valB = JSON.parse(txtB);
  } catch (e) {
    valB = txtB;
  }
  /*
  // Función auxiliar para convertir texto a un valor primitivo real de JS
  function parsearValor(txt) {
      if (txt === "undefined") return undefined;
      if (txt === "null") return null;
      if (txt === "NaN") return NaN; // Convierte la cadena "NaN" al valor numérico real
      try { 
          return JSON.parse(txt); 
      } catch (e) { 
          return txt; // Si no es JSON válido ni palabra clave, lo deja como string
      }
  }
  */
  // Evaluaciones de tipos y operaciones
  const tipoA = typeof valA;
  const tipoB = typeof valB;
  const igualdadAbstracta = (valA == valB);
  const igualdadEstricta = (valA === valB);
  const operacionOr = valA || valB;
  const operacionNullish = valA ?? valB;

  // Modificación 1: AND y Doble Negación
  const operacionAnd = valA && valB;
  const booleanoCanonico = !!valA;

  // Modificación 2: Control de precisión de enteros seguros
  let advertenciaSeguridad = "";
  //&& !isNaN(valA) 
  if (typeof valA === "number" && Math.abs(valA) > Number.MAX_SAFE_INTEGER) {
    advertenciaSeguridad = `<br><span >⚠ Aviso: Precisión comprometida. Utiliza BigInt (sufijo n) para operar en este rango.</span>`;
  }


  visor.innerHTML = `
    <strong>Operando A:</strong> <span class="resaltado">${String(valA)}</span> (typeof: ${tipoA})<br>
    <strong>Operando B:</strong> <span class="resaltado">${String(valB)}</span> (typeof: ${tipoB})<br>
    --------------------------------------------------<br>
    <strong>Igualdad abstracta (A == B):</strong> ${igualdadAbstracta}<br>
    <strong>Igualdad estricta   (A === B):</strong> ${igualdadEstricta}<br>
    <strong>Cortocircuito OR    (A || B):</strong> ${String(operacionOr)}<br>
    <strong>Coalescencia nula   (A ?? B):</strong> ${String(operacionNullish)}<br>
    
    <strong>Coalescencia nula   (A ?? B):</strong> ${String(operacionNullish)}<br>
    <strong>Booleano Puro     (!!A):</strong> ${booleanoCanonico}<br>
    ${advertenciaSeguridad}
  `;
}

document.getElementById("btnEvaluar").addEventListener("click", procesarEvaluacion);
