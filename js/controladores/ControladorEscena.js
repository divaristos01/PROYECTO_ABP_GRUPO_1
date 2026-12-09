import ModeloEscena from "../modelos/ModeloEscena.js";

export default class ControladorEscena {
    constructor() {
        this.modelo = new ModeloEscena();
    }

    obtenerRespuesta() {
        return this.modelo.obtenerRespuesta();
    }

    procesarOpcion(num){
        return this.modelo.obtenerOpcion(num);
    }
    
    getMision() {
        return this.modelo.getMision();
    }
}