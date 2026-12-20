import { leerSesion } from "../servicios/ServicioSesion.js";

// Relativa a php/index.php, que es quien carga la vista
const RUTA_IMG = "../img/";
// Por si un objeto no tiene imagen
const PLACEHOLDER_ITEM = "../img/items/placeholder.png";
const PLACEHOLDER_PERSONAJE = "../img/jugador.png";

export class ModeloInventario {
    datos;
    capacidad;

    constructor() {
        this.datos = null;
        // 4 columnas x 5 filas
        this.capacidad = 20;
        this.placeholderItem = PLACEHOLDER_ITEM;
        this.placeholderPersonaje = PLACEHOLDER_PERSONAJE;
    }

    async sacarDatos() {
        this.datos = leerSesion();
        return this.datos;
    }

    obtenerObjetos(idPartida) {
        if (!this.datos || !Array.isArray(this.datos.PartidaObjeto)) return [];
        let objetos = [];
        if (Array.isArray(this.datos.Objeto)) {
            objetos = this.datos.Objeto;
        }

        let lista = [];
        this.datos.PartidaObjeto
            .filter(po => po.idPartida == idPartida && po.estado == 1)
            .forEach(po => {
                // Por si el objeto no está en la tabla
                let nombre = `Objeto ${po.idObjeto}`;
                let descripcion = "";
                let imagen = PLACEHOLDER_ITEM;
                let objeto = objetos.find(o => o.idObjeto == po.idObjeto);
                if (objeto) {
                    nombre = objeto.nombre;
                    if (objeto.descripcion) descripcion = objeto.descripcion;
                    if (objeto.sprite) imagen = RUTA_IMG + objeto.sprite;
                }

                // La base de datos no guarda la cantidad
                let cantidad = 1;
                if (po.cantidad !== undefined && po.cantidad !== null) {
                    cantidad = Number(po.cantidad);
                }

                for (let i = 0; i < cantidad; i++) {
                    lista.push({
                        idObjeto: Number(po.idObjeto),
                        nombre: nombre,
                        descripcion: descripcion,
                        imagen: imagen,
                        estado: po.estado
                    });
                }
            });
        return lista;
    }
}
