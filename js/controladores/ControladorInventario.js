export default class ControladorInventario {

    constructor(modelo) {
        this.modelo = modelo;

        this.inventario = [];
        this.personaje = { nombre: "", imagen: "" };
    }

    // Carga los datos y devuelve el estado que consume la vista
    async iniciar() {

        const datos = await this.modelo.cargar();

        this.inventario = datos.inventario.map((item) => ({ ...item }));
        this.personaje = { ...datos.personaje };

        return this.estado();
    }

    estado() {

        return {
            personaje: this.personaje,
            slots: this.obtenerSlots(),
            placeholderItem: this.modelo.placeholderItem,
            placeholderPersonaje: this.modelo.placeholderPersonaje
        };
    }

    // Rellena con huecos vacíos hasta completar la capacidad
    obtenerSlots() {

        const slots = this.inventario.slice(0, this.modelo.capacidad);

        while (slots.length < this.modelo.capacidad) {
            slots.push(null);
        }

        return slots;
    }

    // Añade un objeto, apilándolo si ya existe uno igual
    agregar(item) {

        const existente = this.inventario.find(
            (guardado) => guardado.id === item.id && guardado.cantidad < this.modelo.maxPila
        );

        if (existente) {
            existente.cantidad += 1;
            return true;
        }

        if (this.inventario.length >= this.modelo.capacidad) {
            return false;
        }

        this.inventario.push({ cantidad: 1, ...item });
        return true;
    }

    quitar(indice, cantidad = 1) {

        const item = this.inventario[indice];

        if (!item) {
            return null;
        }

        item.cantidad -= cantidad;

        if (item.cantidad <= 0) {
            this.inventario.splice(indice, 1);
        }

        return item;
    }

    usar(indice) {

        const item = this.inventario[indice];

        if (!item || !item.usable) {
            return { exito: false, mensaje: "Ese objeto no se puede usar." };
        }

        this.quitar(indice, 1);

        return {
            exito: true,
            mensaje: `Has usado ${item.nombre}.`,
            estado: this.estado()
        };
    }

}
