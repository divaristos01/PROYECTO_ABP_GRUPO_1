export class ControladorRelaciones {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;

        // Obtenemos de la URL la partida y, en la ficha, el personaje
        // (index.php?controlador=CPersonajes&metodo=mostrarFicha&idPersonaje=2&idPartida=0)
        let urlParams = new URLSearchParams(window.location.search);
        this.idPartida = urlParams.get('idPartida') ?? 1;
        this.idPersonaje = urlParams.get('idPersonaje');
    }

    async obtenerDatos() {
        try {
            await this.modelo.sacarDatos();
            this.vista.visualizarDatos();
        } catch (error) {
            console.error("Controlador Error:", error);
        }
    }

    obtenerPersonajes() {
        return this.modelo.obtenerPersonajes(this.idPartida);
    }

    obtenerPersonaje() {
        return this.modelo.obtenerPersonaje(this.idPartida, this.idPersonaje);
    }
}
