import { ModeloMisiones } from "../modelos/ModeloMisiones.js";

export class ControladorMisiones {
    constructor(vista) {
        this.modelo = new ModeloMisiones();
        this.vista = vista;

        const urlParams = new URLSearchParams(window.location.search);
        this.idPartida = urlParams.get("idPartida") || 1;
    }

    async obtenerDatos() {
        try {
            // Sin limpiar la sesión para no perder la partida en curso
            await this.modelo.sacarDatos(false, false);
            if (!this.modelo.obtenerPartida(this.idPartida)) {
                this.vista.visualizarSinPartida();
                return;
            }
            this.vista.visualizarDatos();
        } catch (error) {
            console.error("Controlador Misiones:", error);
        }
    }

    obtenerRama() {
        return this.modelo.obtenerRama(this.idPartida);
    }

    obtenerPendientes() {
        return this.modelo.obtenerPendientes(this.idPartida);
    }

    obtenerCompletadas() {
        return this.modelo.obtenerCompletadas(this.idPartida);
    }
}
