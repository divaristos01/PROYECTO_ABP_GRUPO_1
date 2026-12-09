import ModeloEscena from "../modelos/ModeloEscena.js";

export default class ControladorEscena {
    constructor() {
        this.modelo = new ModeloEscena();
    }

    obtenerRespuesta(idPersonaje) {
        return this.modelo.obtenerRespuesta(idPersonaje);
    }

    procesarOpcion(idPersonaje, num) {
        return this.modelo.obtenerOpcion(idPersonaje, num);
    }

    getMision() {
        return this.modelo.getMision();
    }
}