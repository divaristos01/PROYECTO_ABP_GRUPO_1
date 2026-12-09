export default class ModeloEscena {
    url;
    mision;
    constructor() {
        this.url = "php/procesos/index.php?controlador=CDialogo&metodo=";
        this.mision = getMision();
    }

    async obtenerRespuesta() {
        const respuesta = await fetch(this.url + "obtenerRespuesta");
        return await respuesta.json();
    }

    async obtenerOpcion() {
        const opciones = await fetch(this.url + "obtenerOpcion");
        return await opciones.json();
    }
    async getMision() {
        const mision = await fetch(this.url + "getMision");
        return await mision.text();
    }
}