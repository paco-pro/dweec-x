    const btnCalcular = document.getElementById("btnCalcular");
    const txtPrecio = document.getElementById("precio");
    const txtIva = document.getElementById("iva");
    const divResultado = document.getElementById("resultado");

    btnCalcular.addEventListener("click", () => {
      // 1. Limpieza de cadena: eliminamos espacios en blanco y convertimos comas a puntos decimales
      const precioLimpio = txtPrecio.value.trim().replace(",", ".");
      const ivaLimpio = txtIva.value.trim().replace(",", ".");

      // 2. Extracción numérica con Number.parseFloat (extrae números al inicio e ignora sufijos como '€')
      const base = Number.parseFloat(precioLimpio);
      const porcentajeIva = Number.parseFloat(ivaLimpio);

      // 3. Validación técnica estricta con Number.isNaN y Number.isFinite
      if (Number.isNaN(base) || !Number.isFinite(base) || base <= 0) {
        divResultado.innerHTML = "<p style='color:red;'>Error: Introduzca una base imponible numérica válida mayor a 0.</p>";
        return;
      }

      if (Number.isNaN(porcentajeIva) || !Number.isFinite(porcentajeIva) || porcentajeIva < 0) {
        divResultado.innerHTML = "<p style='color:red;'>Error: El IVA debe ser un valor porcentual positivo o cero.</p>";
        return;
      }

      // 4. Operación matemática y formateo a 2 decimales con toFixed()
      const cuota = base * (porcentajeIva / 100);
      const total = base + cuota;

      divResultado.innerHTML = `
        <p><strong>Base Imponible:</strong> ${base.toFixed(2)} €</p>
        <p><strong>Cuota IVA (${porcentajeIva}%):</strong> ${cuota.toFixed(2)} €</p>
        <p><strong>Total Factura:</strong> ${total.toFixed(2)} €</p>
      `;
    });
