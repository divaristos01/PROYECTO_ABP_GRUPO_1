import { ControladorEscena } from "../controladores/ControladorEscena.js";

// Relativa a php/index.php, que es quien carga la vista
const RUTA_IMG = "../img/";
const MOMENTOS_FONDO = ["manana", "tarde", "noche"];
// Si los fondos se pasan a PNG, solo hay que cambiar esto
const EXT_FONDO = ".png";

export class VistaEscena {
    controlador;
    escena;
    dialogoActual;

    constructor() {
        this.escena = document.getElementById("escena");
        this.dialogoActual = null;

        this.controlador = new ControladorEscena(this);
        this.controlador.obtenerDatos();
    }

    visualizarDatos() {
        this.visualizarTiempo();

        document.getElementById("btnRecoger")
            .addEventListener("click", () => this.recogerObjeto());

        document.getElementById("btnDar")
            .addEventListener("click", () => this.abrirDarObjeto());

        document.getElementById("btnMenu")
            .addEventListener("click", evento => {
                evento.preventDefault();
                this.abrirMenuPrincipal(evento.currentTarget.href);
            });

        [1, 2, 3].forEach(n => {
            document.getElementById("opcion" + n)
                .addEventListener("click", () => this.tomarDecisiones(n));
        });

        // Los diálogos sin opciones se pasan con un clic
        document.getElementById("respuesta").addEventListener("click", () => {
            if (this.dialogoActual && this.dialogoActual.sinOpciones) this.tomarDecisiones(null);
        });
    }

    visualizarTiempo() {
        const momento = this.controlador.obtenerMomento();
        const reloj = document.getElementById("reloj");

        if (momento.terminada) {
            reloj.textContent = "Fin de la semana";
            this.visualizarFin();
            return;
        }

        reloj.textContent = `Día ${momento.diaSemana} - ${momento.nombreTramo}`;
        this.visualizarEscenas();
        this.visualizarAvisoMision();
    }

    visualizarAvisoMision() {
        const aviso = document.getElementById("avisoMision");
        // No se dice con quién porque puede haber varios
        const { hechas, pendiente } = this.controlador.estadoMisionHoy();

        if (hechas > 0) {
            aviso.textContent = "✔ Misión de hoy completada";
        } else if (pendiente && this.controlador.esDeNoche()) {
            aviso.textContent = "Es de noche y no has completado ninguna misión... Deberías hablar con alguien.";
        } else if (pendiente) {
            aviso.textContent = "Misión de hoy pendiente. Deberías hablar con alguien...";
        } else {
            aviso.textContent = "No hay misiones disponibles hoy.";
        }
        // Solo urge de noche si no se ha hecho la misión
        const urgente = !!this.controlador.misionObligatoria();
        aviso.classList.toggle("hecha", !urgente);
        aviso.style.display = "";
    }

    repintarTrasAccion(diaAntes, textoAccion) {
        this.visualizarTiempo();
        const momento = this.controlador.obtenerMomento();
        if (momento.terminada) return; // visualizarFin ya ha puesto el texto
        let texto = "";
        if (textoAccion) {
            texto = textoAccion;
        }
        if (momento.diaSemana !== diaAntes) {
            if (texto !== "") {
                texto += "  ";
            }
            texto += `🌙 Cae la noche... Amanece el día ${momento.diaSemana}.`;
        }
        this.mostrarMensaje(texto);
    }

    recogerObjeto() {
        const diaAntes = this.controlador.obtenerMomento().diaSemana;
        const resultado = this.controlador.recogerObjeto();
        this.dialogoActual = null;
        this.mostrarOpciones([]);

        if (resultado && resultado.bloqueo) {
            this.mostrarMensaje("Es de noche y hoy todavía no has completado ninguna misión. " +
                "No puedes buscar objetos ahora... Deberías hablar con alguien.");
            return;
        }
        if (!resultado) {
            this.mostrarMensaje("Aquí no hay nada que buscar.");
            return;
        }

        let texto;
        if (resultado.objeto) {
            let descripcion = "";
            if (resultado.objeto.descripcion) {
                descripcion = resultado.objeto.descripcion;
            }
            texto = `¡Has encontrado: ${resultado.objeto.nombre}! ${descripcion}`;
        } else {
            texto = `Has buscado por todas partes, pero no has encontrado nada.`;
        }
        this.repintarTrasAccion(diaAntes, texto);
    }

