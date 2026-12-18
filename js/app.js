import ModeloUsuario from "./modelos/ModeloUsuario.js";
import ControladorUsuario from "./controladores/ControladorUsuario.js";
import VistaUsuario from "./vistas/VistaUsuario.js";
import { ModeloEscena } from "./modelos/ModeloEscena.js";
import { ControladorEscena } from "./controladores/ControladorEscena.js";
import { VistaEscena } from "./vistas/VistaEscena.js";
import { ModeloRelaciones } from "./modelos/ModeloRelaciones.js";
import { ControladorRelaciones } from "./controladores/ControladorRelaciones.js";
import { VistaRelaciones } from "./vistas/VistaRelaciones.js";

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

    // Guardar la partida con el botón del nav
    let guardando = false; // evita que un doble clic cree dos partidas
    document.getElementById("btnGuardar").addEventListener("click", async (e) => {
        e.preventDefault();
        if (guardando) return;
        guardando = true;
        const ok = await controlador.guardarPartida();
        guardando = false;
        alert(ok ? "Partida guardada" : "No se pudo guardar");
    });
}else if(document.body.classList.contains("vista-relaciones") ||
         document.body.classList.contains("vista-personaje")){
    // Lista de relaciones y ficha de personaje
    let modelo = new ModeloRelaciones();
    let controlador = new ControladorRelaciones(modelo, null);
    let vista = new VistaRelaciones(controlador);
    controlador.vista = vista;
    controlador.obtenerDatos();
}
