export class ControladorEscena {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista; // Inicialmente puede ser null o venir del app.js

        // Obtenemos de la URL si es una partida nueva (ventanaJuego.html?nueva=1)
        // o el id de la partida a cargar (ventanaJuego.html?idPartida=1)
        let urlParams = new URLSearchParams(window.location.search);
        this.nueva = urlParams.get('nueva') == 1;
        // cargar=1: viene de la lista de partidas, hay que leerla de la base de datos
        this.cargar = urlParams.get('cargar') == 1;
        this.idPartida = this.nueva ? 0 : (urlParams.get('idPartida') ?? 1);
    }

    async guardarPartida() {
        try {
            this.idPartida = await this.modelo.guardarPartida(this.idPartida);
            this.nueva = false;
            history.replaceState(null, "", `?idPartida=${this.idPartida}`);
            return true;
        } catch (error) {
            console.error("No se pudo guardar la partida:", error);
            return false;
        }
    }

    async obtenerDatos() {
        try {
            console.log(`Controlador: Solicitando datos para la Partida ${this.idPartida}`);

            let datos = await this.modelo.sacarDatos(this.nueva || this.cargar, this.nueva);
            if (datos) {
                console.log('Controlador: Datos recibidos correctamente', datos);

                if (this.nueva) {
                    // Si se recarga la página, que siga en esta partida y no cree otra
                    history.replaceState(null, "", "?idPartida=0");
                } else if (this.cargar) {
                    // Si se recarga la página, que no se pierda lo jugado desde que se cargó
                    history.replaceState(null, "", `?idPartida=${this.idPartida}`);
                }

                if (this.vista) {
                    this.vista.visualizarDatos();
                } else {
                    console.error("Controlador: La vista no está asignada todavía.");
                }
            } else {
                console.error("Controlador: no se han recibido datos");
            }
        } catch (error) {
            console.error("Controlador Error:", error);
        }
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

    obtenerFinal() {
        return this.modelo.obtenerFinal(this.idPartida);
    }

    obtenerDialogo(idPersonaje) {
        return this.modelo.obtenerDialogoSiguiente(this.idPartida, idPersonaje);
    }

    registrarDecision(idPersonaje, numDialogo, idOpciones) {
        let cambios = this.modelo.registrarDecision(this.idPartida, idPersonaje, numDialogo, idOpciones);

        // Elegir una opción gasta el resto del día: se pasa a la mañana siguiente.
        // El último día (7) no se avanza, para que dé tiempo a ver el final.
        if (idOpciones) {
            let momento = this.obtenerMomento();
            if (momento.diaSemana < 7) {
                this.pasarDia();
            }
        }

        // Si ya se ha leído el final de la historia, la partida termina
        if (this.modelo.historiaTerminada(this.idPartida)) {
            this.modelo.actualizarPartida(this.idPartida, { terminada: true });
        }

        // Cambios de relación de esta opción, para que la vista los enseñe
        return cambios;
    }
}
