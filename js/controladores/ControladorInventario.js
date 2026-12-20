import { ModeloInventario } from "../modelos/ModeloInventario.js";

// Todo pasa por index.php
const RUTA_JUEGO = "index.php?controlador=CPartidas&metodo=mostrarVentanaJuego";

export class ControladorInventario {
    constructor(vista) {
        this.modelo = new ModeloInventario();
        this.vista = vista;

        let urlParams = new URLSearchParams(window.location.search);
        this.idPartida = urlParams.get('idPartida') || 1;
    }

    async obtenerDatos() {
        try {
            await this.modelo.sacarDatos();
            if (this.vista) {
                this.vista.visualizarDatos();
            } else {
                console.error("Controlador: La vista no está asignada todavía.");
            }
        } catch (error) {
            console.error("Controlador Error:", error);
        }
    }

    obtenerHuecos() {
        let huecos = this.modelo.obtenerObjetos(this.idPartida).slice(0, this.modelo.capacidad);
        while (huecos.length < this.modelo.capacidad) {
            huecos.push(null);
        }
        return huecos;
    }

    obtenerPlaceholders() {
        return {
            item: this.modelo.placeholderItem,
            personaje: this.modelo.placeholderPersonaje
        };
    }

    obtenerUrlVolver() {
        return `${RUTA_JUEGO}&idPartida=${this.idPartida}`;
    }
}