    // Para no perder la partida sin querer
    abrirMenuPrincipal(destino) {
        const irAlMenu = () => { window.location.href = destino; };

        const guardarYSalir = this.crearOpcionDar("Guardar y salir", "Guarda la partida y vuelve al menú", null,
            async () => {
                const ok = await this.controlador.guardarPartida();
                if (ok) {
                    alert("Partida guardada");
                    irAlMenu();
                } else {
                    alert("No se pudo guardar la partida");
                }
            });
        const salirSinGuardar = this.crearOpcionDar("Salir sin guardar", "Perderás lo que no hayas guardado", null,
            irAlMenu);

        this.mostrarPanelDar("Menú principal", "¿Quieres guardar la partida antes de salir?",
            [guardarYSalir, salirSinGuardar], null);
    }

    // Si no hay a quién o qué dar, no se gasta nada
    abrirDarObjeto() {
        if (document.getElementById("panelDar").style.display !== "none") {
            this.cerrarPanelDar();
            return;
        }

        const { personajes } = this.controlador.obtenerEscenaActual();
        const objetos = this.controlador.obtenerObjetosJugador();
        this.dialogoActual = null;
        this.mostrarOpciones([]);

        if (personajes.length === 0) {
            this.mostrarMensaje("Aquí no hay nadie. No puedes usar ningún objeto.");
            return;
        }
        if (objetos.length === 0) {
            this.mostrarMensaje("No llevas ningún objeto. Recoge alguno primero.");
            return;
        }

        this.mostrarMensaje("");
        this.pasoElegirObjeto(objetos, personajes);
    }

    pasoElegirObjeto(objetos, personajes) {
        const tarjetas = objetos.map(objeto => {
            let titulo = objeto.nombre;
            if (objeto.cantidad > 1) {
                titulo = `${objeto.nombre} x${objeto.cantidad}`;
            }
            let imagen = null;
            if (objeto.sprite) imagen = RUTA_IMG + objeto.sprite;
            const tarjeta = this.crearOpcionDar(titulo, objeto.descripcion, imagen,
                () => this.pasoElegirPersonaje(objeto, objetos, personajes));
            // Los iconos son pixel art: no se recortan como las caras
            if (imagen) tarjeta.querySelector("img").className = "icono-objeto";
            return tarjeta;
        });
        this.mostrarPanelDar("Dar objeto", "¿Qué objeto quieres dar?", tarjetas, null);
    }

    pasoElegirPersonaje(objeto, objetos, personajes) {
        const tarjetas = personajes.map(personaje => this.crearOpcionDar(
            personaje.nombre, null, RUTA_IMG + personaje.sprite,
            () => this.darObjeto(objeto, personaje)
        ));
        this.mostrarPanelDar(`Dar ${objeto.nombre}`, "¿A quién se lo das?", tarjetas,
            () => this.pasoElegirObjeto(objetos, personajes));
    }

    darObjeto(objeto, personaje) {
        this.cerrarPanelDar();
        const resultado = this.controlador.darObjeto(objeto.idObjeto, personaje.idPersonaje);
        if (!resultado) {
            this.mostrarMensaje(`No puedes darle ${objeto.nombre} a ${personaje.nombre}.`);
            return;
        }

        let texto;
        if (resultado.leGusta) {
            texto = `Le das ${objeto.nombre} a ${personaje.nombre}. ¡Le encanta!`;
        } else {
            texto = `Le das ${objeto.nombre} a ${personaje.nombre}. No le gusta nada...`;
        }
        this.mostrarCambiosRelacion(resultado.cambios);

        // Puede morir por el disgusto
        if (resultado.cambios.some(c => c.muere)) this.visualizarEscenas();
        this.mostrarMensaje(texto);
    }

    crearOpcionDar(titulo, detalle, imagen, accion) {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "opcion-dar";

        if (imagen) {
            const img = document.createElement("img");
            img.src = imagen;
            img.alt = "";
            boton.appendChild(img);
        }
        const textos = document.createElement("span");
        textos.className = "textos-dar";
        const nombre = document.createElement("strong");
        nombre.textContent = titulo;
        textos.appendChild(nombre);
        if (detalle) {
            const texto = document.createElement("small");
            texto.textContent = detalle;
            textos.appendChild(texto);
        }
        boton.appendChild(textos);

        boton.addEventListener("click", accion);
        return boton;
    }

