import ModeloEscena from "../modelos/ModeloEscena.js";

export default class ControladorEscena {
    constructor(idPartida) {
        this.modelo = new ModeloEscena();
        this.idPartida = idPartida;
    }

    cargarDatos() {
        return this.modelo.cargarDatos();
    }

    obtenerEscenaActual() {
        return {
            lugar: this.modelo.obtenerLugarActual(this.idPartida),
            personajes: this.modelo.obtenerPersonajesEnLugar(this.idPartida)
        };
    }

    obtenerDialogo(idPersonaje) {
        return this.modelo.obtenerDialogoSiguiente(this.idPartida, idPersonaje);
    }

    registrarDecision(idPersonaje, numDialogo, idOpciones) {
        this.modelo.registrarDecision(this.idPartida, idPersonaje, numDialogo, idOpciones);
    }
}
