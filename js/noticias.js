/* Script para cargar las noticias de la web */
    document.addEventListener("DOMContentLoaded", function () {
    cargarNoticias("data/noticias-enero.json", "contenedor-noticias-enero");
    cargarNoticias("data/noticias-febrero.json", "contenedor-noticias-febrero");
    });

    function cargarNoticias(rutaJSON, idContenedor) {
    fetch(rutaJSON)
        .then(function (response) {
        if (!response.ok) {
            throw new Error("Error al cargar " + rutaJSON);
        }
        return response.json();
        })
        .then(function (data) {
        mostrarNoticias(data.noticias, idContenedor);
        })
        .catch(function (error) {
        console.error(error);
        });
    }

    function mostrarNoticias(noticias, idContenedor) {
    const contenedor = document.getElementById(idContenedor);

    noticias.forEach(function (noticia) {
        const articulo = document.createElement("article");
        articulo.classList.add("noticia");

        articulo.innerHTML = `
        <img src="${noticia.imagen}" alt="${noticia.titulo}">
        <h3>${noticia.titulo}</h3>
        <p class="fecha">${noticia.fecha}</p>
        <p>${noticia.descripcion}</p>
        `;

        contenedor.appendChild(articulo);
    });
    }
