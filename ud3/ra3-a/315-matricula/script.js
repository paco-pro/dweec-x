    // Generar Matrícula DGT (4 números + 3 consonantes válidas)
    function generarMatriculaDGT() {
      // 1. Generar número aleatorio de 0 a 9999 y formatear con padStart
      const numero = Math.floor(Math.random() * 10000).toString().padStart(4, "0");

      // 2. Consonantes permitidas por la DGT (excluye A, E, I, O, U, Ñ, Q)
      const consonantesDGT = "BCDFGHJKLMNPRSTVWXYZ";
      let letras = "";

      for (let i = 0; i < 3; i++) {
        const indice = Math.floor(Math.random() * consonantesDGT.length);
        letras += consonantesDGT.charAt(indice);
      }

      const matricula = `${numero} ${letras}`;
      console.log(matricula);
      document.getElementById("pantalla").innerText = `Matrícula: ${matricula}`;
    }

btnEjecutar = document.getElementById("btn-dgt");

btnEjecutar.addEventListener("click", generarMatriculaDGT);

