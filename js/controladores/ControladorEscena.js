import ModeloEscena from "../modelos/ModeloEscena.js";

export default class ControladorEscena {
    constructor(idPartida) {
        this.modelo = new ModeloEscena();
        this.idPartida = idPartida;
    }

    cargarDatos() {
        return this.modelo.cargarDatos();
    }

    obtenerMomento() {
        return this.modelo.obtenerMomento(this.idPartida);
    }

    pasarTramo() {
        return this.modelo.avanzarTramo(this.idPartida);
    }

    pasarDia() {
        return this.modelo.avanzarDia(this.idPartida);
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

        // Elegir una opción gasta un tramo
        if (idOpciones) {
            this.pasarTramo();
        }
    }
}
