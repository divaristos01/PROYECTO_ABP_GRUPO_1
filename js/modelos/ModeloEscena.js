export default class ModeloEscena {
    url;
    mision;
    constructor() {
        this.url = "php/index.php?controlador=CDialogo&metodo=";
        this.mision = getMision();
    }

    async obtenerRespuesta(idPersonaje) {
        const res = await fetch(`${this.url}obtenerRespuesta&idPersonaje=${idPersonaje}`);
        return await res.json();
    }

    async obtenerOpcion(idPersonaje, num) {
        const res = await fetch(`${this.url}obtenerOpcion&idPersonaje=${idPersonaje}&num=${num}`);
        return await res.json();
    }

    async getMision() {
        const res = await fetch(this.url + "getMision");
        return await res.text();
    }
}