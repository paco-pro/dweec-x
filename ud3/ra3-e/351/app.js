const modal = document.getElementById('modal-paciente');
const btnAbrir = document.getElementById('btn-abrir-modal');
const btnCancelar = document.getElementById('btn-cancelar');
const formPaciente = document.getElementById('form-paciente');
const cuerpoTabla = document.getElementById('cuerpo-tabla');

let contadorId = 1;

// 1. Abrir el modal en modo bloqueante
btnAbrir.addEventListener('click', () => {
  modal.showModal();
});

// 2. Cerrar mediante botón cancelar
btnCancelar.addEventListener('click', () => {
  formPaciente.reset();
  modal.close('cancelado');
});

// 3. Cerrar al hacer clic fuera del cuadro (en el backdrop)
modal.addEventListener('click', (evento) => {
  if (evento.target === modal) {
    formPaciente.reset();
    modal.close('backdrop');
  }
});

// 4. Procesar envío del formulario
formPaciente.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const datos = new FormData(formPaciente);
  const nombre = datos.get('nombre').trim();
  const especialidad = datos.get('especialidad');
  const fecha = datos.get('fecha');

  agregarFilaTabla({
    id: contadorId++,
    nombre,
    especialidad,
    fecha
  });

  formPaciente.reset();
  modal.close('guardado');
});

// 5. Renderizar fila en el DOM
function agregarFilaTabla(cita) {
  const fila = document.createElement('tr');

  fila.innerHTML = `
    <td>${cita.id}</td>
    <td>${cita.nombre}</td>
    <td>${cita.especialidad}</td>
    <td>${cita.fecha}</td>
    <td><button type="button" class="btn-eliminar">Eliminar</button></td>
  `;

  fila.querySelector('.btn-eliminar').addEventListener('click', () => {
    fila.remove();
  });

  cuerpoTabla.appendChild(fila);
}
