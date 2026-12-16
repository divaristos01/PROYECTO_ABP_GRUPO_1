import ModeloUsuario from "./modelos/ModeloUsuario.js";
import ControladorUsuario from "./controladores/ControladorUsuario.js";
import VistaUsuario from "./vistas/VistaUsuario.js";
import { ModeloEscena } from "./modelos/ModeloEscena.js";
import { ControladorEscena } from "./controladores/ControladorEscena.js";
import { VistaEscena } from "./vistas/VistaEscena.js";

// Recoger formulario de la página
const form = document.getElementById("form");
const escena = document.getElementById("escena");

// Crear vista
if (form) {
    let modelo = new ModeloUsuario();
    let controlador = new ControladorUsuario(modelo);
    let vista = new VistaUsuario(controlador, form);
    controlador.probarValidaciones();
}else if(escena){
    let modelo = new ModeloEscena();
    let controlador = new ControladorEscena(modelo, null);
    let vista = new VistaEscena(controlador);
    controlador.vista = vista;
    controlador.obtenerDatos();
}
