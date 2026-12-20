import { ModeloEscena } from "./ModeloEscena.js";

// Extiende ModeloEscena para usar la misma partida de la sesión
export class ModeloMisiones extends ModeloEscena {

    nombreMision(idMision) {
        const mision = this.datos.Misiones.find(m => m.idMision == idMision);
        if (!mision) return `Misión ${idMision}`;
        return mision.nombre;
    }

    misionDeDialogo(idPersonaje, numDialogo) {
        const fila = this.datos.MisionesDialogos.find(
            md => md.idPersonaje == idPersonaje && md.num_dialogo == numDialogo
        );
        if (!fila) return null;
        return fila.idMision;
    }

    obtenerRama(idPartida) {
        const partida = this.obtenerPartida(idPartida);
        if (!partida) return null;
        return {
            dia: partida.diaSemana,
            rama: this.nombreMision(partida.ramaHistoria),
            terminada: partida.terminada === true
        };
    }

    obtenerPendientes(idPartida) {
        const partida = this.obtenerPartida(idPartida);
        if (!partida || partida.terminada || this.enFinal(idPartida)) return [];

        this.sincronizarUbicacionesPersonajes(idPartida, false);
        return this.decisionesPendientesHoy(idPartida)
            .sort((a, b) => a.num_dialogo - b.num_dialogo)
            .map(md => {
                const estado = this.datos.personajePartidaLugar.find(
                    e => e.idPartida == idPartida && e.idPersonaje == md.idPersonaje
                );
                let nombreLugar = "";
                if (estado) {
                    const lugar = this.datos.Lugar.find(l => l.idLugar == estado.idLugar);
                    if (lugar) nombreLugar = lugar.nombre;
                }
                return {
                    mision: this.nombreMision(md.idMision),
                    personaje: this.nombrePersonaje(md.idPersonaje),
                    lugar: nombreLugar
                };
            });
    }

    obtenerCompletadas(idPartida) {
        const completadas = this.datos.Decisiones
            .filter(d => d.idPartida == idPartida && d.idOpciones !== null && d.idOpciones !== undefined)
            .map(d => {
                const opcion = this.datos.Opciones.find(o =>
                    o.idPersonaje == d.idPersonaje && o.num_dialogo == d.num_dialogo && o.idOpciones == d.idOpciones
                );
                let eleccion = "";
                if (opcion) {
                    eleccion = opcion.contenido;
                }
                return {
                    mision: this.nombreMision(this.misionDeDialogo(d.idPersonaje, d.num_dialogo)),
                    dia: d.dia,
                    personaje: this.nombrePersonaje(d.idPersonaje),
                    eleccion: eleccion
                };
            });

        const partida = this.obtenerPartida(idPartida);
        if (partida && (partida.terminada || this.enFinal(idPartida))) {
            completadas.push({
                mision: this.nombreMision(partida.ramaHistoria),
                dia: partida.diaSemana,
                personaje: "",
                eleccion: "Final de la historia"
            });
        }
        return completadas;
    }
}
