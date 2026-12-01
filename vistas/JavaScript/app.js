const form = document.getElementById("form");

form.addEventListener("input", e => {
    validarCampo(e.target);
});

form.addEventListener("submit", e => {

    let valido = true;

    [...form.elements].forEach(campo => {

        if (campo.tagName === "INPUT") {

            if (!validarCampo(campo)) {
                valido = false;
            }

        }

    });

    if (!valido) {
        e.preventDefault();
    }

});

// Función de validación
function validarCampo(campo) {

    const errorTag = document.getElementById("error-" + campo.id);

    let esValido = true;

    // Comprobamos los requisitos HTML
    if (!campo.checkValidity()) {
        esValido = false;
    }

    // Mostramos errores
    if (!esValido) {

        campo.classList.add("error");
        campo.classList.remove("ok");
        errorTag.classList.add("active");
        console.log("Error en el campo: " + campo.id);

    } else {

        campo.classList.add("ok");
        campo.classList.remove("error");
        errorTag.classList.remove("active");
        console.log("Campo válido: " + campo.id);
    }

    return esValido;
}