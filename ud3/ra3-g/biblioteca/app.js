const modal = document.getElementById("modal-libro");
const form = document.getElementById("form-libro");
const inputIsbn = document.getElementById("isbn");
const cuerpoTabla = document.getElementById("cuerpo-tabla");

const CLAVE_STORAGE = "catalogo_biblioteca_v1";

// 1. Cargar estado inicial desde localStorage
let catalogo = JSON.parse(localStorage.getItem(CLAVE_STORAGE)) || [];

function guardarEnStorage() {
  localStorage.setItem(CLAVE_STORAGE, JSON.stringify(catalogo));
}

// 2. Generador de ISBN-13 válido (Prefijo 978 + España 84 + 7 dígitos + dígito de control)
function generarISBN13() {
  const aleatorio = Math.floor(Math.random() * 10_000_000).toString().padStart(7, "0");
  const base12 = `97884${aleatorio}`;

  let suma = 0;
  for (let i = 0; i < 12; i++) {
    const digito = Number(base12[i]);
    suma += i % 2 === 0 ? digito : digito * 3;
  }
  const digitoControl = (10 - (suma % 10)) % 10;

  return `978-84-${aleatorio.slice(0, 6)}-${aleatorio.slice(6)}-${digitoControl}`;
}

function generarISBNUnico() {
  let nuevoIsbn;
  let existe;

  do {
    nuevoIsbn = generarISBN13();
    existe = false; // Asumimos inicialmente que no está repetido

    // Recorremos el catálogo buscando si algún libro ya tiene ese ISBN
    for (const libro of catalogo) {
      if (libro.isbn === nuevoIsbn) {
        existe = true; // Lo encontramos: marcamos como repetido
        break;         // Salimos del for para no seguir buscando innecesariamente
      }
    }
  } while (existe); // Si existe es true, el do...while repite y genera otro

  return nuevoIsbn;
}

// 3. Renderizado óptimo y seguro contra XSS (DocumentFragment + append + data-*)
function renderizarTabla() {
  cuerpoTabla.textContent = "";
  const fragmento = document.createDocumentFragment();

  catalogo.forEach((libro) => {
    const fila = document.createElement("tr");
    fila.dataset.isbn = libro.isbn;

    fila.innerHTML = `
      <td data-campo="isbn"></td>
      <td><strong data-campo="titulo"></strong></td>
      <td data-campo="genero"></td>
      <td data-campo="anio"></td>
      <td>
        <button type="button" class="outline contrast" data-accion="eliminar" data-isbn="${libro.isbn}">
          Eliminar
        </button>
      </td>
    `;

    fila.querySelector('[data-campo="isbn"]').append(libro.isbn);
    fila.querySelector('[data-campo="titulo"]').append(libro.titulo);
    fila.querySelector('[data-campo="genero"]').append(libro.genero);
    fila.querySelector('[data-campo="anio"]').append(libro.anio);

    fragmento.append(fila);
  });

  cuerpoTabla.append(fragmento);
}

// Renderizamos al abrir la página
renderizarTabla();

// 4. Control del <dialog> y botón generador de ISBN
document.getElementById("btn-nuevo-libro").addEventListener("click", () => {
  form.reset();
  inputIsbn.value = generarISBNUnico();
  modal.showModal();
});

document.getElementById("btn-generar-isbn").addEventListener("click", () => {
  inputIsbn.value = generarISBNUnico();
});

document.getElementById("btn-cancelar").addEventListener("click", () => modal.close());
document.getElementById("btn-cerrar-x").addEventListener("click", () => modal.close());

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});

// 5. Alta de nuevo libro (FormData + localStorage)
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const datos = new FormData(form);

  const nuevoLibro = {
    isbn: datos.get("isbn"),
    titulo: datos.get("titulo").trim(),
    genero: datos.get("genero"),
    anio: Number(datos.get("anio"))
  };

  catalogo.push(nuevoLibro);
  guardarEnStorage();
  renderizarTabla();

  form.reset();
  modal.close();
});

// 6. Eliminar libro individual usando data-isbn (sin closest y sin Number)
cuerpoTabla.addEventListener("click", (e) => {
  if (e.target.dataset.accion === "eliminar") {
    const isbnABorrar = e.target.dataset.isbn;

       // Recorremos el array buscando la posición (índice) del libro
    for (let i = 0; i < catalogo.length; i++) {
      if (catalogo[i].isbn === isbnABorrar) {
        catalogo.splice(i, 1); // Elimina 1 elemento en la posición 'i'
        break; // Salimos del bucle porque ya lo hemos encontrado y borrado
      }
    }

    guardarEnStorage();

    cuerpoTabla.querySelector(`tr[data-isbn="${isbnABorrar}"]`)?.remove();
  }
});

// 7. Vaciar catálogo completo
document.getElementById("btn-vaciar-catalogo").addEventListener("click", () => {
  if (catalogo.length > 0) {
    catalogo = [];
    localStorage.removeItem(CLAVE_STORAGE);
    renderizarTabla();
  }
});

// 8. EVENTO STORAGE: Sincronización automática cuando OTRA pestaña modifica localStorage
window.addEventListener("storage", (e) => {
  // Comprobamos que el cambio corresponda a nuestra clave (o a localStorage.clear() donde e.key es null)
  if (e.key === CLAVE_STORAGE || e.key === null) {
    // e.newValue ya contiene directamente la nueva cadena JSON guardada por la otra pestaña
    catalogo = e.newValue ? JSON.parse(e.newValue) : [];
    renderizarTabla();
  }
});