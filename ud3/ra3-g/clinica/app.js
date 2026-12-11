'use strict';

const btnAbrirModal = document.getElementById('btn-abrir-modal');
const btnCancelar = document.getElementById('btn-cancelar');
const modalPaciente = document.getElementById('modal-paciente');
const formPaciente = document.getElementById('form-paciente');
const cuerpoPacientes = document.getElementById('cuerpo-pacientes');

let siguienteId = 1;

// Pedimos permiso de notificaciones al abrir el modal o al guardar si aún es 'default'
function solicitarPermisoNotificacionesSiProcede() {
  if (!('Notification' in window)) return;
  if (Notification.permission === 'default') {
    Notification.requestPermission();
  }
}

function emitirNotificacionCita(cita) {
  if (!('Notification' in window)) return;

  const cuerpoMensaje = `${cita.nombre} · ${cita.especialidad} · ${cita.fecha}`;

  if (Notification.permission === 'granted') {
    new Notification('Cita clínica guardada', {
      body: cuerpoMensaje
    });
  } else if (Notification.permission === 'default') {
    Notification.requestPermission(function (permiso) {
      if (permiso === 'granted') {
        new Notification('Cita clínica guardada', {
          body: cuerpoMensaje
        });
      }
    });
  }
}

function agregarFilaPaciente(cita) {
  const fila = document.createElement('tr');
  fila.dataset.idCita = String(cita.id);

  const tdId = document.createElement('td');
  tdId.textContent = String(cita.id);

  const tdNombre = document.createElement('td');
  const strong = document.createElement('strong');
  strong.textContent = cita.nombre;
  tdNombre.append(strong);

  const tdEspecialidad = document.createElement('td');
  tdEspecialidad.textContent = cita.especialidad;

  const tdFecha = document.createElement('td');
  tdFecha.textContent = cita.fecha;

  fila.append(tdId, tdNombre, tdEspecialidad, tdFecha);
  cuerpoPacientes.append(fila);
}

// 1. Apertura del modal con .showModal() (bloquea interacción con el fondo)
btnAbrirModal.addEventListener('click', () => {
  solicitarPermisoNotificacionesSiProcede();
  formPaciente.reset();
  modalPaciente.showModal();
});

// Cierre desde el botón Cancelar sin guardar
btnCancelar.addEventListener('click', () => {
  formPaciente.reset();
  modalPaciente.close();
});

// 2. Extracción de valores, inserción en la tabla, limpieza y Notification API
formPaciente.addEventListener('submit', (e) => {
  e.preventDefault();

  const datos = new FormData(formPaciente);
  const nombre = String(datos.get('nombre') || '').trim();
  const especialidad = String(datos.get('especialidad') || '').trim();
  const fecha = String(datos.get('fecha') || '').trim();

  if (!nombre || !especialidad || !fecha) return;

  const nuevaCita = {
    id: siguienteId++,
    nombre,
    especialidad,
    fecha
  };

  agregarFilaPaciente(nuevaCita);
  emitirNotificacionCita(nuevaCita);

  formPaciente.reset();
  modalPaciente.close();
});
