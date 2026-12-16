// Rutas de los placeholders provisionales.
// Para usar los assets reales basta con cambiar estas rutas
// (o la "imagen" de cada objeto) sin tocar el resto del sistema.
const PLACEHOLDER_ITEM = "../../img/items/placeholder.svg";
const PLACEHOLDER_PERSONAJE = "../../img/personaje-placeholder.svg";

export default class ModeloInventario {

    constructor() {
        // 4 columnas x 5 filas
        this.capacidad = 20;
        this.maxPila = 99;

        this.placeholderItem = PLACEHOLDER_ITEM;
        this.placeholderPersonaje = PLACEHOLDER_PERSONAJE;
    }

    async cargar() {

        // Cuando exista el backend, sustituir este return por:
        // return await (await fetch("../../api/inventario.php")).json();
        //
        // El objeto devuelto debe tener la misma forma:
        // { personaje: { nombre, imagen }, inventario: [ ... ] }

        return {
            personaje: {
                nombre: "Juan",
                imagen: PLACEHOLDER_PERSONAJE
            },
            // Inventario vacío: cada objeto debe tener esta forma:
            // { id, nombre, descripcion, imagen, cantidad, usable }
            inventario: []
        };
    }

}
