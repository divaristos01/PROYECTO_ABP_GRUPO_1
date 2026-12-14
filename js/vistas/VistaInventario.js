export default class VistaInventario {

    constructor(controlador) {

        this.controlador = controlador;

        this.grilla = document.getElementById("inventario-grilla");
        this.nombrePersonaje = document.getElementById("nombre-personaje");
        this.imagenPersonaje = document.getElementById("imagen-personaje");
        this.detalle = document.getElementById("detalle-item");
        this.botonVolver = document.getElementById("boton-volver");

        this.placeholderItem = "";
        this.placeholderPersonaje = "";

        this.botonVolver.addEventListener("click", () => {
            window.location.href = "ventanaJuego.html";
        });
    }

    async iniciar() {

        const estado = await this.controlador.iniciar();
        this.renderizar(estado);
    }

    renderizar(estado) {

        this.placeholderItem = estado.placeholderItem;
        this.placeholderPersonaje = estado.placeholderPersonaje;

        this.nombrePersonaje.textContent = estado.personaje.nombre;
        this.imagenPersonaje.alt = "Retrato de " + estado.personaje.nombre;

        if (estado.personaje.imagen) {
            this.imagenPersonaje.src = estado.personaje.imagen;
        }

        this.imagenPersonaje.onerror = () => {
            this.imagenPersonaje.onerror = null;
            this.imagenPersonaje.src = this.placeholderPersonaje;
        };

        this.grilla.innerHTML = "";

        estado.slots.forEach((item, indice) => {
            this.grilla.appendChild(this.crearHueco(item, indice));
        });
    }

    crearHueco(item, indice) {

        const hueco = document.createElement("div");
        hueco.className = "hueco";
        hueco.setAttribute("role", "listitem");

        if (!item) {
            hueco.setAttribute("aria-label", "Hueco vacío");
            return hueco;
        }

        hueco.classList.add("ocupado");

        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "objeto";
        boton.setAttribute(
            "aria-label",
            item.cantidad > 1 ? `${item.nombre}, cantidad ${item.cantidad}` : item.nombre
        );

        const imagen = document.createElement("img");
        imagen.src = item.imagen;
        imagen.alt = item.nombre;
        imagen.draggable = false;

        imagen.addEventListener("error", () => {
            imagen.src = this.placeholderItem;
        }, { once: true });

        boton.appendChild(imagen);

        if (item.cantidad > 1) {
            const cantidad = document.createElement("span");
            cantidad.className = "cantidad";
            cantidad.textContent = "x" + item.cantidad;
            boton.appendChild(cantidad);
        }

        boton.addEventListener("mouseenter", () => this.mostrarDetalle(item));
        boton.addEventListener("focus", () => this.mostrarDetalle(item));
        boton.addEventListener("mouseleave", () => this.ocultarDetalle());
        boton.addEventListener("blur", () => this.ocultarDetalle());

        hueco.appendChild(boton);

        return hueco;
    }

    mostrarDetalle(item) {

        const cantidad = item.cantidad > 1 ? ` (x${item.cantidad})` : "";

        this.detalle.textContent = item.descripcion
            ? `${item.nombre}${cantidad} — ${item.descripcion}`
            : `${item.nombre}${cantidad}`;

        this.detalle.classList.add("visible");
    }

    ocultarDetalle() {
        this.detalle.classList.remove("visible");
    }

}
