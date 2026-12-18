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

    // Envía la partida al servidor para guardarla en la base de datos
    async guardarPartida(idPartida) {
        // Antes de guardar, las ubicaciones persistidas deben coincidir con
        // el día y tramo actuales del horario de cada personaje.
        this.sincronizarUbicacionesPersonajes(idPartida);
        const cuerpo = {
            partida: this.obtenerPartida(idPartida),
            personajes: this.datos.personajePartidaLugar.filter(p => p.idPartida == idPartida),
            objetos: (this.datos.PartidaObjeto ?? []).filter(o => o.idPartida == idPartida)
        };

        const respuesta = await fetch("./index.php?controlador=CPartidas&metodo=guardarPartida", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(cuerpo)
        });
        const resultado = await respuesta.json();
        if (!resultado.ok) throw new Error(resultado.error);

        // Si era nueva (0), ponemos el id que ha generado la base de datos
        for (const lista of [this.datos.Partida, this.datos.personajePartidaLugar,
                             this.datos.PartidaObjeto ?? [], this.datos.Decisiones]) {
            lista.filter(f => f.idPartida == idPartida)
                 .forEach(f => f.idPartida = resultado.idPartida);
        }
        this.guardar();
        return resultado.idPartida;
    }

    async sacarDatos(limpiarSesion, nueva) {
        // Partida nueva o cargada de la lista: no usamos lo guardado en la sesión
        if (limpiarSesion) {
            sessionStorage.removeItem(CLAVE);
        }

        // Si ya los teníamos guardados en la sesión, no volvemos a pedirlos
        let guardado = sessionStorage.getItem(CLAVE);
        if (guardado) {
            try {
                this.datos = JSON.parse(guardado);
                this.datos.Decisiones ??= [];
                this.datos.Relaciones ??= [];
                this.datos.PartidaObjeto ??= [];
                // Compatibilidad con sesiones antiguas que se guardaron antes
                // de cargar rutina.json.
                if (!Array.isArray(this.datos.Rutina)) {
                    const respuestaRutina = await fetch("../js/datos/rutina.json");
                    if (!respuestaRutina.ok) throw new Error(`Error HTTP rutina: ${respuestaRutina.status}`);
                    this.datos.Rutina = await respuestaRutina.json();
                }
                const partidaSesion = this.datos.Partida?.find(p => p.idPartida == (nueva ? 0 : (new URLSearchParams(window.location.search).get('idPartida') ?? 1)));
                if (partidaSesion) this.sincronizarUbicacionesPersonajes(partidaSesion.idPartida);
                return this.datos;
            } catch (e) {
                sessionStorage.removeItem(CLAVE);
            }
        }

        let url = "./index.php?controlador=CEscena&metodo=obtenerDatos";
        try {
            let respuesta = await fetch(url);
            if (!respuesta.ok) {
                throw new Error(`Error HTTP: ${respuesta.status}`);
            }
            let datos = await respuesta.json();

            // La rutina sigue saliendo del JSON
            let respuestaRutina = await fetch("../js/datos/rutina.json");
            if (!respuestaRutina.ok) {
                throw new Error(`Error HTTP: ${respuestaRutina.status}`);
            }
            datos.Rutina = await respuestaRutina.json();

            // Los textos de cierre de cada final también salen de un JSON
            let respuestaFinales = await fetch("../js/datos/finales.json");
            if (!respuestaFinales.ok) {
                throw new Error(`Error HTTP: ${respuestaFinales.status}`);
            }
            datos.Finales = await respuestaFinales.json();

            // Cuánto sube o baja la relación con cada personaje según la opción elegida
            let respuestaRelaciones = await fetch("../js/datos/relaciones.json");
            if (!respuestaRelaciones.ok) {
                throw new Error(`Error HTTP: ${respuestaRelaciones.status}`);
            }
            datos.Relaciones = await respuestaRelaciones.json();

            // Partida nueva: se crea solo en memoria con los valores por defecto
            // (idPartida 0 = todavía no está guardada en la base de datos)
            if (nueva) {
                let respuestaNueva = await fetch("../js/datos/partidaNueva.json");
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
            // Aplicar inmediatamente el horario del día/tramo en curso. Así
            // no se quedan las ubicaciones iniciales de partidaNueva.json.
            const idActual = nueva ? 0 : (new URLSearchParams(window.location.search).get('idPartida') ?? 1);
            this.sincronizarUbicacionesPersonajes(idActual);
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
        const partida = this.obtenerPartida(idPartida);
        if (!partida) return;
        Object.assign(partida, cambios);
        // Cada cambio de día/tramo recalcula las ubicaciones de TODOS.
        if (Object.hasOwn(cambios, "diaSemana") || Object.hasOwn(cambios, "tramos")) {
            this.sincronizarUbicacionesPersonajes(idPartida, false);
        }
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

    // Cambia el lugar donde está el jugador y lo guarda en sessionStorage.
    // VistaEscena pinta el fondo con la imagen de partida.ubicacion al volver a la escena.
    cambiarUbicacion(idPartida, idLugar) {
        const partida = this.obtenerPartida(idPartida);
        const existe = this.datos.Lugar.some(l => l.idLugar == idLugar);
        if (!partida || !existe) return false;

        partida.ubicacion = Number(idLugar);
        this.guardar();
        return true;
    }

    obtenerLugarPersonaje(idPersonaje, diaSemana, tramo) {
        const rutina = (this.datos.Rutina ?? []).find(r => r.idPersonaje == idPersonaje);
        const lugar = rutina?.dias?.[Number(diaSemana) - 1]?.[Number(tramo) - 1];
        return lugar === undefined || lugar === null || lugar === "" ? null : Number(lugar);
    }

    // Copia a personajePartidaLugar la ubicación que marca rutina.json para
    // el día y tramo actuales. Esto es importante: no basta con calcularla
    // al pintar, porque al guardar se enviaba el idLugar inicial a la BD.
    sincronizarUbicacionesPersonajes(idPartida, guardar = true) {
        const partida = this.obtenerPartida(idPartida);
        if (!partida || !Array.isArray(this.datos?.personajePartidaLugar)) return;

        for (const estado of this.datos.personajePartidaLugar) {
            if (estado.idPartida != idPartida) continue;
            const lugarHorario = this.obtenerLugarPersonaje(
                estado.idPersonaje, partida.diaSemana, partida.tramos
            );
            if (lugarHorario === null) continue;
            const existeLugar = (this.datos.Lugar ?? []).some(l => Number(l.idLugar) === lugarHorario);
            if (existeLugar) estado.idLugar = lugarHorario;
        }
        if (guardar) this.guardar();
    }

    // Personajes vivos que, según su rutina del día y tramo actuales, están en idLugar.
    // Lo usa la escena (lugar del jugador) y el mapa (todos los lugares).
    personajesEnLugar(idPartida, idLugar) {
        let partida = this.obtenerPartida(idPartida);
        if (!partida) return [];
        // Mantiene sincronizado también el dato persistente consultado por mapa,
        // escena y guardado, no solamente una ubicación calculada temporalmente.
        this.sincronizarUbicacionesPersonajes(idPartida, false);

        return this.datos.Personaje.filter(personaje => {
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

            // 4. Solo aparece si está en el lugar pedido
            return lugarFinal == idLugar;
        });
    }

    obtenerPersonajesEnLugar(idPartida) {
        const partida = this.obtenerPartida(idPartida);
        if (!partida) return [];

        // Devuelve TODOS los personajes vivos que coinciden con el lugar actual.
        // Antes se elegía solo uno cuando había 2 o 3 personajes, por eso
        // desaparecían sprites aunque estuvieran juntos en la misma escena.
        return this.personajesEnLugar(idPartida, partida.ubicacion);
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
        const partida = this.obtenerPartida(idPartida);
        if (!partida) return [];

        this.datos.Decisiones ??= [];

        // Si hay una opción, comprobamos que pertenece exactamente a este diálogo.
        // Así un clic repetido o una opción antigua no rompe la rama de historia.
        let opcionElegida = null;
        if (idOpciones !== null && idOpciones !== undefined) {
            opcionElegida = this.datos.Opciones.find(o =>
                o.idPersonaje == idPersonaje &&
                o.num_dialogo == numDialogo &&
                o.idOpciones == idOpciones
            );
            if (!opcionElegida) {
                console.error("Opción no encontrada", { idPersonaje, numDialogo, idOpciones });
                return [];
            }
        }

        // Evitar registrar dos veces el mismo diálogo.
        const yaRegistrada = this.datos.Decisiones.some(d =>
            d.idPartida == idPartida &&
            d.idPersonaje == idPersonaje &&
            d.num_dialogo == numDialogo
        );
        if (yaRegistrada) return [];

        this.datos.Decisiones.push({
            idPartida, idPersonaje, num_dialogo: numDialogo,
            idOpciones: idOpciones ?? null
        });

        // La opción puede cambiar la misión/rama de la historia.
        if (opcionElegida?.cambiarMision) {
            this.actualizarPartida(idPartida, {
                ramaHistoria: Number(opcionElegida.cambiarMision)
            });
        }

        // Aplicar cambios de relación de la opción elegida.
        let cambios = [];
        if (opcionElegida) {
            cambios = this.cambiarRelaciones(idPartida, idPersonaje, numDialogo, idOpciones);
        }

        this.guardar();
        return cambios;
    }

    // Suma a la relación de cada personaje lo que indica relaciones.json para
    // la opción elegida, sin bajar de 0 ni pasar de 100.
    // Devuelve los cambios hechos para que la vista pueda enseñarlos
    cambiarRelaciones(idPartida, idPersonaje, numDialogo, idOpciones) {
        let relacion = (this.datos.Relaciones ?? []).find(
            r => r.idPersonaje == idPersonaje &&
                 r.num_dialogo == numDialogo &&
                 r.idOpciones == idOpciones
        );
        if (!relacion) return [];

        let hechos = [];
        relacion.cambios.forEach(cambio => {
            let estado = this.datos.personajePartidaLugar.find(
                p => p.idPartida == idPartida && p.idPersonaje == cambio.idPersonaje
            );
            if (!estado) return;

            let nuevo = Math.min(100, Math.max(0, Number(estado.relacion) + cambio.valor));
            estado.relacion = nuevo;

            let personaje = this.datos.Personaje.find(p => p.idPersonaje == cambio.idPersonaje);
            hechos.push({
                idPersonaje: cambio.idPersonaje,
                nombre: personaje ? personaje.nombre : "",
                valor: cambio.valor,
                relacion: nuevo
            });
        });
        return hechos;
    }
}