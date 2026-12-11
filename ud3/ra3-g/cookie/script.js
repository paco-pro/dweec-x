// Escritura de una cookie básica de sesión
document.cookie = "usuario=AlbertoRoman";

// Escritura con directivas de persistencia y seguridad
const dentroDe7Dias = Temporal.Now.zonedDateTimeISO("UTC").add({ days: 7 });

document.cookie = "preferenciaTema=claro; max-age="+dentroDe7Dias.epochMilliseconds+"; path=/; SameSite=Lax; Secure";
console.log(document.cookie);

document.cookie = "preferencia=oscuro; max-age=86400; path=/; SameSite=Lax; Secure";



