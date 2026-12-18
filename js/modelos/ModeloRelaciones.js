// Misma clave que usa ModeloEscena para guardar la partida en la sesión
const CLAVE = "sevendays_datos";

export class ModeloRelaciones {
    datos;
    gustos;

    constructor() {
        this.datos = null;
        this.gustos = [];
    }

    async sacarDatos() {
        // La relación sale de la partida guardada en la sesión
        // (la partida nueva todavía no está en la base de datos)
        let guardado = sessionStorage.getItem(CLAVE);
        if (guardado) {
            try {
                this.datos = JSON.parse(guardado);
            } catch (e) {
                this.datos = null;
            }
        }

        // Los gustos de cada personaje salen del JSON
        // (ruta relativa a php/index.php, que es quien carga la vista)
        try {
            let respuesta = await fetch("../js/datos/gustos.json");
            if (!respuesta.ok) {
                throw new Error(`Error HTTP: ${respuesta.status}`);
            }
            this.gustos = await respuesta.json();
        } catch (error) {
            console.error("ERROR AL OBTENER LOS GUSTOS", error);
        }

        return this.datos;
    }

    // Todos los personajes con su relación en la partida y sus gustos
    obtenerPersonajes(idPartida) {
        if (!this.datos) return [];

        return this.datos.Personaje.map(personaje => {
            let estado = this.datos.personajePartidaLugar.find(
                p => p.idPartida == idPartida && p.idPersonaje == personaje.idPersonaje
            );
            let gustos = this.gustos.find(g => g.idPersonaje == personaje.idPersonaje);

            return {
                idPersonaje: personaje.idPersonaje,
                nombre: personaje.nombre,
                sprite: personaje.sprite,
                relacion: estado ? Number(estado.relacion) : null,
                gustos: gustos ? gustos.gustos : []
            };
        });
    }

    obtenerPersonaje(idPartida, idPersonaje) {
        return this.obtenerPersonajes(idPartida).find(p => p.idPersonaje == idPersonaje);
    }
}
