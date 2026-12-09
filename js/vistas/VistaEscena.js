export default class VistaEscena {
    controlador;
    escena;
    constructor() {
        this.controlador = new ControladorEscena();
        this.escena = document.getElementById("escena");
    }
    obtenerEscena() {
        this.escena.addEventListener("click", async (evento) => {
            const opcion1 = this.escena.getElementById("opcion1");
            const opcion2 = this.escena.getElementById("opcion2");
            const opcion3 = this.escena.getElementById("opcion3");
            const respuesta = this.escena.getElementById("respuesta");

            respuesta.innerHTML = await this.controlador.obtenerRespuesta();
            opcion1.textContent = await this.controlador.procesarOpcion(1);
            opcion2.textContent = await this.controlador.procesarOpcion(2);
            opcion3.textContent = await this.controlador.procesarOpcion(3);
            console.log(respuesta);
        });
    }
}