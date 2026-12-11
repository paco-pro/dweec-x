const btnEjecutar = document.getElementById("btn-ejecutar");
const contenedorResultados = document.getElementById("salida-resultados");

function ejecutarActividadTemporal() {
  // Comprobación de soporte de la API Temporal en el navegador


  // ============================================================================
  // 1. DEFINICIÓN DE FECHAS BASE MEDIANTE PlainDate
  // ============================================================================
  const fechaPublicacionNotas = Temporal.PlainDate.from({
    year: 2027,
    month: 6,
    day: 15
  });

  console.log("1. Fecha de publicación de notas provisionales:");
  console.log(fechaPublicacionNotas.toString());

  // ============================================================================
  // 2. ARITMÉTICA TEMPORAL INMUTABLE (.add)
  // ============================================================================
  const finAlegaciones = fechaPublicacionNotas.add({ days: 3 });
  const resolucionDefinitiva = finAlegaciones.add({ weeks: 2 });
  const esInmutable = fechaPublicacionNotas.toString() === "2027-06-15";

  console.log("\n2. Fechas de plazos calculadas:");
  console.log(`- Fin de alegaciones: ${finAlegaciones.toString()}`);
  console.log(`- Resolución definitiva: ${resolucionDefinitiva.toString()}`);
  console.log(`- ¿La fecha original sigue intacta?: ${esInmutable}`);

  // ============================================================================
  // 3. CÁLCULO DE DIFERENCIAS TEMPORALES MEDIANTE .until()
  // ============================================================================
  const fechaHoy = Temporal.Now.plainDateISO();
  const cuentaAtras = fechaHoy.until(fechaPublicacionNotas, { largestUnit: "month" });

  console.log("\n3. Cuenta atrás hasta el inicio del proceso:");
  console.log(`Faltan: ${cuentaAtras.months} meses y ${cuentaAtras.days} días.`);


  // ============================================================================
  // 4. PROYECCIÓN MULTIZONA HORARIA MEDIANTE ZonedDateTime
  // ============================================================================
  const aperturaMadrid = Temporal.ZonedDateTime.from(
    "2027-06-15T09:00:00+02:00[Europe/Madrid]"
  );
  const aperturaTokio = aperturaMadrid.withTimeZone("Asia/Tokyo");

  console.log("\n5. Apertura sincronizada del portal:");
  console.log(`Hora peninsular: ${aperturaMadrid.toString()}`);
  console.log(`Hora en Japón:    ${aperturaTokio.toString()}`);

  // ============================================================================
  // VOLCADO EN EL HTML
  // ============================================================================
  contenedorResultados.innerHTML = `
    <h3>1 y 2. Plazos Legales e Inmutabilidad</h3>
    <ul>
      <li><strong>Publicación provisional de notas:</strong> ${fechaPublicacionNotas.toString()}</li>
      <li><strong>Fin de alegaciones (+3 días):</strong> ${finAlegaciones.toString()}</li>
      <li><strong>Resolución definitiva (+2 semanas):</strong> ${resolucionDefinitiva.toString()}</li>
      <li><strong>¿Fecha original intacta?:</strong> ${esInmutable}</li>
    </ul>

    <h3>3. Auditoría de Cuenta Atrás</h3>
    <p>Desde hoy (${fechaHoy.toString()}) faltan <strong>${cuentaAtras.months} meses y ${cuentaAtras.days} días</strong>.</p>

  

    <h3>4. Sincronización de Sede Internacional</h3>
    <ul>
      <li><strong>Sede Madrid:</strong> ${aperturaMadrid.toString()}</li>
      <li><strong>Sede Tokio:</strong> ${aperturaTokio.toString()}</li>
    </ul>
  `;
}

btnEjecutar.addEventListener("click", ejecutarActividadTemporal);
