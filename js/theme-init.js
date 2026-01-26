/* Nos permitirá mantener el tema oscuro incluso después de recargar la página */
(function () {
    const theme = localStorage.getItem("theme");
    if (theme === "dark") {
        document.documentElement.classList.add("dark-mode");
    }
})();