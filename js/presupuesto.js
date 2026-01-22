    /* Declaramos las variables una vez se haya cargado el DOM */
    document.addEventListener("DOMContentLoaded", () => {

    /* CAPTURA DE ELEMENTOS */

    const form = document.getElementById("form-presupuesto");

    const nombre = document.getElementById("nombre");
    const apellidos = document.getElementById("apellidos");
    const telefono = document.getElementById("telefono");
    const email = document.getElementById("email");
    const condiciones = document.getElementById("condiciones");

    const productoSelect = document.getElementById("producto");
    const plazoInput = document.getElementById("plazo");
    const extrasCheckbox = document.querySelectorAll(".extra");
    const totalInput = document.getElementById("total");

    /* FUNCIÓN AUXILIAR (BOOTSTRAP) */

    function marcarCampo(campo, valido) {
        if (valido) {
        campo.classList.remove("is-invalid");
        campo.classList.add("is-valid");
        } else {
        campo.classList.remove("is-valid");
        campo.classList.add("is-invalid");
        }
    }

    /* CÁLCULO DEL PRESUPUESTO */

    function calcularPresupuesto() {
        let total = 0;

        const precioProducto = parseFloat(productoSelect.value);
        total += precioProducto;

        extrasCheckbox.forEach(extra => {
        if (extra.checked) {
            total += parseFloat(extra.value);
        }
        });

        const plazo = parseInt(plazoInput.value);

        if (plazo >= 12) {
        total *= 0.8; // 20% descuento
        } else if (plazo >= 6) {
        total *= 0.9; // 10% descuento
        }

        totalInput.value = total.toFixed(2) + " €";
    }

    productoSelect.addEventListener("change", calcularPresupuesto);
    plazoInput.addEventListener("input", calcularPresupuesto);
    extrasCheckbox.forEach(extra => {
        extra.addEventListener("change", calcularPresupuesto);
    });

    /* VALIDACIÓN DEL FORMULARIO */

    function validarFormulario() {

        let formularioValido = true;

        const nombreRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ]{1,15}$/;
        const apellidosRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{1,40}$/;
        const telefonoRegex = /^[0-9]{9}$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Nombre
        const nombreValido = nombreRegex.test(nombre.value);
        marcarCampo(nombre, nombreValido);
        if (!nombreValido) formularioValido = false;

        // Apellidos
        const apellidosValidos = apellidosRegex.test(apellidos.value);
        marcarCampo(apellidos, apellidosValidos);
        if (!apellidosValidos) formularioValido = false;

        // Teléfono
        const telefonoValido = telefonoRegex.test(telefono.value);
        marcarCampo(telefono, telefonoValido);
        if (!telefonoValido) formularioValido = false;

        // Email
        const emailValido = emailRegex.test(email.value);
        marcarCampo(email, emailValido);
        if (!emailValido) formularioValido = false;

        // Condiciones
        if (!condiciones.checked) {
        condiciones.classList.add("is-invalid");
        formularioValido = false;
        } else {
        condiciones.classList.remove("is-invalid");
        }

        return formularioValido;
    }

    /* CONTROL DEL ENVÍO */

    form.addEventListener("submit", (e) => {
        if (!validarFormulario()) {
        e.preventDefault();
        }
    });

    });