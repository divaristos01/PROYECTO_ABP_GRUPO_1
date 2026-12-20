import ControladorUsuario from "../controladores/ControladorUsuario.js";

export default class VistaUsuario {

    constructor(form) {

        this.form = form;
        this.controlador = new ControladorUsuario(this);

        // Para avisar del error al momento
        this.form.addEventListener("input", (evento) => {

            this.comprobarCampo(evento.target);

            // La repetición depende de la contraseña
            if (evento.target.id === "contrasena") {

                let repetir = this.form.querySelector("#repetir");

                if (repetir) {
                    this.comprobarCampo(repetir);
                }
            }
        });

        // Si hay errores no se envía a PHP
        this.form.addEventListener("submit", (evento) => {
            let errores = this.controlador.validar(this.form);

            if (Object.keys(errores).length > 0) {
                evento.preventDefault();
                this.mostrarErrores(errores);
            }
        });
    }

    comprobarCampo(campo) {

        const errores = this.controlador.validar(this.form);
        const errorTag = document.getElementById("error-" + campo.id);

        if (!errorTag) {
            return;
        }

        if (errores[campo.id]) {

            campo.classList.add("error");
            campo.classList.remove("ok");

            errorTag.textContent = errores[campo.id];
            errorTag.classList.add("active");

        } else {

            campo.classList.remove("error");
            campo.classList.add("ok");

            errorTag.classList.remove("active");
        }
    }

    mostrarErrores(errores) {

        this.limpiarErrores();

        for (let campo in errores) {

            const input = this.form.querySelector("#" + campo);
            const errorTag = document.getElementById("error-" + campo);

            if (input) {
                input.classList.add("error");
                input.classList.remove("ok");
            }

            if (errorTag) {
                errorTag.textContent = errores[campo];
                errorTag.classList.add("active");
            }
        }
    }

    limpiarErrores() {

        const campos = this.form.querySelectorAll("input");

        campos.forEach((campo) => {
            campo.classList.remove("error");
            campo.classList.remove("ok");
        });

        const mensajes = this.form.querySelectorAll("small");

        mensajes.forEach((mensaje) => {
            mensaje.classList.remove("active");
        });
    }

}
