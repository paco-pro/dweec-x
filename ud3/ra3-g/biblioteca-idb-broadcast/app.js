'use strict';

const modal = document.getElementById('modal-libro');
const form = document.getElementById('form-libro');
const inputIsbn = document.getElementById('isbn');
const cuerpoTabla = document.getElementById('cuerpo-tabla');
const selectorFiltro = document.getElementById('filtro-genero');

const canalSync = new BroadcastChannel('biblioteca_sync');

let db;
let urlsPortadasActivas = [];

function liberarUrlsPortadas() {
  while (urlsPortadasActivas.length > 0) {
    URL.revokeObjectURL(urlsPortadasActivas.pop());
  }
}

// ==========================================
// 1. ABRIR O CREAR LA BASE DE DATOS
// ==========================================
const peticionDB = indexedDB.open('BibliotecaDB', 1);

peticionDB.onupgradeneeded = function (evento) {
  const baseDatos = evento.target.result;
  const almacen = baseDatos.createObjectStore('libros', { keyPath: 'isbn' });
  almacen.createIndex('genero', 'genero', { unique: false });
};

peticionDB.onsuccess = function (evento) {
  db = evento.target.result;
  mostrarLibros();
};

peticionDB.onerror = function (evento) {
  console.error('Error al abrir IndexedDB:', evento.target.error);
};

// ==========================================
// 2. LEER Y PINTAR LAS 7 COLUMNAS DE LA TABLA
// ==========================================
function mostrarLibros() {
  const generoSeleccionado = selectorFiltro.value;
  const transaccion = db.transaction('libros', 'readonly');
  const almacen = transaccion.objectStore('libros');

  // Si value es "" (falsy), lee todo; si tiene valor, consulta el índice
  const peticionLeer = generoSeleccionado
    ? almacen.index('genero').getAll(generoSeleccionado)
    : almacen.getAll();

  peticionLeer.onsuccess = function () {
    const libros = peticionLeer.result;

    liberarUrlsPortadas();
    cuerpoTabla.textContent = '';

    if (libros.length === 0) {
      const filaVacia = document.createElement('tr');
      const celda = document.createElement('td');
      celda.colSpan = 7;
      celda.textContent = 'No hay libros registrados para este filtro.';
      filaVacia.append(celda);
      cuerpoTabla.append(filaVacia);
      return;
    }

    const fragmento = document.createDocumentFragment();

    for (const libro of libros) {
      const fila = document.createElement('tr');
      fila.dataset.isbn = libro.isbn;

      // Columna 1: Portada
      const tdPortada = document.createElement('td');
      if (libro.portada instanceof Blob) {
        const img = document.createElement('img');
        const url = URL.createObjectURL(libro.portada);
        urlsPortadasActivas.push(url);

        img.src = url;
        img.alt = `Portada de ${libro.titulo}`;
        img.className = 'portada-mini';
        tdPortada.append(img);
      } else {
        tdPortada.textContent = 'Sin img';
      }

      // Columna 2: ISBN-13
      const tdIsbn = document.createElement('td');
      tdIsbn.textContent = libro.isbn;

      // Columna 3: Título
      const tdTitulo = document.createElement('td');
      const strong = document.createElement('strong');
      strong.textContent = libro.titulo;
      tdTitulo.append(strong);

      // Columna 4: Género
      const tdGenero = document.createElement('td');
      tdGenero.textContent = libro.genero;

      // Columna 5: Año
      const tdAnio = document.createElement('td');
      tdAnio.textContent = libro.anio;

      // Columna 6: Estado
      const tdEstado = document.createElement('td');
      tdEstado.textContent = libro.disponible ? 'Disponible' : 'Prestado';

      // Columna 7: Acciones
      const tdAcciones = document.createElement('td');
      tdAcciones.className = 'acciones-celda';

      const btnEstado = document.createElement('button');
      btnEstado.type = 'button';
      btnEstado.className = 'outline';
      btnEstado.dataset.accion = 'alternar-estado';
      btnEstado.dataset.isbn = libro.isbn;
      btnEstado.textContent = libro.disponible ? 'Prestar' : 'Devolver';

      const btnEliminar = document.createElement('button');
      btnEliminar.type = 'button';
      btnEliminar.className = 'outline contrast';
      btnEliminar.dataset.accion = 'eliminar';
      btnEliminar.dataset.isbn = libro.isbn;
      btnEliminar.textContent = 'Eliminar';

      tdAcciones.append(btnEstado, btnEliminar);

      fila.append(tdPortada, tdIsbn, tdTitulo, tdGenero, tdAnio, tdEstado, tdAcciones);
      fragmento.append(fila);
    }

    cuerpoTabla.append(fragmento);
  };
}

