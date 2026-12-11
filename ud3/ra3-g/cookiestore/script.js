// Sumamos 7 días usando ZonedDateTime en UTC
const en7Dias = Temporal.Now.zonedDateTimeISO("UTC").add({ days: 7 });

cookieStore.set({
  name: "preferencia_tema",
  value: "dark",
  expires: en7Dias.epochMilliseconds, // Acepta directamente los milisegundos de Temporal
  sameSite: "lax"
});

async function obtenerPreferenciaTema() {
  const cookie = await cookieStore.get("preferencia_tema");
  console.log(cookie); // Muestra el objeto { name: "...", value: "..." } o null
  
  if (cookie) {
    console.log("Valor:", cookie.value);
  }
}

obtenerPreferenciaTema();













async function gestionarCookiesAsincronas() {
  if ("cookieStore" in window) {
    try {
      // Sumamos 7 días usando ZonedDateTime en UTC
      const en7Dias = Temporal.Now.zonedDateTimeISO("UTC").add({ days: 7 });

      // 1. Escritura estructurada y asíncrona
      await cookieStore.set({
        name: "consentimientoRGPD",
        value: "aceptado",
        expires: en7Dias.epochMilliseconds, // Acepta directamente los milisegundos de Temporal
        sameSite: "lax"
      });

      // 2. Lectura directa sin algoritmos de split
      const cookie = await cookieStore.get("consentimientoRGPD");
      if (cookie) {
        console.log(`Cookie ${cookie.name} encontrada: ${cookie.value}`);
      }

      // 3. Eliminación limpia
      await cookieStore.delete("consentimientoRGPD");
      const cookie_borrada = await cookieStore.get("consentimientoRGPD");
      console.log(`Cookie ${cookie_borrada}`);
      if (cookie_borrada === null) {
        console.log("Cookie borrada.");
      }
    } catch (err) {
      console.error("Error al operar con CookieStore:", err);
    }
  }
}