    mostrarPanelDar(titulo, pregunta, tarjetas, volver) {
        const panel = document.getElementById("panelDar");

        const ventana = document.createElement("div");
        ventana.id = "tarjetaDar";
        ventana.setAttribute("role", "dialog");
        ventana.setAttribute("aria-label", titulo);

        const h2 = document.createElement("h2");
        h2.textContent = titulo;
        const p = document.createElement("p");
        p.textContent = pregunta;

        const lista = document.createElement("div");
        lista.id = "opcionesDar";
        lista.append(...tarjetas);

        const acciones = document.createElement("div");
        acciones.id = "accionesDar";
        if (volver) {
            const btnVolver = document.createElement("button");
            btnVolver.type = "button";
            btnVolver.textContent = "◀ Volver";
            btnVolver.addEventListener("click", volver);
            acciones.appendChild(btnVolver);
        }
        const btnCancelar = document.createElement("button");
        btnCancelar.type = "button";
        btnCancelar.textContent = "Cancelar";
        btnCancelar.addEventListener("click", () => this.cerrarPanelDar());
        acciones.appendChild(btnCancelar);

        ventana.append(h2, p, lista, acciones);
        panel.replaceChildren(ventana);
        panel.style.display = "";
        // Para que el panel no tape a los personajes
        this.escena.classList.add("dando-objeto");

        document.onkeydown = evento => { if (evento.key === "Escape") this.cerrarPanelDar(); };
        if (tarjetas.length > 0) {
            tarjetas[0].focus();
        }
    }

    cerrarPanelDar() {
        const panel = document.getElementById("panelDar");
        panel.replaceChildren();
        panel.style.display = "none";
        this.escena.classList.remove("dando-objeto");
        document.onkeydown = null;
    }

    visualizarFin() {
        document.getElementById("personajesEscena").replaceChildren();
        this.dialogoActual = null;
        this.mostrarOpciones([]);

        let final = this.controlador.obtenerFinal();
        document.getElementById("reloj").textContent = final.nombre;
        this.mostrarMensaje(final.texto);
        const respuesta = document.getElementById("respuesta");

        if (final.cita) {
            const cita = document.createElement("p");
            cita.id = "citaFinal";
            cita.textContent = `«${final.cita.mensaje}» — ${final.cita.personaje}`;
            respuesta.prepend(cita);
        }

        const lista = document.createElement("ul");
        lista.id = "epilogo";
        final.epilogo.forEach(p => {
            const li = document.createElement("li");
            if (p.vivo) {
                li.textContent = `♥ ${p.relacion} · ${p.texto}`;
            } else {
                li.className = "muerto";
                li.textContent = `💀 · ${p.texto}`;
            }
            lista.appendChild(li);
        });
        respuesta.appendChild(lista);
        respuesta.classList.add("con-epilogo");
        document.getElementById("btnRecoger").disabled = true;
        document.getElementById("btnDar").disabled = true;
        document.getElementById("avisoMision").style.display = "none";
        this.cerrarPanelDar();
    }

    visualizarEscenas() {
        const { lugar, personajes } = this.controlador.obtenerEscenaActual();
        const tramo = this.controlador.obtenerMomento().tramo;

        // Cada lugar tiene un fondo para cada tramo del día
        const nombreLugar = lugar.imagen.split(".")[0];
        const fondo = RUTA_IMG + "fondos/" + nombreLugar + "_" + MOMENTOS_FONDO[tramo - 1] + EXT_FONDO;

        // Una imagen recién activada puede no tener aún sus versiones del día
        const prueba = new Image();
        prueba.addEventListener("load", () => {
            this.escena.style.backgroundImage = `url("${fondo}")`;
        });
        prueba.addEventListener("error", () => {
            this.escena.style.backgroundImage = `url("${RUTA_IMG}${lugar.imagen}")`;
        });
        prueba.src = fondo;

        const sprites = personajes.map(p => {
            const img = document.createElement("img");
            img.src = RUTA_IMG + p.sprite;
            img.alt = p.nombre;
            img.id = "sprite-" + p.idPersonaje;
            img.tabIndex = 0;
            img.setAttribute("role", "button");
            img.setAttribute("aria-label", `Hablar con ${p.nombre}`);

            img.addEventListener("click", evento => {
                evento.preventDefault();
                evento.stopPropagation();
                this.hablarCon(p.idPersonaje);
            });
            img.addEventListener("keydown", evento => {
                if (evento.key === "Enter" || evento.key === " ") {
                    evento.preventDefault();
                    this.hablarCon(p.idPersonaje);
                }
            });
            return img;
        });
        const contenedor = document.getElementById("personajesEscena");
        contenedor.replaceChildren(...sprites);
        // Así caben varios personajes a la vez
        contenedor.classList.toggle("grupo", sprites.length > 1);
        // La lista de Dar objeto no vale en otro lugar
        this.cerrarPanelDar();

        this.dialogoActual = null;
        this.mostrarMensaje("");
        this.mostrarOpciones([]);
    }

