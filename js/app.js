// Cada vista crea su controlador y este su modelo
import VistaUsuario from "./vistas/VistaUsuario.js";
import { VistaEscena } from "./vistas/VistaEscena.js";
import { VistaRelaciones } from "./vistas/VistaRelaciones.js";
import { VistaInventario } from "./vistas/VistaInventario.js";
import { VistaMisiones } from "./vistas/VistaMisiones.js";
// El mapa usa el modelo de la escena para leer los lugares
import { ModeloEscena } from "./modelos/ModeloEscena.js";

// Sirven para saber qué página se ha cargado
const form = document.getElementById("form");
const escena = document.getElementById("escena");
const mapa = document.getElementById("mapa");
const inventario = document.getElementById("inventario-grilla");
const misiones = document.getElementById("misiones");

// Posición (%) de cada lugar sobre img/Mapa.png
const POSICIONES_MAPA = {
    1: { x: 35, y: 69 },  // Playa
    2: { x: 64, y: 31 },  // Restos del avión
    3: { x: 49, y: 37 },  // Selva
    4: { x: 42, y: 29 },  // Manantial
    5: { x: 34, y: 43 },  // Cueva
    6: { x: 48, y: 17 }   // Acantilado
};

// Una partida nueva cambia de id al guardarse
function enlazarConPartida(idPartida) {
    document.getElementById("enlaceMapa").href =
        "index.php?controlador=CPartidas&metodo=mostrarMapa&idPartida=" + idPartida;
    document.getElementById("enlaceMisiones").href =
        "index.php?controlador=CPartidas&metodo=mostrarMisiones&idPartida=" + idPartida;
    document.getElementById("enlaceCargar").href =
        "index.php?controlador=CPartidas&metodo=visualizarCargarPartidas&volver=juego&idPartida=" + idPartida;
}

// Cada lugar es un enlace que cambia la ubicación y vuelve al juego
async function iniciarMapa() {
    let idPartida = new URLSearchParams(window.location.search).get("idPartida");
    if (idPartida === null) {
        idPartida = 1;
    }
    const contenedor = document.getElementById("mapaLugares");
    const modelo = new ModeloEscena();

    // Sin limpiar la sesión para no perder la partida en curso
    const datos = await modelo.sacarDatos(false, false);
    const partida = modelo.obtenerPartida(idPartida);

    datos.Lugar.forEach((lugar, indice) => {
        // Por si un lugar nuevo no tiene posición
        let pos = POSICIONES_MAPA[lugar.idLugar];
        if (!pos) {
            pos = { x: 20 + indice * 12, y: 90 };
        }

        const enlace = document.createElement("a");
        enlace.className = "mapa-lugar";
        enlace.href = `index.php?controlador=CPartidas&metodo=mostrarVentanaJuego&idPartida=${idPartida}`;
        enlace.style.left = pos.x + "%";
        enlace.style.bottom = (100 - pos.y) + "%";
        if (partida && partida.ubicacion == lugar.idLugar) enlace.classList.add("actual");

        let presentes = [];
        if (partida) {
            presentes = modelo.personajesEnLugar(idPartida, lugar.idLugar);
        }
        if (presentes.length > 0) {
            const pines = document.createElement("span");
            pines.className = "mapa-pines";
            presentes.forEach(personaje => {
                const pin = document.createElement("span");
                pin.className = "mapa-pin";
                pin.title = personaje.nombre;

                const img = document.createElement("img");
                img.src = "../img/" + personaje.sprite;
                img.alt = personaje.nombre;
                // Si falta la imagen, que al menos salga el nombre
                img.addEventListener("error", () => {
                    pin.textContent = personaje.nombre;
                    pin.classList.add("sin-imagen");
                });
                pin.appendChild(img);
                pines.appendChild(pin);
            });
            enlace.appendChild(pines);
        }

        const marca = document.createElement("span");
        marca.className = "mapa-marca";
        const nombre = document.createElement("span");
        nombre.className = "mapa-nombre";
        nombre.textContent = lugar.nombre;
        enlace.append(marca, nombre);

        enlace.addEventListener("click", evento => {
            evento.preventDefault();
            modelo.cambiarUbicacion(idPartida, lugar.idLugar);
            window.location.href = enlace.href;
        });

        contenedor.appendChild(enlace);
    });
}

if (form) {
    let vista = new VistaUsuario(form);
    vista.controlador.probarValidaciones();
}else if(escena){
    let vista = new VistaEscena();
    let controlador = vista.controlador;  // lo necesitan los botones

    enlazarConPartida(controlador.idPartida);

    // Se lee el id al pulsar porque puede cambiar al guardar
    document.getElementById("btnInventario").addEventListener("click", () => {
        window.location.href = "index.php?controlador=CPartidas&metodo=mostrarInventario&idPartida=" + controlador.idPartida;
    });
    document.getElementById("btnRelaciones").addEventListener("click", () => {
        window.location.href = "index.php?controlador=CPersonajes&metodo=mostrarRelaciones&idPartida=" + controlador.idPartida;
    });

    let guardando = false;  // evita guardar dos veces con un doble clic
    document.getElementById("btnGuardar").addEventListener("click", async (e) => {
        e.preventDefault();
        if (guardando) return;
        guardando = true;
        const ok = await controlador.guardarPartida();
        guardando = false;
        if (ok) enlazarConPartida(controlador.idPartida); // si era nueva, ya tiene id
        if (ok) {
            alert("Partida guardada");
        } else {
            alert("No se pudo guardar");
        }
    });
}else if(mapa){
    iniciarMapa().catch(error => console.error("Mapa: no se pudieron cargar los lugares", error));
}else if(misiones){
    new VistaMisiones();
}else if(inventario){
    new VistaInventario();
}else if(document.body.id == "vista-relaciones" || document.body.id == "vista-personaje"){
    new VistaRelaciones();
}
