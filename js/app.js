
import ModeloUsuario from "./modelos/ModeloUsuario.js";
import ControladorUsuario from "./controladores/ControladorUsuario.js";
import VistaUsuario from "./vistas/VistaUsuario.js";
import ModeloEscena from "./modelos/ModeloEscena.js";
import ControladorEscena from "./controladores/ControladorEscena.js";
import VistaEscena from "./vistas/VistaEscena.js";

// Recoger formulario de la página
const form = document.getElementById("form");
const escena = document.getElementById("escena");

// Crear vista
if (form) {
    const modelo = new ModeloUsuario();
    const controlador = new ControladorUsuario(modelo);
    controlador.probarValidaciones();
    const vista = new VistaUsuario(controlador, form);
}else if(escena){
    const modelo = new ModeloEscena();
    const controlador = new ControladorEscena(modelo);
    const vista = new VistaEscena(controlador, escena);
}
