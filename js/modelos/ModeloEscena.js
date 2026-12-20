import { CLAVE_SESION as CLAVE } from "../servicios/ServicioSesion.js";

// 1 si hoy ya se ha completado una misión (hace falta para pasar de día)
const CLAVE_MISION_DIA = "sevendays_misionDia";

let NOMBRES_TRAMOS=["Mañana", "Tarde", "Noche"];
let ULTIMO_DIA=7;
let ULTIMO_TRAMO=3;

// Al azar para que no sea siempre igual
const CAMBIO_MIN = 10;
const CAMBIO_MAX = 30;

const CHARLA_MIN = 15;
const CHARLA_MAX = 25;

// Una por tramo
const DECISIONES_DIA = 3;

const REGALO_MIN = 25;
const REGALO_MAX = 40;

// Todo lo que no está en la base de datos
const RUTA_API = "../js/datos/api.json";
const TABLAS_API = ["Gustos", "Finales", "FinalesRequisitos", "Epilogos",
                    "DialogosTramo", "Relaciones", "ObjetosLugar", "Rutina"];

export class ModeloEscena {
    datos;

    constructor() {
        this.datos = null;
    }

    async leerAPI() {
        if (!this.api) {
            // Para no usar una copia vieja del navegador
            const respuesta = await fetch(RUTA_API, { cache: "no-cache" });
            if (!respuesta.ok) throw new Error(`Error HTTP api.json: ${respuesta.status}`);
            this.api = await respuesta.json();
        }
        return this.api;
    }

    async cargarTablasJSON() {
        const api = await this.leerAPI();
        const resultado = {};
        TABLAS_API.forEach(tabla => {
            if (Array.isArray(api[tabla])) {
                resultado[tabla] = api[tabla];
            } else {
                resultado[tabla] = [];
            }
        });
        return resultado;
    }

    // Así no hay que comprobar si existen cada vez
    prepararTablas() {
        const tablas = ["Partida", "personajePartidaLugar", "PartidaObjeto", "Decisiones", "Charlas",
                        "Objeto", "Lugar", ...TABLAS_API];
        for (const tabla of tablas) {
            if (!Array.isArray(this.datos[tabla])) {
                this.datos[tabla] = [];
            }
        }
    }

    idPartidaDeLaURL(nueva) {
        if (nueva) {
            return 0;
        }
        const id = new URLSearchParams(window.location.search).get("idPartida");
        if (id === null) {
            return 1;
        }
        return id;
    }

    async guardarPartida(idPartida) {
        // Para guardar dónde están ahora y no dónde empezaron
        this.sincronizarUbicacionesPersonajes(idPartida);
        const cuerpo = {
            partida: this.obtenerPartida(idPartida),
            personajes: this.datos.personajePartidaLugar.filter(p => p.idPartida == idPartida),
            objetos: this.datos.PartidaObjeto.filter(o => o.idPartida == idPartida)
        };

        const respuesta = await fetch("./index.php?controlador=CPartidas&metodo=guardarPartida", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(cuerpo)
        });
        const resultado = await respuesta.json();
        if (!resultado.ok) throw new Error(resultado.error);

