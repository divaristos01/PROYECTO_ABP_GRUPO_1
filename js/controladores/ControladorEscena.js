// Ruta de la ventana de juego. Todo pasa por php/index.php
const RUTA_JUEGO = "index.php?controlador=CPartidas&metodo=mostrarVentanaJuego";

export class ControladorEscena {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista; // Inicialmente puede ser null o venir del app.js

        // Obtenemos de la URL si es una partida nueva
        // (index.php?controlador=CPartidas&metodo=mostrarVentanaJuego&nueva=1)
        // o el id de la partida a cargar (...&metodo=mostrarVentanaJuego&idPartida=1)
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
            history.replaceState(null, "", `${RUTA_JUEGO}&idPartida=${this.idPartida}`);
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
                    history.replaceState(null, "", `${RUTA_JUEGO}&idPartida=0`);
                } else if (this.cargar) {
                    // Si se recarga la página, que no se pierda lo jugado desde que se cargó
                    history.replaceState(null, "", `${RUTA_JUEGO}&idPartida=${this.idPartida}`);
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
        const decisionesAntes = this.modelo.datos.Decisiones?.length ?? 0;
        let cambios = this.modelo.registrarDecision(
            this.idPartida, idPersonaje, numDialogo, idOpciones
        );
        const registrada = (this.modelo.datos.Decisiones?.length ?? 0) > decisionesAntes;

        // Una opción válida consume UN TRAMO, nunca un día completo.
        // avanzarTramo() ya se encarga de pasar de noche a la mañana siguiente
        // cuando corresponda, y también actualiza las ubicaciones según rutina.json.
        // La noche del día 7 no se avanza: si no, la partida terminaría antes de
        // poder leer el diálogo del final.
        if (registrada && idOpciones !== null && idOpciones !== undefined) {
            const { diaSemana, tramo } = this.obtenerMomento();
            if (diaSemana < 7 || tramo < 3) {
                this.pasarTramo();
            }
        }

        // Comprobar el final después de registrar la decisión y avanzar el tramo.
        if (registrada && this.modelo.historiaTerminada(this.idPartida)) {
            this.modelo.actualizarPartida(this.idPartida, { terminada: true });
        }

        return cambios;
    }
}
