const list = document.getElementById("computers");
const counter = document.getElementById("counter");
const search = document.getElementById("search");
let catalog = [];

function showItems(items) {
    list.replaceChildren();

    if (items.length === 0) {
        list.textContent = "Sin coincidencias";
    }

    items.forEach(function (item) {
        const article = document.createElement("article");
        article.classList.add("computer");

        const name = document.createElement("h3");
        const description = document.createElement("p");
        const price = document.createElement("span");

        name.textContent = item.nombre;
        description.textContent = item.descripcion;
        price.textContent = item.precio + " €";

        article.appendChild(name);
        article.appendChild(description);
        article.appendChild(price);
        list.appendChild(article);
    });

    counter.textContent = "Coincidencias: " + items.length;
}

async function loadCatalog() {
    try {
        const response = await fetch("/equipos");
        if (!response.ok) {
            throw new Error("HTTP error: " + response.status);
        }

        const data = await response.json();
        catalog = data;
        showItems(catalog);
    } catch (error) {
        console.error("Error loading equipment:", error);
        list.textContent = "Error al cargar los equipos";
        counter.textContent = "Coincidencias: 0";
    }
}

search.addEventListener("input", function () {
    const term = search.value.trim().toLowerCase();
    const matches = catalog.filter(function (item) {
        return (
            item.nombre.toLowerCase().includes(term) ||
            item.descripcion.toLowerCase().includes(term)
        );
    });

    showItems(matches);
});

loadCatalog();