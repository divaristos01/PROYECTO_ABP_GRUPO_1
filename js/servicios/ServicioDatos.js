export default class ServicioDatos {
    async cargarDatos() {
        const [tablas, rutina] = await Promise.all([
            this.leerJSON("../../js/datos/datos_prueba.json"),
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