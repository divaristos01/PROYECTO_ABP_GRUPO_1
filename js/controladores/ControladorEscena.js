export class ControladorEscena {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista; // Inicialmente puede ser null o venir del app.js

        // Obtenemos el id de la partida de la URL (ventanaJuego.html?idPartida=1)
        let urlParams = new URLSearchParams(window.location.search);
        this.idPartida = urlParams.get('idPartida') ?? 1;
    }

    async obtenerDatos() {
        try {
            console.log(`Controlador: Solicitando datos para la Partida ${this.idPartida}`);

            let datos = await this.modelo.sacarDatos();
            if (datos && datos.success) { // Verificamos success del PHP
                console.log('Controlador: Datos recibidos correctamente', datos);

                if (this.vista) {
                    this.vista.visualizarDatos();
                } else {
                    console.error("Controlador: La vista no está asignada todavía.");
                }
            } else {
                console.error("Controlador: PHP devolvió success: false o datos vacíos");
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
