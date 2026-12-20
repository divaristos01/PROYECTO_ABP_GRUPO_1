import { ModeloEscena } from "../modelos/ModeloEscena.js";

// Todo pasa por index.php
const RUTA_JUEGO = "index.php?controlador=CPartidas&metodo=mostrarVentanaJuego";

export class ControladorEscena {
    constructor(vista) {
        this.modelo = new ModeloEscena();
        this.vista = vista;

        let urlParams = new URLSearchParams(window.location.search);
        this.nueva = urlParams.get('nueva') == 1;
        // cargar=1: viene de la lista de partidas
        this.cargar = urlParams.get('cargar') == 1;
        // 0 = partida nueva sin guardar
        if (this.nueva) {
            this.idPartida = 0;
        } else {
            this.idPartida = urlParams.get('idPartida') || 1;
        }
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
                    // Para que al recargar no se cree otra partida
                    history.replaceState(null, "", `${RUTA_JUEGO}&idPartida=0`);
                } else if (this.cargar) {
                    // Para que al recargar no se pierda lo jugado
                    history.replaceState(null, "", `${RUTA_JUEGO}&idPartida=${this.idPartida}`);
                }

                // Por si se guardó estando ya en un final
                if (this.modelo.obtenerPartida(this.idPartida) && this.modelo.historiaTerminada(this.idPartida)) {
                    this.modelo.actualizarPartida(this.idPartida, { terminada: true });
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

    // Cada acción gasta un tramo
    pasarTramo() {
        this.modelo.avanzarTramo(this.idPartida);
        if (this.modelo.historiaTerminada(this.idPartida)) {
            this.modelo.actualizarPartida(this.idPartida, { terminada: true });
        }
        return this.obtenerMomento();
    }

    // Para el aviso de debajo del reloj
    estadoMisionHoy() {
        let hechas = 0;
        if (this.modelo.misionCompletadaHoy(this.idPartida)) {
            hechas = 1;
        }
        return {
            hechas: hechas,
            pendiente: this.modelo.obtenerMisionPendiente(this.idPartida)
        };
    }

    esDeNoche() {
        return this.obtenerMomento().tramo >= 3;
    }

    // Obliga a completar una misión al día
    misionObligatoria() {
        const { terminada } = this.obtenerMomento();
        if (terminada || !this.esDeNoche()) return null;
        if (this.modelo.misionCompletadaHoy(this.idPartida)) return null;
        return this.modelo.obtenerMisionPendiente(this.idPartida);
    }

    // Buscar gasta el tramo aunque no se encuentre nada
    recogerObjeto() {
        const bloqueo = this.misionObligatoria();
        if (bloqueo) return { bloqueo };

        const resultado = this.modelo.recogerObjeto(this.idPartida);
        if (resultado) this.pasarTramo();
        return resultado;
    }

    obtenerObjetosJugador() {
        return this.modelo.obtenerObjetosJugador(this.idPartida);
    }

    darObjeto(idObjeto, idPersonaje) {
        return this.modelo.darObjeto(this.idPartida, idObjeto, idPersonaje);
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
        const dialogo = this.modelo.obtenerDialogoSiguiente(this.idPartida, idPersonaje);
        if (dialogo) {
            return dialogo;
        }
        return this.modelo.obtenerCharla(this.idPartida, idPersonaje);
    }

    // La charla no gasta tiempo
    terminarCharla(idPersonaje) {
        return this.modelo.subirRelacionCharla(this.idPartida, idPersonaje);
    }

    registrarDecision(idPersonaje, numDialogo, idOpciones) {
        const decisionesAntes = this.modelo.datos.Decisiones.length;
        let cambios = this.modelo.registrarDecision(
            this.idPartida, idPersonaje, numDialogo, idOpciones
        );
        const registrada = this.modelo.datos.Decisiones.length > decisionesAntes;

        // Solo elegir una opción gasta el tramo
        if (registrada && idOpciones !== null && idOpciones !== undefined) {
            this.pasarTramo();
        }

        // Por si con esta decisión se ha llegado a un final
        if (registrada && this.modelo.historiaTerminada(this.idPartida)) {
            this.modelo.actualizarPartida(this.idPartida, { terminada: true });
        }

        return cambios;
    }
}
