    const contenedor = document.getElementById("contenedor-vista");

    // 1. Diccionario de vistas base
    const vistas = {
      "inicio": `
        <h2>Bienvenido al Portal DAW</h2>
        <p>Página principal del ciclo formativo de Desarrollo de Aplicaciones Web.</p>
        <p>Usa los botones superiores y luego prueba los botones <strong>Atrás</strong> y <strong>Adelante</strong> de tu navegador.</p>
      `,
      "modulos": `
        <h2>Módulos del Ciclo DAW</h2>
        <ul>
          <li><strong>1º Curso:</strong> Programación, Bases de Datos, Lenguajes de Marcas, Sistemas Informáticos, Entornos de Desarrollo.</li>
          <li><strong>2º Curso:</strong> DWEC, DWES, DIW, Despliegue de Aplicaciones Web, Empresa e Iniciativa Emprendedora.</li>
        </ul>
      `,
      "modulosPrimero": `
        <div class="badge-filtro">Filtro aplicado: 1º Curso</div>
        <h2>Módulos de 1º DAW</h2>
        <ul>
          <li>Programación</li>
          <li>Bases de Datos</li>
          <li>Lenguajes de Marcas y Sistemas de Gestión de Información</li>
          <li>Sistemas Informáticos</li>
          <li>Entornos de Desarrollo</li>
        </ul>
      `,
      "modulosSsegundo": `
        <div class="badge-filtro">Filtro aplicado: 2º Curso</div>
        <h2>Módulos de 2º DAW</h2>
        <ul>
          <li>Desarrollo Web en Entorno Cliente (DWEC)</li>
          <li>Desarrollo Web en Entorno Servidor (DWES)</li>
          <li>Diseño de Interfaces Web (DIW)</li>
          <li>Despliegue de Aplicaciones Web (DAW)</li>
          <li>Empresa e Iniciativa Emprendedora (EIE)</li>
        </ul>
      `,
      "contacto": `
        <h2>Contacto</h2>
        <p>Departamento de Informática y Comunicaciones.</p>
        <p>Email: informatica@ieskursaal.es</p>
      `
    };

    // 2. Función centralizada de renderizado
    function actualizarVista(estado) {
      if (!estado || !estado.seccion || estado.seccion === "inicio") {
        contenedor.innerHTML = vistas.inicio;
        return;
      }

      if (estado.seccion === "modulos") {
        if (estado.filtro === "primero") {
          contenedor.innerHTML = vistas.modulosPrimero;
        } else if (estado.filtro === "segundo") {
          contenedor.innerHTML = vistas.modulosSegundo;
        } else {
          contenedor.innerHTML = vistas.modulos;
        }
        return;
      }

      if (estado.seccion === "contacto") {
        contenedor.innerHTML = vistas.contacto;
        return;
      }

      contenedor.innerHTML = "<h2>Error 404</h2><p>Sección no encontrada.</p>";
    }

    // 3. pushState: Añade una nueva entrada al historial
    document.getElementById("btn-inicio").addEventListener("click", () => {
      const estado = { seccion: "inicio" };
      history.pushState(estado, "", "/inicio");
      actualizarVista(estado);
    });

    document.getElementById("btn-modulos").addEventListener("click", () => {
      const estado = { seccion: "modulos" };
      history.pushState(estado, "", "/modulos");
      actualizarVista(estado);
    });

    document.getElementById("btn-contacto").addEventListener("click", () => {
      const estado = { seccion: "contacto" };
      history.pushState(estado, "", "/contacto");
      actualizarVista(estado);
    });

    // 4. replaceState: Modifica la entrada actual sin crear un nuevo salto
    document.getElementById("btn-filtro-1").addEventListener("click", () => {
      const estado = { seccion: "modulos", filtro: "primero" };
      history.replaceState(estado, "", "/modulos?curso=1");
      actualizarVista(estado);
    });

    document.getElementById("btn-filtro-2").addEventListener("click", () => {
      const estado = { seccion: "modulos", filtro: "segundo" };
      history.replaceState(estado, "", "/modulos?curso=2");
      actualizarVista(estado);
    });

    // 5. onpopstate: Detecta los botones Atrás / Adelante del navegador
    window.addEventListener("popstate", (event) => {
      // event.state contiene el objeto guardado en la posición a la que se regresa
      actualizarVista(event.state);
    });

    // 6. Carga inicial
    actualizarVista({ seccion: "inicio" });
