export default class ControladorUsuario {

    constructor(modelo) {
        this.modelo = new modelo;
    }

    obtenerRespuesta() {
        return this.modelo.obtenerRespuesta();
    }

    procesarOpcion(num){
        return this.modelo.obtenerOpcion(num)
    }
}