    hablarCon(idPersonaje) {
        const actual = this.dialogoActual;
        if (actual && actual.sinOpciones && actual.idPersonaje == idPersonaje) {
            this.tomarDecisiones(null);
        } else {
            this.visualizarDialogos(idPersonaje);
        }
    }

    visualizarDialogos(idPersonaje) {
        const dialogo = this.controlador.obtenerDialogo(idPersonaje);

        if (!dialogo) {
            this.dialogoActual = null;
            const sprite = document.getElementById("sprite-" + idPersonaje);
            this.mostrarMensaje(`${sprite.alt} no tiene nada más que decirte por ahora.`);
            this.mostrarOpciones([]);
            return;
        }

        this.dialogoActual = {
            idPersonaje: dialogo.idPersonaje,
            num_dialogo: dialogo.num_dialogo,
            sinOpciones: dialogo.opciones.length === 0,
            charla: dialogo.charla === true
        };
        let texto = dialogo.mensaje;
        if (dialogo.charla) {
            texto += "  ▶ (clic para pasar el rato)";
        } else if (dialogo.opciones.length === 0) {
            texto += "  ▶ (clic para continuar)";
        }
        this.mostrarMensaje(texto);
        this.mostrarOpciones(dialogo.opciones);
    }

    tomarDecisiones(numOpcion) {
        if (!this.dialogoActual) return;

        // Evita registrar dos veces con un doble clic
        const { idPersonaje, num_dialogo, sinOpciones, charla } = this.dialogoActual;
        if (sinOpciones && numOpcion !== null) return;
        if (!sinOpciones && (numOpcion === null || numOpcion === undefined)) return;

        this.dialogoActual = null;

        // La charla no es una decisión
        if (charla) {
            const cambiosCharla = this.controlador.terminarCharla(idPersonaje);
            this.mostrarCambiosRelacion(cambiosCharla);
            this.mostrarMensaje("");
            return;
        }

        const diaAntes = this.controlador.obtenerMomento().diaSemana;
        const cambios = this.controlador.registrarDecision(idPersonaje, num_dialogo, numOpcion);
        this.mostrarCambiosRelacion(cambios);

        let texto = "";
        if (numOpcion !== null) {
            texto = "Misión completada.";
        }
        this.repintarTrasAccion(diaAntes, texto);
    }

    mostrarCambiosRelacion(cambios) {
        if (!cambios || cambios.length === 0) return;

        let contenedor = document.getElementById("avisos-relacion");
        if (!contenedor) {
            contenedor = document.createElement("div");
            contenedor.id = "avisos-relacion";
            this.escena.appendChild(contenedor);
        }

        cambios.forEach((cambio, i) => {
            let sube = cambio.valor > 0;

            let aviso = document.createElement("div");
            aviso.style.animationDelay = (i * 0.15) + "s";

            let texto = document.createElement("p");
            if (sube) {
                aviso.className = "aviso-relacion sube";
                texto.textContent = `♥ ${cambio.nombre} +${cambio.valor}`;
            } else {
                aviso.className = "aviso-relacion baja";
                texto.textContent = `💔 ${cambio.nombre} ${cambio.valor}`;
            }
            if (cambio.muere) texto.textContent += ` · 💀 ${cambio.nombre} ha muerto`;

            let barra = document.createElement("div");
            barra.className = "barra-relacion";
            let nivel = document.createElement("div");
            nivel.className = "nivel-relacion";
            // Empieza en el valor anterior para que se vea el cambio
            nivel.style.width = Math.min(100, Math.max(0, cambio.relacion - cambio.valor)) + "%";
            barra.appendChild(nivel);

            aviso.append(texto, barra);
            contenedor.appendChild(aviso);

            setTimeout(() => { nivel.style.width = cambio.relacion + "%"; }, 400 + i * 150);
            setTimeout(() => aviso.remove(), 6100 + i * 150);
        });
    }

    mostrarMensaje(texto) {
        const respuesta = document.getElementById("respuesta");
        respuesta.textContent = texto;
        if (texto) {
            respuesta.style.display = "";
        } else {
            respuesta.style.display = "none";
        }
    }

    mostrarOpciones(opciones) {
        [1, 2, 3].forEach(n => {
            const elemento = document.getElementById("opcion" + n);
            const opcion = opciones.find(o => o.idOpciones == n);
            if (opcion) {
                elemento.querySelector("p").textContent = opcion.contenido;
                elemento.style.display = "";
            } else {
                elemento.querySelector("p").textContent = "";
                elemento.style.display = "none";
            }
        });
    }
}
