import { leerSesion } from "../servicios/ServicioSesion.js";

export class ModeloRelaciones {
    datos;

    constructor() {
        this.datos = null;
    }

    async sacarDatos() {
        // La partida nueva aún no está en la base de datos
        this.datos = leerSesion();
        return this.datos;
    }

    obtenerGustos(idPersonaje) {
        if (!this.datos || !Array.isArray(this.datos.Gustos)) return [];
        return this.datos.Gustos
            .filter(g => g.idPersonaje == idPersonaje && g.gusto)
            .map(g => g.gusto);
    }

    obtenerPersonajes(idPartida) {
        if (!this.datos) return [];

        return this.datos.Personaje.map(personaje => {
            let estado = this.datos.personajePartidaLugar.find(
                p => p.idPartida == idPartida && p.idPersonaje == personaje.idPersonaje
            );
            let relacion = null;
            let vivo = null;
            if (estado) {
                relacion = Number(estado.relacion);
                // 1/0 de la base de datos o true/false de una partida nueva
                vivo = estado.vivo != 0;
            }
            return {
                idPersonaje: personaje.idPersonaje,
                nombre: personaje.nombre,
                sprite: personaje.sprite,
                relacion: relacion,
                vivo: vivo,
                gustos: this.obtenerGustos(personaje.idPersonaje)
            };
        });
    }

    obtenerPersonaje(idPartida, idPersonaje) {
        return this.obtenerPersonajes(idPartida).find(p => p.idPersonaje == idPersonaje);
    }
}
