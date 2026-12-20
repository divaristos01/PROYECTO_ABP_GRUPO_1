// La comparten todos los modelos
export const CLAVE_SESION = "sevendays_datos";

// null si no hay partida o está rota
export function leerSesion() {
    const guardado = sessionStorage.getItem(CLAVE_SESION);
    if (!guardado) return null;
    try {
        return JSON.parse(guardado);
    } catch (e) {
        console.error("No se pudo leer la partida de la sesión", e);
        return null;
    }
}
