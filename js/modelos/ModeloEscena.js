export default class ModeloEscena {
    url;
    constructor() {
        this.url = "php/procesos/index.php?controlador=CDialogo&metodo=";
    }

    async obtenerRespuesta() {
        const respuesta = await fetch(this.url + "obtenerRespuesta");
        return await respuesta.json();
    }

    async obtenerOpcion() {
        const opciones = await fetch(this.url + "obtenerOpcion");
        return await opciones.json();
    }

}