import ServicioDatos from "../servicios/ServicioDatos.js";

const CLAVE = "sevendays_datos";

export default class ModeloEscena {
    servicio;
    datos;

    constructor() {
        this.servicio = new ServicioDatos();
        this.datos = null;
    }

    async cargarDatos() {
        const guardado = sessionStorage.getItem(CLAVE);
        if (guardado) {
            try {
                this.datos = JSON.parse(guardado);
                this.datos.Decisiones ??= [];
                return;
            } catch (e) {
                sessionStorage.removeItem(CLAVE);
            }
        }
        this.datos = await this.servicio.cargarDatos();
        this.datos.Decisiones = [];
        this.guardar();
    }

    guardar() {
        try {
            sessionStorage.setItem(CLAVE, JSON.stringify(this.datos));
        } catch (e) {
            console.error("No se pudo guardar en sessionStorage:", e);
        }
    }

    obtenerPartida(idPartida) {
        return this.datos.Partida.find(p => p.idPartida == idPartida);
    }

    actualizarPartida(idPartida, cambios) {
        Object.assign(this.obtenerPartida(idPartida), cambios);
        this.guardar();
    }

    obtenerLugarActual(idPartida) {
        const partida = this.obtenerPartida(idPartida);
        return this.datos.Lugar.find(l => l.idLugar == partida.ubicacion);
    }

    obtenerLugarPersonaje(idPersonaje, diaSemana, tramo) {
        const rutina = this.datos.Rutina.find(r => r.idPersonaje == idPersonaje);
        return rutina?.dias[diaSemana - 1]?.[tramo - 1] ?? null;
    }

        obtenerPersonajesEnLugar(idPartida) {
        const partida = this.obtenerPartida(idPartida);
        
        return this.datos.Personaje.filter(personaje => {
            const estado = this.datos.personajePartidaLugar.find(
                p => p.idPartida == idPartida && p.idPersonaje == personaje.idPersonaje
            );
            
            // 1. Comprobar que el personaje está vivo en esta partida
            if (!estado || estado.vivo == 0 || estado.vivo === false) return false;
            
            // 2. Obtener el lugar según su rutina para el día y tramo actuales
            const lugarRutina = this.obtenerLugarPersonaje(
                personaje.idPersonaje, partida.diaSemana, partida.tramos
            );
            
            // 3. Si no tiene rutina, usamos su lugar guardado como respaldo
            const lugarFinal = lugarRutina !== null ? lugarRutina : estado.idLugar;
            
            // 4. Solo aparece si está en el mismo lugar que el jugador
            return lugarFinal == partida.ubicacion;
        });
    }

    obtenerDialogoSiguiente(idPartida, idPersonaje) {
        // 1. Obtenemos la partida (aquí está la ramaHistoria actual)
        const partida = this.obtenerPartida(idPartida);
        
        // 2. Buscamos si este personaje ya ha dicho este diálogo
        const hecho = numDialogo => this.datos.Decisiones.some(
            d => d.idPartida == idPartida &&
                 d.idPersonaje == idPersonaje &&
                 d.num_dialogo == numDialogo
        );

        // 3. Buscamos el siguiente diálogo EN LA MISIÓN ACTUAL
        const candidato = this.datos.MisionesDialogos
            .filter(md => md.idMision == partida.ramaHistoria && 
                          md.idPersonaje == idPersonaje &&
                          !hecho(md.num_dialogo))
            .sort((a, b) => a.num_dialogo - b.num_dialogo)[0];
            
        if (!candidato) return null;

        // 4. Sacamos los datos del diálogo
        const dialogo = this.datos.Dialogos.find(
            d => d.idPersonaje == idPersonaje && d.num_dialogo == candidato.num_dialogo
        );
        if (!dialogo) return null;

        // 5. Sacamos sus opciones
        const opciones = this.datos.Opciones
            .filter(o => o.idPersonaje == idPersonaje && o.num_dialogo == dialogo.num_dialogo)
            .sort((a, b) => a.idOpciones - b.idOpciones);

        return { ...dialogo, opciones };
    }

    registrarDecision(idPartida, idPersonaje, numDialogo, idOpciones) {
        // 1. Guardamos que este diálogo ya se ha visto
        this.datos.Decisiones.push({
            idPartida, idPersonaje, num_dialogo: numDialogo, idOpciones
        });

        // 2. Si la opción elegida tiene una misión nueva, ¡cambiamos de rama!
        if (idOpciones) {
            const opcionElegida = this.datos.Opciones.find(
                o => o.idPersonaje == idPersonaje && 
                     o.num_dialogo == numDialogo && 
                     o.idOpciones == idOpciones
            );
            
            if (opcionElegida && opcionElegida.cambiarMision) {
                this.actualizarPartida(idPartida, { ramaHistoria: opcionElegida.cambiarMision });
            }
        }

        // 3. Guardamos todo en la sesión
        this.guardar();
    }
}