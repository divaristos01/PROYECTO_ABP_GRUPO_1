
import ModeloUsuario from "./modelos/ModeloUsuario.js";
import ControladorUsuario from "./controladores/ControladorUsuario.js";
import VistaUsuario from "./vistas/VistaUsuario.js";

// Crear modelo
const modelo = new ModeloUsuario();

// Crear controlador
const controlador = new ControladorUsuario(modelo);

// EJECUTAR PRUEBAS
controlador.probarValidaciones();

// Recoger formulario de la página
const form = document.getElementById("form");

// Crear vista
if (form) {
    const vista = new VistaUsuario(controlador, form);
}
