// Ruta de las imágenes, relativa a la página (php/index.php, que incluye vistas/ventanaJuego.php)
const RUTA_IMG = "../img/";

export class VistaEscena {
    controlador;
    escena;
    dialogoActual;

    constructor(controlador) {
        this.controlador = controlador;
        this.escena = document.getElementById("escena");
        this.dialogoActual = null;
    }

    // La llama el controlador cuando ya tiene los datos
    visualizarDatos() {
        this.visualizarTiempo();

        // botones de tiempo: pasar al siguiente tramo / saltar a mañana
        document.getElementById("btnTramo")
            .addEventListener("click", () => this.avanzarTiempo("tramo"));
        document.getElementById("btnDia")
            .addEventListener("click", evento => {
                evento.preventDefault();
                this.avanzarTiempo("dia");
            });

        // Cualquier personaje visible puede iniciar su propio diálogo.
        // Si se pulsa a otro mientras uno habla, se cambia de interlocutor.
        const contenedorPersonajes = document.querySelector(".personaje");
        contenedorPersonajes.addEventListener("click", evento => {
            const sprite = evento.target.closest("img[data-id-personaje]");
            if (!sprite || !contenedorPersonajes.contains(sprite)) return;
            evento.preventDefault();
            evento.stopPropagation();
            this.hablarCon(sprite.dataset.idPersonaje);
        });

        // Botones "Hablar con": uno por cada personaje que está en el lugar
        document.getElementById("hablar").addEventListener("click", evento => {
            const boton = evento.target.closest("button[data-id-personaje]");
            if (boton) this.hablarCon(boton.dataset.idPersonaje);
        });

        // clic en una opción: toma la decisión
        [1, 2, 3].forEach(n => {
            document.getElementById("opcion" + n)
                .addEventListener("click", () => this.tomarDecisiones(n));
        });

        // si el diálogo no tiene opciones, se continúa haciendo clic en el mensaje
        document.getElementById("respuesta").addEventListener("click", () => {
            if (this.dialogoActual && this.dialogoActual.sinOpciones) this.tomarDecisiones(null);
        });
    }

