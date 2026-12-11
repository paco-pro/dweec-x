    const salidaUrl = document.getElementById("salidaUrl");
    const btnRecargar = document.getElementById("btnRecargar");

    // Descomposición anatómica utilizando las propiedades nativas de location
    salidaUrl.innerHTML = `
      <p><strong>href:</strong> ${location.href}</p>
      <p><strong>protocol:</strong> ${location.protocol}</p>
      <p><strong>hostname:</strong> ${location.hostname}</p>
      <p><strong>port:</strong> ${location.port || "(predeterminado)"}</p>
      <p><strong>pathname:</strong> ${location.pathname}</p>
      <p><strong>search:</strong> ${location.search || "(sin parámetros)"}</p>
      <p><strong>hash:</strong> ${location.hash || "(sin ancla)"}</p>
      <p><strong>origin:</strong> ${location.origin}</p>
    `;

    // Invocación del método nativo de recarga
    btnRecargar.addEventListener("click", () => {
      location.reload();
    });
