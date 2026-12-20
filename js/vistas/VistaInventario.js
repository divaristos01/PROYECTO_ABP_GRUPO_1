import { ControladorInventario } from "../controladores/ControladorInventario.js";

export class VistaInventario {
    controlador;

    constructor() {
        this.grilla = document.getElementById("inventario-grilla");
        this.nombrePersonaje = document.getElementById("nombre-personaje");
        this.imagenPersonaje = document.getElementById("imagen-personaje");
        this.detalle = document.getElementById("detalle-item");
        this.botonVolver = document.getElementById("boton-volver");

        this.controlador = new ControladorInventario(this);
        this.controlador.obtenerDatos();
    }

    visualizarDatos() {
        this.placeholders = this.controlador.obtenerPlaceholders();

        this.botonVolver.addEventListener("click", () => {
            window.location.href = this.controlador.obtenerUrlVolver();
        });

        this.visualizarPersonaje();
        this.visualizarObjetos();
    }

    // El nombre ya lo escribe inventario.php
    visualizarPersonaje() {
        let nombre = this.nombrePersonaje.textContent.trim();
        if (nombre === "") {
            nombre = "Jugador";
            this.nombrePersonaje.textContent = nombre;
        }
        this.imagenPersonaje.alt = "Retrato de " + nombre;
        this.imagenPersonaje.addEventListener("error", () => {
            this.imagenPersonaje.src = this.placeholders.personaje;
        }, { once: true });
    }

    visualizarObjetos() {
        let huecos = this.controlador.obtenerHuecos().map(objeto => this.crearHueco(objeto));
        this.grilla.replaceChildren(...huecos);
    }

    crearHueco(objeto) {
        let hueco = document.createElement("div");
        hueco.className = "hueco";
        hueco.setAttribute("role", "listitem");

        if (!objeto) {
            hueco.setAttribute("aria-label", "Hueco vacío");
            return hueco;
        }

        hueco.classList.add("ocupado");

        let boton = document.createElement("button");
        boton.type = "button";
        boton.className = "objeto";
        boton.setAttribute("aria-label", objeto.nombre);

        let imagen = document.createElement("img");
        imagen.src = objeto.imagen;
        imagen.alt = objeto.nombre;
        imagen.draggable = false;
        imagen.addEventListener("error", () => {
            imagen.src = this.placeholders.item;
        }, { once: true });
        boton.appendChild(imagen);

        // También con el teclado
        boton.addEventListener("mouseenter", () => this.mostrarDetalle(objeto));
        boton.addEventListener("focus", () => this.mostrarDetalle(objeto));
        boton.addEventListener("mouseleave", () => this.ocultarDetalle());
        boton.addEventListener("blur", () => this.ocultarDetalle());

        hueco.appendChild(boton);
        return hueco;
    }

    mostrarDetalle(objeto) {
        let texto = objeto.nombre;
        if (objeto.descripcion) {
            texto += ` — ${objeto.descripcion}`;
        }
        this.detalle.textContent = texto;
        this.detalle.classList.add("visible");
    }

    ocultarDetalle() {
        this.detalle.classList.remove("visible");
    }
}
