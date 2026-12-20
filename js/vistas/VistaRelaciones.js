import { ControladorRelaciones } from "../controladores/ControladorRelaciones.js";

// Relativa a php/index.php, que es quien carga la vista
const RUTA_IMG = "../img/";

export class VistaRelaciones {
    controlador;

    constructor() {
        this.controlador = new ControladorRelaciones(this);
        this.controlador.obtenerDatos();
    }

    visualizarDatos() {
        this.ponerEnlaces();

        if (this.controlador.idPersonaje) {
            this.visualizarFicha();
        } else {
            this.visualizarLista();
        }
    }

    // Para no perder la partida al ir y volver
    ponerEnlaces() {
        let idPartida = this.controlador.idPartida;

        document.querySelectorAll(".personaje a").forEach(enlace => {
            enlace.href += "&idPartida=" + idPartida;
        });

        let volver = document.getElementById("enlace-volver");
        volver.href += "&idPartida=" + idPartida;
    }

    visualizarLista() {
        let personajes = this.controlador.obtenerPersonajes();

        personajes.forEach((personaje, i) => {
            // Los ids de relaciones.html llevan el id del personaje
            let barra = document.getElementById("barra-" + personaje.idPersonaje);
            let texto = document.getElementById("porcentaje-" + personaje.idPersonaje);
            if (!barra || !texto) return;

            let estado = document.getElementById("estado-" + personaje.idPersonaje);
            this.mostrarEstado(estado, barra.closest(".personaje"), personaje.vivo);

            if (personaje.relacion === null) {
                texto.textContent = "--";
                return;
            }

            let nivel = barra.querySelector(".nivel-lista");
            this.colorear(nivel, personaje.relacion);

            // Una detrás de otra para que se note la animación
            setTimeout(() => {
                nivel.style.width = personaje.relacion + "%";
                this.contar(texto, personaje.relacion);
            }, 200 + i * 200);
        });

        if (personajes.length === 0) {
            document.querySelectorAll(".porcentaje-lista").forEach(p => p.textContent = "--");
        }
    }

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

        this.mostrarEstado(document.getElementById("estado"),
                           document.getElementById("retrato"), personaje.vivo);

        let nivel = document.getElementById("nivel");
        let porcentaje = document.getElementById("porcentaje");

        if (personaje.relacion === null) {
            porcentaje.textContent = "--";
            nivel.style.height = "0%";
            return;
        }

        this.colorear(nivel, personaje.relacion);
        nivel.style.height = "0%";
        setTimeout(() => {
            nivel.style.height = personaje.relacion + "%";
            this.contar(porcentaje, personaje.relacion);
        }, 300);
    }

    mostrarEstado(texto, contenedor, vivo) {
        if (!texto || vivo === null) return;
        if (vivo) {
            texto.textContent = "Vivo";
        } else {
            texto.textContent = "Muerto";
        }
        texto.classList.toggle("muerto", !vivo);
        if (contenedor) contenedor.classList.toggle("muerto", !vivo);
    }

    colorear(nivel, relacion) {
        if (relacion >= 70) {
            nivel.classList.add("alta");
        } else if (relacion < 30) {
            nivel.classList.add("baja");
        }
    }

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
