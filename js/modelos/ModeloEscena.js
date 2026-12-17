const CLAVE = "sevendays_datos";

// Control del tiempo: 7 días, cada uno con 3 tramos (Partida.diaSemana y Partida.tramos)
let NOMBRES_TRAMOS=["Mañana", "Tarde", "Noche"];
let ULTIMO_DIA=7;
let ULTIMO_TRAMO=3;

export class ModeloEscena {
    datos;

    constructor() {
        this.datos = null;
    }

    async sacarDatos(nueva) {
        // Partida nueva: empezamos de cero, sin lo guardado en la sesión
        if (nueva) {
            sessionStorage.removeItem(CLAVE);
        }

        // Si ya los teníamos guardados en la sesión, no volvemos a pedirlos
        let guardado = sessionStorage.getItem(CLAVE);
        if (guardado) {
            try {
                this.datos = JSON.parse(guardado);
                this.datos.Decisiones ??= [];
                return this.datos;
            } catch (e) {
                sessionStorage.removeItem(CLAVE);
            }
        }

        let url = "../index.php?controlador=CEscena&metodo=obtenerDatos";
        try {
            let respuesta = await fetch(url);
            if (!respuesta.ok) {
                throw new Error(`Error HTTP: ${respuesta.status}`);
            }
            let datos = await respuesta.json();

            // La rutina sigue saliendo del JSON
            let respuestaRutina = await fetch("../../js/datos/rutina.json");
            if (!respuestaRutina.ok) {
                throw new Error(`Error HTTP: ${respuestaRutina.status}`);
            }
            datos.Rutina = await respuestaRutina.json();

            // Los textos de cierre de cada final también salen de un JSON
            let respuestaFinales = await fetch("../../js/datos/finales.json");
            if (!respuestaFinales.ok) {
                throw new Error(`Error HTTP: ${respuestaFinales.status}`);
            }
            datos.Finales = await respuestaFinales.json();

            // Partida nueva: se crea solo en memoria con los valores por defecto
            // (idPartida 0 = todavía no está guardada en la base de datos)
            if (nueva) {
                let respuestaNueva = await fetch("../../js/datos/partidaNueva.json");
                if (!respuestaNueva.ok) {
                    throw new Error(`Error HTTP: ${respuestaNueva.status}`);
                }
                let inicial = await respuestaNueva.json();

                datos.Partida.push({
                    idPartida: 0,
                    tramos: inicial.tramos,
                    diaSemana: inicial.diaSemana,
                    ubicacion: inicial.ubicacion,
                    ramaHistoria: inicial.ramaHistoria
                });

                inicial.personajes.forEach(p => {
                    datos.personajePartidaLugar.push({ idPartida: 0, ...p });
                });
            }

            datos.Decisiones = [];
            this.datos = datos;
            this.guardar();
            console.log('Modelo: Datos recibidos.');

            return datos;

        } catch (error) {
            console.error("ERROR AL OBTENER DATOS", error);
        }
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

    // Día y tramo en el que está la partida
    obtenerMomento(idPartida) {
        const partida = this.obtenerPartida(idPartida);
        return {
            diaSemana: partida.diaSemana,
            tramo: partida.tramos,
            nombreTramo: NOMBRES_TRAMOS[partida.tramos - 1],
            terminada: partida.terminada === true
        };
    }

    // Pasa al siguiente tramo; tras la noche empieza la mañana del día siguiente
    avanzarTramo(idPartida) {
        const partida = this.obtenerPartida(idPartida);
        if (partida.terminada) return this.obtenerMomento(idPartida);

        if (partida.tramos < ULTIMO_TRAMO) {
            this.actualizarPartida(idPartida, { tramos: partida.tramos + 1 });
        } else {
            this.avanzarDia(idPartida);
        }
        return this.obtenerMomento(idPartida);
    }

    // Salta a la mañana del día siguiente; después del día 7 la partida termina
    avanzarDia(idPartida) {
        const partida = this.obtenerPartida(idPartida);
        if (partida.terminada) return this.obtenerMomento(idPartida);

        if (partida.diaSemana < ULTIMO_DIA) {
            this.actualizarPartida(idPartida, { diaSemana: partida.diaSemana + 1, tramos: 1 });
        } else {
            this.actualizarPartida(idPartida, { terminada: true });
        }
        return this.obtenerMomento(idPartida);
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
        let partida = this.obtenerPartida(idPartida);

        let presentes = this.datos.Personaje.filter(personaje => {
            let estado = this.datos.personajePartidaLugar.find(
                p => p.idPartida == idPartida && p.idPersonaje == personaje.idPersonaje
            );
            
            // 1. Comprobar que el personaje está vivo en esta partida
            if (!estado || estado.vivo == 0 || estado.vivo === false) return false;
            
            // 2. Obtener el lugar según su rutina para el día y tramo actuales
            let lugarRutina = this.obtenerLugarPersonaje(
                personaje.idPersonaje, partida.diaSemana, partida.tramos
            );
            
            // 3. Si no tiene rutina, usamos su lugar guardado como respaldo
            let lugarFinal = lugarRutina !== null ? lugarRutina : estado.idLugar;

            // 4. Solo aparece si está en el mismo lugar que el jugador
            return lugarFinal == partida.ubicacion;
        });

        // 5. Solo cabe un personaje en pantalla. Orden de prioridad:
        //    1º el que tiene un diálogo de ambiente (sin opciones): así, después
        //       de cada decisión, primero salen las reacciones de los demás
        //    2º el que tiene la decisión de la misión (diálogo con opciones)
        //    3º si ninguno tiene nada que decir, el primero
        let conAmbiente = presentes.find(p => {
            let dialogo = this.obtenerDialogoSiguiente(idPartida, p.idPersonaje);
            return dialogo && dialogo.opciones.length === 0;
        });
        let conDecision = presentes.find(
            p => this.obtenerDialogoSiguiente(idPartida, p.idPersonaje)
        );
        let elegido = conAmbiente ?? conDecision ?? presentes[0];

        return elegido ? [elegido] : [];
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

    // La historia termina cuando la misión actual no tiene ninguna decisión
    // (es un final) y ya se han leído todas sus frases
    historiaTerminada(idPartida) {
        let partida = this.obtenerPartida(idPartida);

        let dialogosMision = this.datos.MisionesDialogos
            .filter(md => md.idMision == partida.ramaHistoria);

        let tieneDecision = dialogosMision.some(md =>
            this.datos.Opciones.some(o =>
                o.idPersonaje == md.idPersonaje && o.num_dialogo == md.num_dialogo
            )
        );

        let quedanPorLeer = dialogosMision.some(md =>
            this.obtenerDialogoSiguiente(idPartida, md.idPersonaje)
        );

        return !tieneDecision && !quedanPorLeer;
    }

    // Nombre y texto de cierre del final al que ha llegado la partida
    obtenerFinal(idPartida) {
        let partida = this.obtenerPartida(idPartida);
        let mision = this.datos.Misiones.find(m => m.idMision == partida.ramaHistoria);
        let final = (this.datos.Finales ?? []).find(f => f.idMision == partida.ramaHistoria);
        return {
            nombre: mision && final ? mision.nombre : "Fin de la semana",
            texto: final ? final.texto : "Han pasado los siete días en la isla..."
        };
    }

    registrarDecision(idPartida, idPersonaje, numDialogo, idOpciones) {
        // 1. Guardamos que este diálogo ya se ha visto
        this.datos.Decisiones.push({
            idPartida, idPersonaje, num_dialogo: numDialogo, idOpciones
        });

        // 2. Si la opción elegida tiene una misión nueva, cambiamos de rama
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