const list = document.getElementById("computers");
const counter = document.getElementById("counter");
const search = document.getElementById("search");
const partForm = document.getElementById("part-form");
const partStatus = document.getElementById("part-status");
let catalog = [];

function showItems(items) {
    list.replaceChildren();

    if (items.length === 0) {
        list.textContent = "No parts found.";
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

        if (item.imagen) {
            const image = document.createElement("img");
            image.classList.add("computer-image");
            image.src = item.imagen;
            image.alt = item.nombre;
            image.loading = "lazy";
            article.appendChild(image);
        }
        article.appendChild(name);
        article.appendChild(description);
        article.appendChild(price);
        list.appendChild(article);
    });

    counter.textContent = "Parts found: " + items.length;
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
        console.error("Error while loading the parts catalog:", error);
        list.textContent = "Couldn't load the catalog. Please try again later.";
        counter.textContent = "Parts found: 0";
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

partForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    partStatus.textContent = "Adding part...";

    const formData = new FormData(partForm);
    const newPart = {
        nombre: formData.get("name").trim(),
        descripcion: formData.get("description").trim(),
        precio: Number(formData.get("price")),
        imagen: formData.get("image").trim()
    };

    try {
        const response = await fetch("/equipos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newPart)
        });
        if (!response.ok) {
            throw new Error("HTTP error: " + response.status);
        }

        catalog.push(await response.json());
        showItems(catalog);
        partForm.reset();
        partStatus.textContent = "Part added to the catalog.";
    } catch (error) {
        console.error("Error adding part:", error);
        partStatus.textContent = "Couldn't add the part. Please try again.";
    }
});

loadCatalog();