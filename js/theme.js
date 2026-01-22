/* Implementamos el sistema de cambio del tema del modo claro al modo oscuro */

document.addEventListener("DOMContentLoaded", () => {
    const toggleButton = document.getElementById("themeToggle");
    const icon = document.getElementById("themeIcon");
    const root = document.documentElement; // <html>

    if (!toggleButton || !icon) return;

    /* Ajustar icono al cargar */
    if (root.classList.contains("dark-mode")) {
        icon.classList.remove("bi-moon-fill");
        icon.classList.add("bi-sun-fill");
    } else {
        icon.classList.remove("bi-sun-fill");
        icon.classList.add("bi-moon-fill");
    }

    /* Click del usuario */
    toggleButton.addEventListener("click", () => {
        /* Activamos transiciones SOLO aquí */
        root.classList.add("theme-transition");

        root.classList.toggle("dark-mode");

        if (root.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
            icon.classList.remove("bi-moon-fill");
            icon.classList.add("bi-sun-fill");
        } else {
            localStorage.setItem("theme", "light");
            icon.classList.remove("bi-sun-fill");
            icon.classList.add("bi-moon-fill");
        }

        /* Quitamos transiciones tras la animación */
        setTimeout(() => {
            root.classList.remove("theme-transition");
        }, 400);
    });
});