        // La base de datos le ha dado un id nuevo
        for (const lista of [this.datos.Partida, this.datos.personajePartidaLugar,
                             this.datos.PartidaObjeto, this.datos.Decisiones]) {
            lista.filter(f => f.idPartida == idPartida)
                 .forEach(f => f.idPartida = resultado.idPartida);
        }
        this.guardar();
        return resultado.idPartida;
    }

    async sacarDatos(limpiarSesion, nueva) {
        // Nueva o cargada: no vale lo que hubiera en la sesión
        if (limpiarSesion) {
            sessionStorage.removeItem(CLAVE);
            sessionStorage.setItem(CLAVE_MISION_DIA, "0");
        }

        // Para no pedirlos otra vez en cada página
        let guardado = sessionStorage.getItem(CLAVE);
        if (guardado) {
            try {
                this.datos = JSON.parse(guardado);
                // Por si la sesión es de una versión anterior
                if (this.tablasAntiguas()) {
                    await this.refrescarTablasFijas();
                }
                this.prepararTablas();
                const partidaSesion = this.obtenerPartida(this.idPartidaDeLaURL(nueva));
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

            Object.assign(datos, await this.cargarTablasJSON());

            // No va a la base de datos hasta que se pulsa Guardar
            if (nueva) {
                let inicial = (await this.leerAPI()).PartidaNueva;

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
            this.prepararTablas();
            // Para que no se queden en el lugar inicial
            this.sincronizarUbicacionesPersonajes(this.idPartidaDeLaURL(nueva));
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
        if (Object.hasOwn(cambios, "diaSemana") || Object.hasOwn(cambios, "tramos")) {
            this.sincronizarUbicacionesPersonajes(idPartida, false);
        }
        this.guardar();
    }

    obtenerMomento(idPartida) {
        const partida = this.obtenerPartida(idPartida);
        return {
            diaSemana: partida.diaSemana,
            tramo: partida.tramos,
            nombreTramo: NOMBRES_TRAMOS[partida.tramos - 1],
            terminada: partida.terminada === true
        };
    }

    // Si no existe la variable, se calcula con las decisiones de hoy
    misionCompletadaHoy(idPartida) {
        let valor = sessionStorage.getItem(CLAVE_MISION_DIA);
        if (valor === null) {
            if (this.decisionesHoy(idPartida) > 0) {
                valor = "1";
            } else {
                valor = "0";
            }
            sessionStorage.setItem(CLAVE_MISION_DIA, valor);
        }
        return valor === "1";
    }

    marcarMisionDia(completada) {
        if (completada) {
            sessionStorage.setItem(CLAVE_MISION_DIA, "1");
        } else {
            sessionStorage.setItem(CLAVE_MISION_DIA, "0");
        }
    }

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

    // No se pasa de día sin una misión, salvo que no quede ninguna
    avanzarDia(idPartida) {
        const partida = this.obtenerPartida(idPartida);
        if (partida.terminada) return this.obtenerMomento(idPartida);
        if (!this.misionCompletadaHoy(idPartida) && this.obtenerMisionPendiente(idPartida)) {
            return this.obtenerMomento(idPartida);
        }

        if (partida.diaSemana < ULTIMO_DIA) {
            this.actualizarPartida(idPartida, { diaSemana: partida.diaSemana + 1, tramos: 1 });
            this.marcarMisionDia(false);
        } else {
            this.actualizarPartida(idPartida, { terminada: true });
        }
        return this.obtenerMomento(idPartida);
    }

    obtenerLugarActual(idPartida) {
        const partida = this.obtenerPartida(idPartida);
        return this.datos.Lugar.find(l => l.idLugar == partida.ubicacion);
    }

    tablasAntiguas() {
        return TABLAS_API.some(tabla => !Array.isArray(this.datos[tabla]));
    }

    async refrescarTablasFijas() {
        Object.assign(this.datos, await this.cargarTablasJSON());
        this.guardar();
    }

    // Para que digan algo cuando ya no tienen misiones
    obtenerCharla(idPartida, idPersonaje) {
        const partida = this.obtenerPartida(idPartida);
        if (!partida || partida.terminada) return null;
        if (this.charlaHecha(idPartida, idPersonaje)) return null;

        const etapa = Math.min(7, Number(partida.diaSemana));
        const fila = this.datos.DialogosTramo.find(d =>
            d.idPersonaje == idPersonaje && d.etapa == etapa && d.tramo == partida.tramos
        );
        if (!fila || !fila.mensaje) return null;
        const mensaje = fila.mensaje;

        return {
            idPersonaje: Number(idPersonaje),
            num_dialogo: null,
            mensaje,
            opciones: [],
            charla: true
        };
    }

    charlaHecha(idPartida, idPersonaje) {
        const partida = this.obtenerPartida(idPartida);
        return this.datos.Charlas.some(c =>
            c.idPartida == idPartida && c.idPersonaje == idPersonaje &&
            c.dia == partida.diaSemana && c.tramo == partida.tramos
        );
    }

    // Cada objeto tiene su porcentaje en ObjetosLugar y se tira del 1 al 100
    recogerObjeto(idPartida) {
        const partida = this.obtenerPartida(idPartida);
        if (!partida) return null;

        let ubicacion = partida.ubicacion;
        try {
            const sesion = JSON.parse(sessionStorage.getItem(CLAVE));
            if (sesion && Array.isArray(sesion.Partida)) {
                const partidaSesion = sesion.Partida.find(p => p.idPartida == idPartida);
                if (partidaSesion) ubicacion = partidaSesion.ubicacion;
            }
        } catch (e) { /* si falla, nos quedamos con el de memoria */ }

        const delLugar = this.datos.ObjetosLugar.filter(o => o.idLugar == ubicacion)
            .map(o => ({ ...this.datos.Objeto.find(x => x.idObjeto == o.idObjeto), ...o }))
            .filter(o => o.nombre)
            .sort((a, b) => a.idObjeto - b.idObjeto);
        if (delLugar.length === 0) return null;

        const tirada = 1 + Math.floor(Math.random() * 100);
        let hasta = 0;
        let objeto = null;
        for (const o of delLugar) {
            hasta += Number(o.probabilidad) || 0;
            if (tirada <= hasta) { objeto = o; break; }
        }

        if (objeto) {
            const entrada = this.datos.PartidaObjeto.find(
                po => po.idPartida == idPartida && po.idObjeto == objeto.idObjeto
            );
            if (entrada && entrada.estado == 1) {
                entrada.cantidad = this.cantidadDe(entrada) + 1;
            } else if (entrada) {
                entrada.cantidad = 1;
                entrada.estado = 1;
            } else {
                this.datos.PartidaObjeto.push({
                    idPartida, idObjeto: Number(objeto.idObjeto), estado: 1, cantidad: 1
                });
            }
        }
        this.guardar();
        return { objeto };
    }

    // La base de datos no guarda la cantidad
    cantidadDe(entrada) {
        if (entrada.cantidad === undefined || entrada.cantidad === null) {
            return 1;
        }
        return Number(entrada.cantidad);
    }

    obtenerObjetosJugador(idPartida) {
        return this.datos.PartidaObjeto
            .filter(po => po.idPartida == idPartida && po.estado == 1)
            .map(po => {
                let objeto = this.datos.Objeto.find(o => o.idObjeto == po.idObjeto);
                if (!objeto) {
                    objeto = { idObjeto: po.idObjeto, nombre: `Objeto ${po.idObjeto}`, descripcion: "" };
                }
                return { ...objeto, cantidad: this.cantidadDe(po) };
            });
    }

    // Sin tildes ni mayúsculas para que coincidan los nombres
    leGusta(idPersonaje, nombreObjeto) {
        const normalizar = texto => String(texto).normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
        return this.datos.Gustos.some(g =>
            g.idPersonaje == idPersonaje && normalizar(g.gusto) === normalizar(nombreObjeto)
        );
    }

    // Un objeto dado se puede volver a encontrar buscando
    darObjeto(idPartida, idObjeto, idPersonaje) {
        const entrada = this.datos.PartidaObjeto.find(
            po => po.idPartida == idPartida && po.idObjeto == idObjeto && po.estado == 1
        );
        const estado = this.datos.personajePartidaLugar.find(
            p => p.idPartida == idPartida && p.idPersonaje == idPersonaje
        );
        if (!entrada || !estado || estado.vivo == 0) return null;

        const objeto = this.datos.Objeto.find(o => o.idObjeto == idObjeto);
        let nombreObjeto = "";
        if (objeto) {
            nombreObjeto = objeto.nombre;
        }
        const gusta = this.leGusta(idPersonaje, nombreObjeto);

        let cambio = REGALO_MIN + Math.floor(Math.random() * (REGALO_MAX - REGALO_MIN + 1));
        if (!gusta) {
            cambio = -cambio;
        }
        const hecho = this.aplicarCambioRelacion(idPartida, idPersonaje, cambio);

        entrada.cantidad = this.cantidadDe(entrada) - 1;
        if (entrada.cantidad <= 0) {
            entrada.cantidad = 0;
            entrada.estado = 2;
        }
        this.guardar();

        const cambios = [];
        if (hecho) {
            cambios.push(hecho);
        }
        return { leGusta: gusta, cambios: cambios };
    }

    cambiarUbicacion(idPartida, idLugar) {
        const partida = this.obtenerPartida(idPartida);
        const existe = this.datos.Lugar.some(l => l.idLugar == idLugar);
        if (!partida || !existe) return false;

        partida.ubicacion = Number(idLugar);
        this.guardar();
        return true;
    }

    obtenerLugarPersonaje(idPersonaje, diaSemana, tramo) {
        const rutina = this.datos.Rutina.find(r => r.idPersonaje == idPersonaje);
        if (!rutina || !Array.isArray(rutina.dias)) return null;

        const dia = rutina.dias[Number(diaSemana) - 1];
        if (!Array.isArray(dia)) return null;

        const lugar = dia[Number(tramo) - 1];
        if (lugar === undefined || lugar === null || lugar === "") return null;
        return Number(lugar);
    }

    // Hace falta para guardar el lugar actual en la base de datos
    sincronizarUbicacionesPersonajes(idPartida, guardar = true) {
        const partida = this.obtenerPartida(idPartida);
        if (!partida || !Array.isArray(this.datos.personajePartidaLugar)) return;

        for (const estado of this.datos.personajePartidaLugar) {
            if (estado.idPartida != idPartida) continue;
            const lugarHorario = this.obtenerLugarPersonaje(
                estado.idPersonaje, partida.diaSemana, partida.tramos
            );
            if (lugarHorario === null) continue;
            const existeLugar = this.datos.Lugar.some(l => Number(l.idLugar) === lugarHorario);
            if (existeLugar) estado.idLugar = lugarHorario;
        }
        if (guardar) this.guardar();
    }

    personajesEnLugar(idPartida, idLugar) {
        let partida = this.obtenerPartida(idPartida);
        if (!partida) return [];
        this.sincronizarUbicacionesPersonajes(idPartida, false);

        return this.datos.Personaje.filter(personaje => {
            let estado = this.datos.personajePartidaLugar.find(
                p => p.idPartida == idPartida && p.idPersonaje == personaje.idPersonaje
            );

            if (!estado || estado.vivo == 0 || estado.vivo === false) return false;
            return estado.idLugar == idLugar;
        });
    }

    obtenerPersonajesEnLugar(idPartida) {
        const partida = this.obtenerPartida(idPartida);
        if (!partida) return [];

        return this.personajesEnLugar(idPartida, partida.ubicacion);
    }

    // Igual que están agrupadas en el SQL
    misionesDelDia(dia) {
        const d = Number(dia);
        if (d <= 1) return [1];
        const primera = 3 * (d - 1) - 1;
        return [primera, primera + 1, primera + 2];
    }

    decisionesHoy(idPartida) {
        const partida = this.obtenerPartida(idPartida);
        return this.datos.Decisiones.filter(d =>
            d.idPartida == idPartida && d.dia == partida.diaSemana &&
            d.idOpciones !== null && d.idOpciones !== undefined
        ).length;
    }

    tieneOpciones(idPersonaje, numDialogo) {
        return this.datos.Opciones.some(o => o.idPersonaje == idPersonaje && o.num_dialogo == numDialogo);
    }

    dialogoHecho(idPartida, idPersonaje, numDialogo) {
        return this.datos.Decisiones.some(d =>
            d.idPartida == idPartida && d.idPersonaje == idPersonaje && d.num_dialogo == numDialogo
        );
    }

    estaVivo(idPartida, idPersonaje) {
        const estado = this.datos.personajePartidaLugar.find(
            e => e.idPartida == idPartida && e.idPersonaje == idPersonaje
        );
        return !!estado && estado.vivo != 0;
    }

    esFinal(idMision) {
        return this.datos.Finales.some(f => f.idMision == idMision);
    }

    // Los finales son misiones: si se llega a una, se acaba
    enFinal(idPartida) {
        const partida = this.obtenerPartida(idPartida);
        return this.esFinal(partida.ramaHistoria);
    }

    // Si el personaje ha muerto, nadie toma sus decisiones
    decisionesPendientesHoy(idPartida) {
        const partida = this.obtenerPartida(idPartida);
        if (this.decisionesHoy(idPartida) >= DECISIONES_DIA) return [];
        const misiones = this.misionesDelDia(partida.diaSemana);
        return this.datos.MisionesDialogos.filter(md =>
            misiones.some(m => m == md.idMision) &&
            this.estaVivo(idPartida, md.idPersonaje) &&
            this.tieneOpciones(md.idPersonaje, md.num_dialogo) &&
            !this.dialogoHecho(idPartida, md.idPersonaje, md.num_dialogo)
        );
    }

    obtenerDialogoSiguiente(idPartida, idPersonaje) {
        const partida = this.obtenerPartida(idPartida);
        if (this.enFinal(idPartida)) return null;

        const pendientes = this.decisionesPendientesHoy(idPartida).sort((a, b) => a.num_dialogo - b.num_dialogo);
        const propia = pendientes.find(md => md.idPersonaje == idPersonaje);
        if (propia) return this.montarDialogo(propia);

        const misiones = this.misionesDelDia(partida.diaSemana);
        const ambiente = this.datos.MisionesDialogos
            .filter(md => misiones.some(m => m == md.idMision) && md.idPersonaje == idPersonaje &&
                          !this.tieneOpciones(md.idPersonaje, md.num_dialogo) &&
                          !this.dialogoHecho(idPartida, idPersonaje, md.num_dialogo))
            .sort((a, b) => a.num_dialogo - b.num_dialogo)[0];
        if (!ambiente) return null;
        return this.montarDialogo(ambiente);
    }

    montarDialogo(md) {
        const dialogo = this.datos.Dialogos.find(
            d => d.idPersonaje == md.idPersonaje && d.num_dialogo == md.num_dialogo
        );
        if (!dialogo) return null;
        const opciones = this.datos.Opciones
            .filter(o => o.idPersonaje == md.idPersonaje && o.num_dialogo == md.num_dialogo)
            .sort((a, b) => a.idOpciones - b.idOpciones);
        return { ...dialogo, opciones };
    }

    // Para el aviso de con quién hay que hablar
    obtenerMisionPendiente(idPartida) {
        this.sincronizarUbicacionesPersonajes(idPartida, false);

        for (const estado of this.datos.personajePartidaLugar) {
            if (estado.idPartida != idPartida || estado.vivo == 0) continue;
            const dialogo = this.obtenerDialogoSiguiente(idPartida, estado.idPersonaje);
            if (!dialogo || dialogo.opciones.length === 0) continue;

            return {
                personaje: this.datos.Personaje.find(p => p.idPersonaje == estado.idPersonaje),
                lugar: this.datos.Lugar.find(l => l.idLugar == estado.idLugar)
            };
        }
        return null;
    }

    historiaTerminada(idPartida) {
        return this.enFinal(idPartida);
    }

    cumpleFinal(idPartida, idMision) {
        const final = this.datos.Finales.find(f => f.idMision == idMision);
        if (!final) return true;

        const hanMuerto = this.datos.FinalesRequisitos
            .filter(r => r.idMision == idMision)
            .some(r => !this.estaVivo(idPartida, r.idPersonaje));
        if (hanMuerto) return false;

        const vivos = this.datos.personajePartidaLugar
            .filter(e => e.idPartida == idPartida && e.vivo != 0);
        let media = 0;
        if (vivos.length > 0) {
            let suma = 0;
            vivos.forEach(e => suma += Number(e.relacion));
            media = suma / vivos.length;
        }
        return media >= (Number(final.relacionMinima) || 0);
    }

    // Si no se cumple un final se pasa a su alternativo
    resolverFinal(idPartida, idMision) {
        let actual = Number(idMision);
        const vistos = new Set();
        while (!vistos.has(actual) && !this.cumpleFinal(idPartida, actual)) {
            vistos.add(actual);
            const final = this.datos.Finales.find(f => f.idMision == actual);
            if (!final || final.alternativo === null || final.alternativo === undefined) break;
            actual = Number(final.alternativo);
        }
        return actual;
    }

    obtenerEpilogo(idPartida) {
        return this.datos.personajePartidaLugar
            .filter(e => e.idPartida == idPartida)
            .sort((a, b) => a.idPersonaje - b.idPersonaje)
            .map(e => {
                const relacion = Number(e.relacion);

                let nivel;
                if (e.vivo == 0) {
                    nivel = 0;
                } else if (relacion < 40) {
                    nivel = 1;
                } else if (relacion < 70) {
                    nivel = 2;
                } else {
                    nivel = 3;
                }

                const fila = this.datos.Epilogos.find(
                    ep => ep.idPersonaje == e.idPersonaje && ep.nivel == nivel
                );
                let texto = "";
                if (fila) {
                    texto = fila.texto;
                }
                return {
                    nombre: this.nombrePersonaje(e.idPersonaje),
                    vivo: e.vivo != 0,
                    relacion,
                    texto
                };
            });
    }

    obtenerFinal(idPartida) {
        let partida = this.obtenerPartida(idPartida);
        let idFinal = this.resolverFinal(idPartida, partida.ramaHistoria);
        let mision = this.datos.Misiones.find(m => m.idMision == idFinal);
        let final = this.datos.Finales.find(f => f.idMision == idFinal);

        // Por si el final no está en api.json
        let nombre = "Fin de la semana";
        let texto = "Han pasado los siete días en la isla...";
        if (mision && final) {
            nombre = mision.nombre;
        }
        if (final) {
            texto = final.texto;
        }

        // Un muerto no puede decir su frase
        let cita = null;
        let md = this.datos.MisionesDialogos.find(m => m.idMision == idFinal);
        if (md && this.estaVivo(idPartida, md.idPersonaje)) {
            let dialogo = this.datos.Dialogos.find(
                d => d.idPersonaje == md.idPersonaje && d.num_dialogo == md.num_dialogo
            );
            if (dialogo) {
                cita = { personaje: this.nombrePersonaje(md.idPersonaje), mensaje: dialogo.mensaje };
            }
        }

        return {
            nombre,
            texto,
            cita,
            epilogo: this.obtenerEpilogo(idPartida)
        };
    }

    registrarDecision(idPartida, idPersonaje, numDialogo, idOpciones) {
        const partida = this.obtenerPartida(idPartida);
        if (!partida) return [];

        // Para que un clic repetido no rompa la historia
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
            if (!this.estaVivo(idPartida, idPersonaje)) return [];
        }

        const yaRegistrada = this.datos.Decisiones.some(d =>
            d.idPartida == idPartida &&
            d.idPersonaje == idPersonaje &&
            d.num_dialogo == numDialogo
        );
        if (yaRegistrada) return [];

        if (idOpciones === undefined) {
            idOpciones = null;
        }
        this.datos.Decisiones.push({
            idPartida, idPersonaje, num_dialogo: numDialogo,
            idOpciones: idOpciones,
            dia: partida.diaSemana
        });

        if (opcionElegida) this.marcarMisionDia(true);

        // Antes del final, porque pueden morir personajes
        let cambios = [];
        if (opcionElegida) {
            cambios = this.cambiarRelaciones(idPartida, idPersonaje, numDialogo, idOpciones);
        }

        if (opcionElegida && opcionElegida.cambiarMision) {
            let rama = Number(opcionElegida.cambiarMision);
            if (this.esFinal(rama)) rama = this.resolverFinal(idPartida, rama);
            this.actualizarPartida(idPartida, { ramaHistoria: rama });
        }

        this.guardar();
        return cambios;
    }

    cambiarRelaciones(idPartida, idPersonaje, numDialogo, idOpciones) {
        let filas = this.datos.Relaciones.filter(
            r => r.idPersonaje == idPersonaje &&
                 r.num_dialogo == numDialogo &&
                 r.idOpciones == idOpciones
        );

        let hechos = [];
        filas.forEach(fila => {
            if (!fila.valor) return;
            let azar = CAMBIO_MIN + Math.floor(Math.random() * (CAMBIO_MAX - CAMBIO_MIN + 1));
            let hecho = this.aplicarCambioRelacion(idPartida, fila.idAfectado, Math.sign(fila.valor) * azar);
            if (hecho) hechos.push(hecho);
        });
        this.guardar();
        return hechos;
    }

    subirRelacionCharla(idPartida, idPersonaje) {
        // Para que no se pueda repetir en este tramo
        const partida = this.obtenerPartida(idPartida);
        this.datos.Charlas.push({
            idPartida, idPersonaje: Number(idPersonaje),
            dia: partida.diaSemana, tramo: partida.tramos
        });

        let azar = CHARLA_MIN + Math.floor(Math.random() * (CHARLA_MAX - CHARLA_MIN + 1));
        let hecho = this.aplicarCambioRelacion(idPartida, idPersonaje, azar);
        this.guardar();

        const cambios = [];
        if (hecho) {
            cambios.push(hecho);
        }
        return cambios;
    }

    nombrePersonaje(idPersonaje) {
        const personaje = this.datos.Personaje.find(p => p.idPersonaje == idPersonaje);
        if (!personaje) return "";
        return personaje.nombre;
    }

    aplicarCambioRelacion(idPartida, idPersonaje, cantidad) {
        let estado = this.datos.personajePartidaLugar.find(
            p => p.idPartida == idPartida && p.idPersonaje == idPersonaje
        );
        if (!estado || estado.vivo == 0) return null;

        let anterior = Number(estado.relacion);
        let nuevo = Math.min(100, Math.max(0, anterior + cantidad));
        estado.relacion = nuevo;

        // Si ya estaba en el límite no se avisa
        let cambioReal = nuevo - anterior;
        if (cambioReal === 0) return null;

        let muere = nuevo === 0;
        if (muere) estado.vivo = 0;

        return {
            idPersonaje: Number(idPersonaje),
            nombre: this.nombrePersonaje(idPersonaje),
            valor: cambioReal,
            relacion: nuevo,
            muere
        };
    }
}
