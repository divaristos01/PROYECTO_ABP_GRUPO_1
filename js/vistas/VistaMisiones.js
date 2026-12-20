import { ControladorMisiones } from "../controladores/ControladorMisiones.js";

export class VistaMisiones {
    constructor() {
        this.listaPendientes = document.getElementById("listaPendientes");
        this.listaCompletadas = document.getElementById("listaCompletadas");
        this.rama = document.getElementById("ramaActual");

        this.controlador = new ControladorMisiones(this);
        this.controlador.obtenerDatos();
    }

    visualizarDatos() {
        const rama = this.controlador.obtenerRama();
        if (rama.terminada) {
            this.rama.textContent = "La historia ha terminado";
        } else {
            this.rama.textContent = `Día ${rama.dia} · ${rama.rama}`;
        }

        this.listaPendientes.replaceChildren();
        const pendientes = this.controlador.obtenerPendientes();
        pendientes.forEach(p => {
            let detalle = `Habla con ${p.personaje}`;
            if (p.lugar) {
                detalle += ` (${p.lugar})`;
            }
            this.listaPendientes.appendChild(this.crearTarjeta(p.mision, detalle, false));
        });
        if (pendientes.length === 0 && rama.terminada) {
            this.listaPendientes.appendChild(this.crearNota("No quedan misiones."));
        } else if (pendientes.length === 0) {
            this.listaPendientes.appendChild(this.crearNota("Hoy no quedan misiones por hacer."));
        }

        this.listaCompletadas.replaceChildren();
        const completadas = this.controlador.obtenerCompletadas();
        completadas.forEach(c => {
            let detalle = `Día ${c.dia}`;
            if (c.personaje) {
                detalle += ` · ${c.personaje}`;
            }
            if (c.eleccion) {
                detalle += `: ${c.eleccion}`;
            }
            this.listaCompletadas.appendChild(this.crearTarjeta(c.mision, detalle, true));
        });
        if (completadas.length === 0) {
            this.listaCompletadas.appendChild(this.crearNota("Todavía no has completado ninguna misión."));
        }
    }

    visualizarSinPartida() {
        this.rama.textContent = "";
        this.listaPendientes.replaceChildren(this.crearNota("No hay ninguna partida en juego."));
        this.listaCompletadas.replaceChildren();
    }

    crearTarjeta(titulo, detalle, completada) {
        const li = document.createElement("li");
        li.className = "tarjeta-mision";
        if (completada) {
            li.classList.add("completada");
        }

        const nombre = document.createElement("span");
        nombre.className = "nombre-mision";
        nombre.textContent = titulo;

        const info = document.createElement("span");
        info.className = "detalle-mision";
        info.textContent = detalle;

        li.append(nombre, info);
        return li;
    }

    crearNota(texto) {
        const li = document.createElement("li");
        li.className = "nota-misiones";
        li.textContent = texto;
        return li;
    }
}
