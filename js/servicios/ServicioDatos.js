export default class ServicioDatos {
    async cargarDatos() {
        const [tablas, rutina] = await Promise.all([
            this.leerJSON("../index.php?controlador=CEscena&metodo=obtenerDatos"),
            this.leerJSON("../../js/datos/rutina.json")
        ]);
        return { ...tablas, Rutina: rutina };
    }

    async leerJSON(url) {
        const res = await fetch(url);
        if (!res.ok) {
            throw new Error(`No se pudo cargar ${url} (${res.status})`);
        }
        return await res.json();
    }
}