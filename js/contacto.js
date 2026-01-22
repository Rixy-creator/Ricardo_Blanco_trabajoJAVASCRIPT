    /* Mapa de contacto con Leaflet.js */
    document.addEventListener("DOMContentLoaded", () => {

    const empresa = [38.3441805, -0.4935357]; // Coordenadas de tienda de Kurogami (Para ejemplo)

    const mapa = L.map("mapa").setView(empresa, 13);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors"
    }).addTo(mapa);

    L.marker(empresa)
        .addTo(mapa)
        .bindPopup("Nuestra empresa")
        .openPopup();

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
        posicion => {

            const cliente = [
            posicion.coords.latitude,
            posicion.coords.longitude
            ];

            L.marker(cliente)
            .addTo(mapa)
            .bindPopup("Tu ubicación")
            .openPopup();

            L.Routing.control({
            waypoints: [
                L.latLng(cliente),
                L.latLng(empresa)
            ],
            routeWhileDragging: false
            }).addTo(mapa);

        },
        () => {
            console.warn("Ubicación del usuario no disponible");
        }
        );
    }

    });