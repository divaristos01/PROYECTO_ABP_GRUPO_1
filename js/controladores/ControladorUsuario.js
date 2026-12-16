
export default class ControladorUsuario {

    constructor(modelo) {
        this.modelo = modelo;
    }

    // VALIDAR FORMULARIO
    validar(form) {

        let datos = {
            usuario: form.getElementById("usuario")?.value || "",
            contrasena: form.getElementById("contrasena")?.value || "",
            repetir: form.getElementById("repetir")?.value || "",
            confirmar: form.getElementById("confirmar")?.checked || false
        };

        let accion = form.getAttribute("action");

        return this.validarDatos(datos, accion);
    }

    // COMPROBAR LOS DATOS
    validarDatos(datos, accion) {

        let errores = {};

        // Usuario
        if (datos.usuario.trim() === "") {
            errores.usuario = "Introduce tu usuario.";
        } else if (datos.usuario.trim().length < 3) {
            errores.usuario = "El usuario debe tener al menos 3 caracteres.";
        }

        // Contraseña
        if (datos.contrasena === "") {
            errores.contrasena = "Introduce tu contraseña.";
        }

        // Registro
        if (accion === "registro.php") {

            if (datos.contrasena.length < 6) {
                errores.contrasena = "Mínimo 6 caracteres.";
            } else if (!/[A-Z]/.test(datos.contrasena)) {
                errores.contrasena = "Debe contener una mayúscula.";
            }

            if (datos.repetir === "") {
                errores.repetir = "Repite la contraseña.";
            } else if (datos.repetir !== datos.contrasena) {
                errores.repetir = "Las contraseñas no coinciden.";
            }
        }

        // Borrar cuenta
        if (accion === "borrar_cuenta.php") {

            if (!datos.confirmar) {
                errores.confirmar = "Debes confirmar el borrado.";
            }
        }

        return errores;
    }

    // PROCESAR FORMULARIO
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

    // PRUEBAS DE VALIDACIÓN
    probarValidaciones() {

        let pruebas = [

            {
                nombre: "Usuario vacío",
                datos: {
                    usuario: "",
                    contrasena: "SevenDays123",
                    repetir: "SevenDays123"
                },
                accion: "registro.php"
            },

            {
                nombre: "Usuario demasiado corto",
                datos: {
                    usuario: "ab",
                    contrasena: "SevenDays123",
                    repetir: "SevenDays123"
                },
                accion: "registro.php"
            },

            {
                nombre: "Contraseña corta",
                datos: {
                    usuario: "Sara",
                    contrasena: "Ab1",
                    repetir: "Ab1"
                },
                accion: "registro.php"
            },

            {
                nombre: "Contraseña sin mayúscula",
                datos: {
                    usuario: "Sara",
                    contrasena: "sevendays123",
                    repetir: "sevendays123"
                },
                accion: "registro.php"
            },

            {
                nombre: "Contraseñas diferentes",
                datos: {
                    usuario: "Sara",
                    contrasena: "SevenDays123",
                    repetir: "SevenDays456"
                },
                accion: "registro.php"
            },

            {
                nombre: "Registro correcto",
                datos: {
                    usuario: "Sara",
                    contrasena: "SevenDays123",
                    repetir: "SevenDays123"
                },
                accion: "registro.php"
            },

            {
                nombre: "Borrar cuenta sin confirmar",
                datos: {
                    usuario: "Sara",
                    contrasena: "SevenDays123",
                    confirmar: false
                },
                accion: "borrar_cuenta.php"
            },

            {
                nombre: "Borrar cuenta correcto",
                datos: {
                    usuario: "Sara",
                    contrasena: "SevenDays123",
                    confirmar: true
                },
                accion: "borrar_cuenta.php"
            }

        ];

        pruebas.forEach((prueba) => {

            let errores = this.validarDatos(
                prueba.datos,
                prueba.accion
            );

            let resultado = Object.keys(errores).length === 0;

            console.log(
                prueba.nombre,
                resultado ? "CORRECTO" : "ERROR",
                errores
            );

        });
    }

}