    // Pinta el reloj ("Día 3 - Tarde") y, si la partida sigue, la escena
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
    }

    // Avanza el tiempo y vuelve a pintar (los personajes cambian según su rutina)
    avanzarTiempo(tipo) {
        if (tipo === "dia") {
            this.controlador.pasarDia();
        } else {
            this.controlador.pasarTramo();
        }
        this.visualizarTiempo();
    }

    // Pantalla de fin de partida: sin personajes ni diálogos y con el tiempo bloqueado
    visualizarFin() {
        document.querySelector(".personaje").replaceChildren();
        this.mostrarBotonesHablar([]);
        this.dialogoActual = null;
        this.mostrarOpciones([]);

        // Nombre y texto de cierre según el final al que se ha llegado
        let final = this.controlador.obtenerFinal();
        document.getElementById("reloj").textContent = final.nombre;
        this.mostrarMensaje(final.texto);
        document.getElementById("btnTramo").disabled = true;
        document.getElementById("btnDia").style.pointerEvents = "none";
    }

    // Pinta los personajes que están en el lugar actual (el fondo lo pone tu CSS)
    visualizarEscenas() {
        const { lugar, personajes } = this.controlador.obtenerEscenaActual();

        // Cambia el fondo según la imagen del lugar. Si esa imagen todavía no existe
        // en img/, se ve la segunda (la de por defecto) en vez de un fondo vacío
        this.escena.style.backgroundImage =
            `url("${RUTA_IMG}${lugar.imagen}"), url("${RUTA_IMG}Comenzar.png")`;

        const sprites = personajes.map(p => {
            const img = document.createElement("img");
            img.src = RUTA_IMG + p.sprite;
            img.alt = p.nombre;
            img.dataset.idPersonaje = p.idPersonaje;
            img.tabIndex = 0;
            img.setAttribute("role", "button");
            img.setAttribute("aria-label", `Hablar con ${p.nombre}`);
            img.addEventListener("keydown", evento => {
                if (evento.key === "Enter" || evento.key === " ") {
                    evento.preventDefault();
                    this.hablarCon(img.dataset.idPersonaje);
                }
            });
            return img;
        });
        const contenedor = document.querySelector(".personaje");
        contenedor.replaceChildren(...sprites);
        // varios personajes a la vez: se hacen más pequeños para que quepan
        contenedor.classList.toggle("grupo", sprites.length > 1);
        this.mostrarBotonesHablar(personajes);

        this.dialogoActual = null;
        this.mostrarMensaje("");
        this.mostrarOpciones([]);
    }

    // Un botón por personaje. Solo hacen falta si hay más de uno en el lugar:
    // el cuadro de diálogo tapa a algunos y sin esto no se podría cambiar a ellos
    mostrarBotonesHablar(personajes) {
        const contenedor = document.getElementById("hablar");
        const botones = personajes.length > 1 ? personajes.map(p => {
            const boton = document.createElement("button");
            boton.type = "button";
            boton.textContent = p.nombre;
            boton.dataset.idPersonaje = p.idPersonaje;
            return boton;
        }) : [];
        contenedor.replaceChildren(...botones);
        contenedor.style.display = botones.length ? "" : "none";
    }

    // Empieza el diálogo del personaje o, si ya está hablando y su frase
    // no tiene opciones, pasa a la siguiente
    hablarCon(idPersonaje) {
        const actual = this.dialogoActual;
        if (actual && actual.sinOpciones && actual.idPersonaje == idPersonaje) {
            this.tomarDecisiones(null);
        } else {
            this.visualizarDialogos(idPersonaje);
        }
    }

    // Pinta el siguiente diálogo del personaje con sus opciones
    visualizarDialogos(idPersonaje) {
        const dialogo = this.controlador.obtenerDialogo(idPersonaje);

        // Marca el botón del personaje con el que se está hablando
        document.querySelectorAll("#hablar button").forEach(boton => {
            boton.classList.toggle("activo", boton.dataset.idPersonaje == idPersonaje);
        });

        if (!dialogo) {
            this.dialogoActual = null;
            const sprite = document.querySelector(`.personaje img[data-id-personaje="${idPersonaje}"]`);
            this.mostrarMensaje(`${sprite.alt} no tiene nada más que decirte por ahora.`);
            this.mostrarOpciones([]);
            return;
        }

        this.dialogoActual = {
            idPersonaje: dialogo.idPersonaje,
            num_dialogo: dialogo.num_dialogo,
            sinOpciones: dialogo.opciones.length === 0
        };
        let texto = dialogo.mensaje;
        if (dialogo.opciones.length === 0) {
            texto += "  ▶ (clic para continuar)";
        }
        this.mostrarMensaje(texto);
        this.mostrarOpciones(dialogo.opciones);
    }

    // Registra la opción elegida (o el mensaje leído, si no tenía opciones)
    // y vuelve a pintar la escena con el siguiente personaje
    tomarDecisiones(numOpcion) {
        if (!this.dialogoActual) return;

        // Bloquear inmediatamente el diálogo actual para evitar que un doble clic
        // registre dos veces la opción (especialmente al pulsar las opciones de Metrika).
        const { idPersonaje, num_dialogo, sinOpciones } = this.dialogoActual;
        if (sinOpciones && numOpcion !== null) return;
        if (!sinOpciones && (numOpcion === null || numOpcion === undefined)) return;

        this.dialogoActual = null;
        const cambios = this.controlador.registrarDecision(idPersonaje, num_dialogo, numOpcion);
        this.mostrarCambiosRelacion(cambios);

        // Repintar después de que el modelo haya guardado la decisión y la rama.
        this.visualizarTiempo();
    }

    // Avisos animados arriba a la derecha: "♥ Metrika +10" con una barra que
    // se llena (o se vacía) hasta la relación nueva. Desaparecen solos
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
            aviso.className = "aviso-relacion " + (sube ? "sube" : "baja");
            aviso.style.animationDelay = (i * 0.15) + "s";

            let texto = document.createElement("p");
            texto.textContent = `${sube ? "♥" : "💔"} ${cambio.nombre} ${sube ? "+" : ""}${cambio.valor}`;

            let barra = document.createElement("div");
            barra.className = "barra-relacion";
            let nivel = document.createElement("div");
            nivel.className = "nivel-relacion";
            // empieza en el valor anterior y se anima hasta el nuevo
            nivel.style.width = Math.min(100, Math.max(0, cambio.relacion - cambio.valor)) + "%";
            barra.appendChild(nivel);

            aviso.append(texto, barra);
            contenedor.appendChild(aviso);

            setTimeout(() => { nivel.style.width = cambio.relacion + "%"; }, 400 + i * 150);
            setTimeout(() => aviso.remove(), 6100 + i * 150);
        });
    }

    // Cuadro de texto inferior (.descripcion); se oculta si no hay texto
    mostrarMensaje(texto) {
        const respuesta = document.getElementById("respuesta");
        respuesta.textContent = texto;
        respuesta.style.display = texto ? "" : "none";
    }

    // Cada opción es un .dialogo con <span> (marcador) y <p> (texto)
    mostrarOpciones(opciones) {
        [1, 2, 3].forEach(n => {
            const elemento = document.getElementById("opcion" + n);
            const opcion = opciones.find(o => o.idOpciones == n);
            elemento.querySelector("p").textContent = opcion ? opcion.contenido : "";
            elemento.style.display = opcion ? "" : "none";
        });
    }
}
