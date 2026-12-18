// Ruta de las imágenes, relativa a php/index.php (que es quien carga la vista)
const RUTA_IMG = "../img/";

export class VistaRelaciones {
    controlador;

    constructor(controlador) {
        this.controlador = controlador;
    }

    // La llama el controlador cuando ya tiene los datos
    visualizarDatos() {
        this.ponerEnlaces();

        if (this.controlador.idPersonaje) {
            this.visualizarFicha();
        } else {
            this.visualizarLista();
        }
    }

    // Añade la partida a los enlaces para no perderla al ir y volver
    ponerEnlaces() {
        let idPartida = this.controlador.idPartida;

        document.querySelectorAll(".personaje a").forEach(enlace => {
            enlace.href += "&idPartida=" + idPartida;
        });

        let volver = document.getElementById("enlace-volver");
        if (this.controlador.idPersonaje) {
            // ficha → lista de relaciones
            volver.href += "&idPartida=" + idPartida;
        } else {
            // lista de relaciones → juego
            volver.href = "vistas/ventanaJuego.html?idPartida=" + idPartida;
        }
    }

    // Lista de relaciones: una barrita y un porcentaje debajo de cada personaje
    visualizarLista() {
        let personajes = this.controlador.obtenerPersonajes();

        personajes.forEach((personaje, i) => {
            let barra = document.querySelector(`.barra-lista[data-id-personaje="${personaje.idPersonaje}"]`);
            let texto = document.querySelector(`.porcentaje-lista[data-id-personaje="${personaje.idPersonaje}"]`);
            if (!barra || !texto) return;

            if (personaje.relacion === null) {
                texto.textContent = "--";
                return;
            }

            let nivel = barra.querySelector(".nivel-lista");
            this.colorear(nivel, personaje.relacion);

            // se llenan una detrás de otra
            setTimeout(() => {
                nivel.style.width = personaje.relacion + "%";
                this.contar(texto, personaje.relacion);
            }, 200 + i * 200);
        });

        if (personajes.length === 0) {
            document.querySelectorAll(".porcentaje-lista").forEach(p => p.textContent = "--");
        }
    }

    // Ficha de un personaje: nombre, imagen, gustos y la barra de relación
    visualizarFicha() {
        let personaje = this.controlador.obtenerPersonaje();

        if (!personaje) {
            document.getElementById("nombre").textContent = "Sin partida";
            document.getElementById("porcentaje").textContent = "--";
            document.getElementById("nivel").style.height = "0%";
            return;
        }

        document.title = personaje.nombre;
        document.getElementById("nombre").textContent = personaje.nombre;

        let imagen = document.getElementById("imagen");
        imagen.src = RUTA_IMG + personaje.sprite;
        imagen.alt = personaje.nombre;

        let lista = document.getElementById("lista-gustos");
        let elementos = personaje.gustos.map(gusto => {
            let li = document.createElement("li");
            li.textContent = gusto;
            return li;
        });
        lista.replaceChildren(...elementos);

        let nivel = document.getElementById("nivel");
        let porcentaje = document.getElementById("porcentaje");

        if (personaje.relacion === null) {
            porcentaje.textContent = "--";
            nivel.style.height = "0%";
            return;
        }

        // la barra sube desde 0 hasta la relación y el número cuenta a la vez
        this.colorear(nivel, personaje.relacion);
        nivel.style.height = "0%";
        setTimeout(() => {
            nivel.style.height = personaje.relacion + "%";
            this.contar(porcentaje, personaje.relacion);
        }, 300);
    }

    // Color según lo buena que sea la relación
    colorear(nivel, relacion) {
        if (relacion >= 70) {
            nivel.classList.add("alta");
        } else if (relacion < 30) {
            nivel.classList.add("baja");
        }
    }

    // El número sube de 0 hasta el valor en 1 segundo
    contar(elemento, valor) {
        let inicio = null;
        let paso = momento => {
            if (inicio === null) inicio = momento;
            let progreso = Math.min(1, (momento - inicio) / 1000);
            elemento.textContent = Math.round(valor * progreso) + "%";
            if (progreso < 1) requestAnimationFrame(paso);
        };
        requestAnimationFrame(paso);
    }
}
