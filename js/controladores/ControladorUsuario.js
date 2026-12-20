import ModeloUsuario from "../modelos/ModeloUsuario.js";

export default class ControladorUsuario {

    constructor(vista) {
        this.vista = vista;
        this.modelo = new ModeloUsuario();
    }

    validar(form) {

        // Así sirve para los tres formularios
        let datos = { usuario: "", contrasena: "", confirmar: false };
        let usuario = document.getElementById("usuario");
        let contrasena = document.getElementById("contrasena");
        let confirmar = document.getElementById("confirmar");
        if (usuario) datos.usuario = usuario.value;
        if (contrasena) datos.contrasena = contrasena.value;
        if (confirmar) datos.confirmar = confirmar.checked;

        let accion = form.getAttribute("action");

        return this.validarDatos(datos, accion);
    }

    validarDatos(datos, accion) {

        let errores = {};

        if (datos.usuario.trim() === "") {
            errores.usuario = "Introduce tu usuario.";
        } else if (datos.usuario.trim().length < 3) {
            errores.usuario = "El usuario debe tener al menos 3 caracteres.";
        }

        if (datos.contrasena === "") {
            errores.contrasena = "Introduce tu contraseña.";
        }

        // Solo el registro exige una contraseña segura
        if (accion.includes("metodo=registrar")) {

            if (datos.contrasena.length < 6) {
                errores.contrasena = "Mínimo 6 caracteres.";
            } else if (!/[A-Z]/.test(datos.contrasena)) {
                errores.contrasena = "Debe contener una mayúscula.";
            }
        }

        // Para no borrar la cuenta sin querer
        if (accion.includes("metodo=borrarCuenta")) {

            if (!datos.confirmar) {
                errores.confirmar = "Debes confirmar el borrado.";
            }
        }

        return errores;
    }

    async procesar(form) {

        let errores = this.validar(form);

        if (Object.keys(errores).length > 0) {
            return {
                valido: false,
                errores: errores
            };
        }

        try {

            let datos = new FormData(form);

            let resultado = await this.modelo.enviar(
                form.getAttribute("action"),
                datos
            );

            return {
                valido: true,
                resultado: resultado
            };

        } catch (error) {

            return {
                valido: true,
                resultado: {
                    exito: false,
                    mensaje: "Error de conexión con el servidor."
                }
            };
        }
    }

    // Pruebas de las validaciones (salen en la consola)
    probarValidaciones() {

        let pruebas = [

            {
                nombre: "Usuario vacío",
                datos: {
                    usuario: "",
                    contrasena: "SevenDays123",
                    repetir: "SevenDays123"
                },
                accion: "./index.php?controlador=CPartidas&metodo=registrar"
            },

            {
                nombre: "Usuario demasiado corto",
                datos: {
                    usuario: "ab",
                    contrasena: "SevenDays123",
                    repetir: "SevenDays123"
                },
                accion: "./index.php?controlador=CPartidas&metodo=registrar"
            },

            {
                nombre: "Contraseña corta",
                datos: {
                    usuario: "Sara",
                    contrasena: "Ab1",
                    repetir: "Ab1"
                },
                accion: "./index.php?controlador=CPartidas&metodo=registrar"
            },

            {
                nombre: "Contraseña sin mayúscula",
                datos: {
                    usuario: "Sara",
                    contrasena: "sevendays123",
                    repetir: "sevendays123"
                },
                accion: "./index.php?controlador=CPartidas&metodo=registrar"
            },

            {
                nombre: "Contraseñas diferentes",
                datos: {
                    usuario: "Sara",
                    contrasena: "SevenDays123",
                    repetir: "SevenDays456"
                },
                accion: "./index.php?controlador=CPartidas&metodo=registrar"
            },

            {
                nombre: "Registro correcto",
                datos: {
                    usuario: "Sara",
                    contrasena: "SevenDays123",
                    repetir: "SevenDays123"
                },
                accion: "./index.php?controlador=CPartidas&metodo=registrar"
            },

            {
                nombre: "Borrar cuenta sin confirmar",
                datos: {
                    usuario: "Sara",
                    contrasena: "SevenDays123",
                    confirmar: false
                },
                accion: "./index.php?controlador=CPartidas&metodo=borrarCuenta"
            },

            {
                nombre: "Borrar cuenta correcto",
                datos: {
                    usuario: "Sara",
                    contrasena: "SevenDays123",
                    confirmar: true
                },
                accion: "./index.php?controlador=CPartidas&metodo=borrarCuenta"
            }

        ];

        pruebas.forEach((prueba) => {

            let errores = this.validarDatos(
                prueba.datos,
                prueba.accion
            );

            let resultado = "ERROR";
            if (Object.keys(errores).length === 0) {
                resultado = "CORRECTO";
            }

            console.log(prueba.nombre, resultado, errores);

        });
    }

}
