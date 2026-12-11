'use strict';

const modalLibro = document.getElementById('modal-libro');
const formLibro = document.getElementById('form-libro');
const inputIsbn = document.getElementById('isbn');

const modalSocio = document.getElementById('modal-socio');
const formSocio = document.getElementById('form-socio');

const modalPrestamo = document.getElementById('modal-prestamo');
const formPrestamo = document.getElementById('form-prestamo');
const inputPrestamoIsbn = document.getElementById('prestamo-isbn');
const selectSocio = document.getElementById('select-socio');

const cuerpoTabla = document.getElementById('cuerpo-tabla');
const cuerpoPrestamos = document.getElementById('cuerpo-prestamos');
const selectorFiltro = document.getElementById('filtro-genero');
const selectorFiltroDecada = document.getElementById('filtro-decada');

const NOMBRE_BD = 'BibliotecaDB';
const VERSION_BD = 2;

let db;
let urlsPortadasActivas = [];

function liberarUrlsPortadas() {
  while (urlsPortadasActivas.length > 0) {
    URL.revokeObjectURL(urlsPortadasActivas.pop());
  }
}

// ==========================================
// 1. ABRIR Y MIGRAR LA BASE DE DATOS (v1 -> v2)
// ==========================================
const peticionDB = indexedDB.open(NOMBRE_BD, VERSION_BD);

peticionDB.onupgradeneeded = function (evento) {
  const baseDatos = evento.target.result;

  if (!baseDatos.objectStoreNames.contains('libros')) {
    const almacenLibros = baseDatos.createObjectStore('libros', { keyPath: 'isbn' });
    almacenLibros.createIndex('genero', 'genero', { unique: false });
  }

  if (!baseDatos.objectStoreNames.contains('socios')) {
    const almacenSocios = baseDatos.createObjectStore('socios', { keyPath: 'dni' });
    almacenSocios.createIndex('por_email', 'email', { unique: true });
  }

  if (!baseDatos.objectStoreNames.contains('prestamos')) {
    const almacenPrestamos = baseDatos.createObjectStore('prestamos', {
      keyPath: 'id',
      autoIncrement: true
    });
    almacenPrestamos.createIndex('por_libro', 'isbn_libro', { unique: false });
    almacenPrestamos.createIndex('por_socio', 'dni_socio', { unique: false });
  }
};

peticionDB.onsuccess = function (evento) {
  db = evento.target.result;

  db.onversionchange = function () {
    db.close();
  };

  mostrarLibros();
  mostrarPrestamos();
};

peticionDB.onerror = function (evento) {
  console.error('Error al abrir IndexedDB:', evento.target.error);
};

// ==========================================
// 2. PINTAR TABLA DE LIBROS Y DE PRÉSTAMOS
// ==========================================
function mostrarLibros() {
  const generoSeleccionado = selectorFiltro.value;
  const transaccion = db.transaction('libros', 'readonly');
  const almacen = transaccion.objectStore('libros');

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
        tdPortada.append(img);
      } else {
        tdPortada.textContent = 'Sin portada';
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

      const btnEstado = document.createElement('button');
      btnEstado.type = 'button';
      btnEstado.className = 'outline';
      btnEstado.dataset.accion = libro.disponible ? 'abrir-prestamo' : 'devolver';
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

function mostrarPrestamos() {
  const transaccion = db.transaction('prestamos', 'readonly');
  const peticion = transaccion.objectStore('prestamos').getAll();

  peticion.onsuccess = function () {
    const prestamos = peticion.result;
    cuerpoPrestamos.textContent = '';

    if (prestamos.length === 0) {
      const filaVacia = document.createElement('tr');
      const celda = document.createElement('td');
      celda.colSpan = 5;
      celda.textContent = 'No hay préstamos registrados todavía.';
      filaVacia.append(celda);
      cuerpoPrestamos.append(filaVacia);
      return;
    }

    const fragmento = document.createDocumentFragment();

    for (const prestamo of prestamos) {
      const fila = document.createElement('tr');

      const tdId = document.createElement('td');
      tdId.textContent = prestamo.id;

      const tdIsbn = document.createElement('td');
      tdIsbn.textContent = prestamo.isbn_libro;

      const tdDni = document.createElement('td');
      tdDni.textContent = prestamo.dni_socio;

      const tdFecha = document.createElement('td');
      tdFecha.textContent = new Date(prestamo.fecha_salida).toLocaleString();

      const tdEstado = document.createElement('td');
      tdEstado.textContent = prestamo.devuelto ? 'Devuelto' : 'Activo (En préstamo)';

      fila.append(tdId, tdIsbn, tdDni, tdFecha, tdEstado);
      fragmento.append(fila);
    }

    cuerpoPrestamos.append(fragmento);
  };
}

selectorFiltro.addEventListener('change', mostrarLibros);

// ==========================================
// 3. GENERADOR DE ISBN-13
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

function asignarISBNUnicoEnInput() {
  const candidato = generarISBN13();
  const transaccion = db.transaction('libros', 'readonly');
  const peticion = transaccion.objectStore('libros').get(candidato);

  peticion.onsuccess = function () {
    if (peticion.result !== undefined) {
      asignarISBNUnicoEnInput();
    } else {
      inputIsbn.value = candidato;
    }
  };
}

// ==========================================
// 4. CONTROL GENÉRICO DE MODALES (<dialog>)
// ==========================================
document.addEventListener('click', (e) => {
  const idModalCerrar = e.target.dataset.cerrarModal;
  if (idModalCerrar) {
    document.getElementById(idModalCerrar).close();
  }
  if (e.target.tagName === 'DIALOG') {
    e.target.close();
  }
});

// ==========================================
// 5. ALTA DE LIBRO Y ALTA DE SOCIO
// ==========================================
document.getElementById('btn-nuevo-libro').addEventListener('click', () => {
  formLibro.reset();
  asignarISBNUnicoEnInput();
  modalLibro.showModal();
});

document.getElementById('btn-generar-isbn').addEventListener('click', asignarISBNUnicoEnInput);

formLibro.addEventListener('submit', (e) => {
  e.preventDefault();
  const datos = new FormData(formLibro);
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
    formLibro.reset();
    modalLibro.close();
  };
});

