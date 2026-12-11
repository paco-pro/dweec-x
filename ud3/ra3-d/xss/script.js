    // Simulamos una cookie activa en el navegador
    // usando https://github.com/webhooksite/webhook.site

    document.cookie = "session_id=USUARIO_ADMIN_12345; path=/";
    
    function publicarVulnerable() {
      const texto = document.getElementById("entradaUsuario").value;
      document.getElementById("muroComentarios").innerHTML = texto;
    }

    function publicarSeguro() {
      const texto = document.getElementById("entradaUsuario").value;
      document.getElementById("muroComentarios").textContent = texto;
    }
