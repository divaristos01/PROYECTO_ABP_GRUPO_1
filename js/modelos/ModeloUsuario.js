export default class ModeloUsuario {

    async enviar(url, datos) {

        const respuesta = await fetch(url, {
            method: "POST",
            body: datos
        });

        return await respuesta.json();
    }

}
