import ControladorUsuario from "../controladores/ControladorUsuario.js";
export default class VistaUsuario {

    constructor(controlador, form) {

        this.controlador = new controlador;
        this.form = document.getElementById("form");

        // Validar mientras escribimos
        this.form.addEventListener("input", (evento) => {

            this.comprobarCampo(evento.target);

            // Si cambia la contraseña, comprobar también su repetición
            if (evento.target.id === "contrasena") {

                let repetir = this.form.querySelector("#repetir");

                if (repetir) {
                    this.comprobarCampo(repetir);
                }
            }
        });

        // Interceptar el envío del formulario
        this.form.addEventListener("submit", async (evento) => {

            evento.preventDefault();

            const respuesta = await this.controlador.procesar(this.form);

            if (!respuesta.valido) {
                this.mostrarErrores(respuesta.errores);
                return;
            }

            this.limpiarErrores();

            const resultado = respuesta.resultado;

            if (resultado.exito) {

                if (
                    this.form.getAttribute("action") === "registro.php" ||
                    this.form.getAttribute("action") === "borrar_cuenta.php"
                ) {
                    alert(resultado.mensaje || "Operación realizada correctamente.");
                    window.location.href = "login.html";

                } else if (resultado.redireccion) {

                    window.location.href = resultado.redireccion;

                } else {

                    alert(resultado.mensaje || "Inicio de sesión correcto.");
                }

            } else {

                alert(resultado.mensaje || resultado.msg || "Ha ocurrido un error.");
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