selectorFiltro.addEventListener('change', mostrarLibros);

// ==========================================
// 3. GENERADOR DE ISBN-13 CONSULTANDO INDEXEDDB
// ==========================================
function generarISBN13() {
  const aleatorio = Math.floor(Math.random() * 10_000_000).toString().padStart(7, '0');
  const base12 = `97884${aleatorio}`;
  let suma = 0;
  for (let i = 0; i < 12; i++) {
    const digito = Number(base12[i]);
    suma += i % 2 === 0 ? digito : digito * 3;
  }
  const digitoControl = (10 - (suma % 10)) % 10;
  return `978-84-${aleatorio.slice(0, 6)}-${aleatorio.slice(6)}-${digitoControl}`;
}

// Comprueba directamente en la clave primaria de IndexedDB si el ISBN ya existe
function asignarISBNUnicoEnInput() {
  const candidato = generarISBN13();
  const transaccion = db.transaction('libros', 'readonly');
  const peticion = transaccion.objectStore('libros').get(candidato);

  peticion.onsuccess = function () {
    if (peticion.result !== undefined) {
      // Si ya existe en la BD, probamos con otro
      asignarISBNUnicoEnInput();
    } else {
      inputIsbn.value = candidato;
    }
  };
}

// ==========================================
// 4. CONTROL DEL DIALOG Y ALTA DE LIBRO (CREATE)
// ==========================================
document.getElementById('btn-nuevo-libro').addEventListener('click', () => {
  form.reset();
  asignarISBNUnicoEnInput();
  modal.showModal();
});

document.getElementById('btn-generar-isbn').addEventListener('click', () => {
  asignarISBNUnicoEnInput();
});

document.getElementById('btn-cancelar').addEventListener('click', () => modal.close());
document.getElementById('btn-cerrar-x').addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.close();
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const datos = new FormData(form);
  const archivoPortada = datos.get('portada');

  const nuevoLibro = {
    isbn: datos.get('isbn'),
    titulo: datos.get('titulo').trim(),
    genero: datos.get('genero'),
    anio: Number(datos.get('anio')),
    disponible: true,
    portada: archivoPortada && archivoPortada.size > 0 ? archivoPortada : null
  };

  const transaccion = db.transaction('libros', 'readwrite');
  transaccion.objectStore('libros').add(nuevoLibro);

  transaccion.oncomplete = function () {
    mostrarLibros();
    canalSync.postMessage('ACTUALIZAR');
    form.reset();
    modal.close();
  };

  transaccion.onerror = function (evento) {
    console.error('No se pudo guardar el libro:', evento.target.error);
  };
});

// ==========================================
// 5. ACCIONES EN TABLA: PRESTAR (PUT) Y BORRAR (DELETE)
// ==========================================
cuerpoTabla.addEventListener('click', (e) => {
  const accion = e.target.dataset.accion;
  const isbn = e.target.dataset.isbn;
  if (!accion || !isbn) return;

  if (accion === 'eliminar') {
    const transaccion = db.transaction('libros', 'readwrite');
    transaccion.objectStore('libros').delete(isbn);

    transaccion.oncomplete = function () {
      mostrarLibros();
      canalSync.postMessage('ACTUALIZAR');
    };
  }

  if (accion === 'alternar-estado') {
    const transaccion = db.transaction('libros', 'readwrite');
    const almacen = transaccion.objectStore('libros');

    const peticionLibro = almacen.get(isbn);
    peticionLibro.onsuccess = function () {
      const libro = peticionLibro.result;
      if (libro) {
        libro.disponible = !libro.disponible;
        almacen.put(libro);
      }
    };

    transaccion.oncomplete = function () {
      mostrarLibros();
      canalSync.postMessage('ACTUALIZAR');
    };
  }
});

// ==========================================
// 6. VACIAR CATÁLOGO Y SINCRONIZAR PESTAÑAS
// ==========================================
document.getElementById('btn-vaciar-catalogo').addEventListener('click', () => {
  const transaccion = db.transaction('libros', 'readwrite');
  transaccion.objectStore('libros').clear();

  transaccion.oncomplete = function () {
    mostrarLibros();
    canalSync.postMessage('ACTUALIZAR');
  };
});

canalSync.addEventListener('message', (evento) => {
  if (evento.data === 'ACTUALIZAR') {
    mostrarLibros();
  }
});