document.getElementById('btn-nuevo-socio').addEventListener('click', () => {
  formSocio.reset();
  modalSocio.showModal();
});

formSocio.addEventListener('submit', (e) => {
  e.preventDefault();
  const datos = new FormData(formSocio);

  const nuevoSocio = {
    dni: datos.get('dni').trim().toUpperCase(),
    nombre: datos.get('nombre').trim(),
    email: datos.get('email').trim().toLowerCase()
  };

  const transaccion = db.transaction('socios', 'readwrite');
  transaccion.objectStore('socios').add(nuevoSocio);

  transaccion.oncomplete = function () {
    alert(`Socio ${nuevoSocio.nombre} registrado correctamente.`);
    formSocio.reset();
    modalSocio.close();
  };

  transaccion.onerror = function (evento) {
    if (evento.target.error.name === 'ConstraintError') {
      alert('Error: Ya existe un socio con ese DNI o correo electrónico.');
    }
  };
});

// ==========================================
// 6. ACCIONES EN TABLA: PRESTAR, DEVOLVER Y BORRAR
// ==========================================
function abrirModalPrestamo(isbn) {
  const transaccion = db.transaction('socios', 'readonly');
  const peticionSocios = transaccion.objectStore('socios').getAll();

  peticionSocios.onsuccess = function () {
    const socios = peticionSocios.result;

    if (socios.length === 0) {
      alert('Primero debes registrar al menos un socio (+ Nuevo Socio) antes de prestar un libro.');
      return;
    }

    selectSocio.textContent = '';
    for (const socio of socios) {
      const opcion = document.createElement('option');
      opcion.value = socio.dni;
      opcion.textContent = `${socio.nombre} (${socio.dni})`;
      selectSocio.append(opcion);
    }

    inputPrestamoIsbn.value = isbn;
    modalPrestamo.showModal();
  };
}

// TRANSACCIÓN MULTI-ALMACÉN (libros + socios + prestamos)
formPrestamo.addEventListener('submit', (e) => {
  e.preventDefault();
  const datos = new FormData(formPrestamo);
  const isbn = datos.get('isbn');
  const dniSocio = datos.get('dni');

  const tx = db.transaction(['libros', 'socios', 'prestamos'], 'readwrite');
  const storeLibros = tx.objectStore('libros');
  const storeSocios = tx.objectStore('socios');
  const storePrestamos = tx.objectStore('prestamos');

  const reqSocio = storeSocios.get(dniSocio);
  const reqLibro = storeLibros.get(isbn);

  reqSocio.onsuccess = function () {
    if (!reqSocio.result) {
      tx.abort();
      return;
    }

    reqLibro.onsuccess = function () {
      const libro = reqLibro.result;
      if (!libro || !libro.disponible) {
        tx.abort();
        return;
      }

      // 1. Actualizamos el libro a no disponible
      libro.disponible = false;
      storeLibros.put(libro);

      // 2. Registramos el préstamo
      storePrestamos.add({
        isbn_libro: isbn,
        dni_socio: dniSocio,
        fecha_salida: new Date().toISOString(),
        devuelto: false
      });
    };
  };

  tx.oncomplete = function () {
    mostrarLibros();
    mostrarPrestamos();
    modalPrestamo.close();
  };

  tx.onabort = function () {
    alert('No se pudo completar el préstamo: verifica que el socio exista y el libro esté disponible.');
  };
});

cuerpoTabla.addEventListener('click', (e) => {
  const accion = e.target.dataset.accion;
  const isbn = e.target.dataset.isbn;
  if (!accion || !isbn) return;

  if (accion === 'eliminar') {
    const transaccion = db.transaction('libros', 'readwrite');
    transaccion.objectStore('libros').delete(isbn);

    transaccion.oncomplete = function () {
      mostrarLibros();
    };
  }

  if (accion === 'abrir-prestamo') {
    abrirModalPrestamo(isbn);
  }

  if (accion === 'devolver') {
    // Transacción multi-almacén para marcar préstamo como devuelto y libro como disponible
    const tx = db.transaction(['libros', 'prestamos'], 'readwrite');
    const storeLibros = tx.objectStore('libros');
    const storePrestamos = tx.objectStore('prestamos');

    const reqLibro = storeLibros.get(isbn);
    reqLibro.onsuccess = function () {
      const libro = reqLibro.result;
      if (libro) {
        libro.disponible = true;
        storeLibros.put(libro);
      }
    };

    const reqPrestamosLibro = storePrestamos.index('por_libro').getAll(isbn);
    reqPrestamosLibro.onsuccess = function () {
      for (const prestamo of reqPrestamosLibro.result) {
        if (!prestamo.devuelto) {
          prestamo.devuelto = true;
          prestamo.fecha_devolucion = new Date().toISOString();
          storePrestamos.put(prestamo);
        }
      }
    };

    tx.oncomplete = function () {
      mostrarLibros();
      mostrarPrestamos();
    };
  }
});

// ==========================================
// 7. VACIAR CATÁLOGO
// ==========================================
document.getElementById('btn-vaciar-catalogo').addEventListener('click', () => {
  const transaccion = db.transaction('libros', 'readwrite');
  transaccion.objectStore('libros').clear();

  transaccion.oncomplete = function () {
    mostrarLibros();
  };
});