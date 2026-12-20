import { ModeloRelaciones } from "../modelos/ModeloRelaciones.js";

export class ControladorRelaciones {
    constructor(vista) {
        this.modelo = new ModeloRelaciones();
        this.vista = vista;

        let urlParams = new URLSearchParams(window.location.search);
        this.idPartida = urlParams.get('idPartida') || 1;
        this.idPersonaje = urlParams.get('idPersonaje');
    }

    async obtenerDatos() {
        try {
            await this.modelo.sacarDatos();
            this.vista.visualizarDatos();
        } catch (error) {
            console.error("Controlador Error:", error);
        }
    }

    obtenerPersonajes() {
        return this.modelo.obtenerPersonajes(this.idPartida);
    }

    obtenerPersonaje() {
        return this.modelo.obtenerPersonaje(this.idPartida, this.idPersonaje);
    }
}
