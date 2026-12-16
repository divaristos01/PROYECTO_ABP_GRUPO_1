import ControladorEscena from "../controladores/ControladorEscena.js";

// Ruta de las imágenes, relativa a la página (que se sirve desde php/index.php).
// Los sprites son los de datos_prueba.json (rajoy.png, metrika.png...)
const RUTA_IMG = "../../img/";

export default class VistaEscena {
    controlador;
    escena;
    dialogoActual;

    constructor() {
        this.controlador = new ControladorEscena(1); // 1 = idPartida, de momento fija
        this.escena = document.getElementById("escena");
        this.dialogoActual = null;
    }

    // Punto de entrada (el que ya llama app.js)
    async obtenerEscena() {
        try {
            await this.controlador.cargarDatos();
        } catch (e) {
            console.error("Error cargando los datos:", e);
            return;
        }

        this.visualizarEscenas();

        // clic en un personaje: empieza su diálogo
        document.querySelector(".personaje").addEventListener("click", evento => {
            const sprite = evento.target.closest("[data-id-personaje]");
            if (sprite) this.visualizarDialogos(sprite.dataset.idPersonaje);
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

    // Pinta los personajes que están en el lugar actual (el fondo lo pone tu CSS)
    visualizarEscenas() {
        const { lugar, personajes } = this.controlador.obtenerEscenaActual();

        // NUEVA LÍNEA: Cambia el fondo según la imagen del lugar
        this.escena.style.backgroundImage = `url("../../img/${lugar.imagen}")`;

        const sprites = personajes.map(p => {
            const img = document.createElement("img");
            img.src = RUTA_IMG + p.sprite;
            img.alt = p.nombre;
            img.dataset.idPersonaje = p.idPersonaje;
            return img;
        });
        document.querySelector(".personaje").replaceChildren(...sprites);

        this.dialogoActual = null;
        this.mostrarMensaje("");
        this.mostrarOpciones([]);
    }

    // Pinta el siguiente diálogo del personaje con sus opciones
    visualizarDialogos(idPersonaje) {
        const dialogo = this.controlador.obtenerDialogo(idPersonaje);

        if (!dialogo) {
            this.dialogoActual = null;
            this.mostrarMensaje(""); // Deja el cuadro vacío
            this.mostrarOpciones([]);
            return;
        }

        this.dialogoActual = {
            idPersonaje: dialogo.idPersonaje,
            num_dialogo: dialogo.num_dialogo,
            sinOpciones: dialogo.opciones.length === 0
        };
        this.mostrarMensaje(dialogo.mensaje);
        this.mostrarOpciones(dialogo.opciones);
    }

    // Registra la opción elegida y pasa al siguiente diálogo del mismo personaje
    tomarDecisiones(numOpcion) {
        if (!this.dialogoActual) return;
        const { idPersonaje, num_dialogo } = this.dialogoActual;
        this.controlador.registrarDecision(idPersonaje, num_dialogo, numOpcion);
        this.visualizarDialogos(idPersonaje);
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
