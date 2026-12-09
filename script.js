const lista = document.getElementById("listaLibros");
const contador = document.getElementById("contador");
const buscar = document.getElementById("buscar");
let catalogo = [];

function mostrarLibros(libros) {
    lista.replaceChildren();

    if (libros.length === 0) {
        lista.textContent = "Sin coincidencias";
    }

    libros.forEach(function (libro) {
        const articulo = document.createElement("article");
        articulo.classList.add("book");

        const titulo = document.createElement("h3");
        const descripcion = document.createElement("p");

        titulo.textContent = libro.titulo;
        descripcion.textContent = libro.descripcion;

        articulo.appendChild(titulo);
        articulo.appendChild(descripcion);
        lista.appendChild(articulo);
    });

    contador.textContent = "Coincidencias: " + libros.length;
}

function cargarLibros(datos) {
    catalogo = datos;
    mostrarLibros(catalogo);
}

buscar.addEventListener("input", function () {
    const termino = buscar.value.trim().toLowerCase();
    const coincidencias = catalogo.filter(function (libro) {
        return libro.titulo.toLowerCase().includes(termino);
    });

    mostrarLibros(coincidencias);
});

cargarLibros(libros);