/* Script para el funcionamiento dinámico de la galería */
    document.addEventListener("DOMContentLoaded", function () {
    cargarGaleria("../data/figuras.json", "contenedor-figuras");
    cargarGaleria("../data/mangas.json", "contenedor-mangas");
    });

    function cargarGaleria(rutaJSON, idContenedor) {
    fetch(rutaJSON)
        .then(function (response) {
        if (!response.ok) {
            throw new Error("No se pudo cargar " + rutaJSON);
        }
        return response.json();
        })
        .then(function (data) {
        mostrarProductos(data.productos, idContenedor);
        })
        .catch(function (error) {
        console.error(error);
        });
    }

    function mostrarProductos(productos, idContenedor) {
    const contenedor = document.getElementById(idContenedor);

    if (!contenedor) {
        console.error("No existe el contenedor:", idContenedor);
        return;
    }

    productos.forEach(function (producto) {
        const columna = document.createElement("div");
        columna.className = "col-12 col-sm-6 col-md-4";

        columna.innerHTML = `
        <div class="card h-100 shadow-sm">
            <img 
            src="${producto.imagen}" 
            class="card-img-top" 
            alt="${producto.nombre}">
            <div class="card-body d-flex flex-column">
            <h5 class="card-title">${producto.nombre}</h5>

            <p class="card-text mb-1 text-decoration-line-through text-muted">
                ${producto.precio} €
            </p>

            <p class="card-text fw-bold text-danger">
                ${producto.oferta} €
            </p>

            <button type="button" class="btn btn-dark btn-comprar mt-auto">
                Comprar
            </button>
            </div>
        </div>
        `;

        contenedor.appendChild(columna);
    });
    }

