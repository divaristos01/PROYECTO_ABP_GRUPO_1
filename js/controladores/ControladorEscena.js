export default class ControladorUsuario {

    constructor() {
        this.modelo = new ModeloEscena();
    }

    obtenerRespuesta() {
        return this.modelo.obtenerRespuesta();
    }

    procesarOpcion(num){
        return this.modelo.obtenerOpcion(num);
    }
}