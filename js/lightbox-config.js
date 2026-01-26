/* Configuración de Lightbox */
document.addEventListener("DOMContentLoaded", function () {
    if (typeof lightbox !== "undefined") {
        lightbox.option({
            resizeDuration: 200,
            wrapAround: true,
            fadeDuration: 200,
            imageFadeDuration: 200
        });
    }
});