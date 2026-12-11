const dialogoForm = document.getElementById("dialogo-form");
const formulario = document.getElementById("formulario");
const btnNuevo = document.getElementById("btn-nuevo");

btnNuevo.addEventListener("click", () => {
  formulario.reset();
  dialogoForm.showModal();
});

dialogoForm.addEventListener("close", () => {
  // Verificamos si pulsó "Guardar" y no "Cancelar" o Esc
  if (dialogoForm.returnValue === "guardar") {
	const nombre = document.getElementById("nombre").value;
	const correo = document.getElementById("correo").value;
    
    console.log(`Datos recibidos:
	 nombre: ${nombre}
	 correo: ${correo}`); 

	// Acceso directo mediante el atributo name="" del input
	const nombre_name = formulario.elements.nombre.value;
	const correo_name = formulario.elements["correo"].value;

	console.log(`Datos recibidos:
	nombre: ${nombre_name}
	correo: ${correo_name}`); 

	// Acceso mediante FormData
	const datos = new FormData(formulario);
	// Accedes directamente usando el atributo name="" de cada input
	const nombre_formdata = datos.get("nombre");
	const correo_formdata = datos.get("correo");
	
	console.log(`Datos recibidos:
	nombre: ${nombre_formdata}
	correo: ${correo_formdata}`); 
  }
});

