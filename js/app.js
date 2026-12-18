import ModeloUsuario from "./modelos/ModeloUsuario.js";
import ControladorUsuario from "./controladores/ControladorUsuario.js";
import VistaUsuario from "./vistas/VistaUsuario.js";
import { ModeloEscena } from "./modelos/ModeloEscena.js";
import { ControladorEscena } from "./controladores/ControladorEscena.js";
import { VistaEscena } from "./vistas/VistaEscena.js";
import { ModeloRelaciones } from "./modelos/ModeloRelaciones.js";
import { ControladorRelaciones } from "./controladores/ControladorRelaciones.js";
import { VistaRelaciones } from "./vistas/VistaRelaciones.js";
import ModeloInventario from "./modelos/ModeloInventario.js";
import ControladorInventario from "./controladores/ControladorInventario.js";
import VistaInventario from "./vistas/VistaInventario.js";

// Recoger los elementos que identifican cada página
const form = document.getElementById("form");
const escena = document.getElementById("escena");
const mapa = document.getElementById("mapa");
const inventario = document.getElementById("inventario-grilla");

// Posición de cada lugar sobre img/Mapa.png, en % (izquierda, arriba).
// Si cambias el mapa, ajusta solo estos valores.
const POSICIONES_MAPA = {
    1: { x: 35, y: 69 },  // Playa
    2: { x: 64, y: 31 },  // Restos del avión
    3: { x: 49, y: 37 },  // Selva
    4: { x: 42, y: 29 },  // Manantial
    5: { x: 34, y: 43 },  // Cueva
    6: { x: 48, y: 17 }   // Acantilado
};

// Los enlaces que llevan "&idPartida=" se rehacen con el id actual. Hace falta porque una
// partida nueva (0) cambia de id cuando se guarda, sin recargar la página.
function enlazarConPartida(idPartida) {
    document.querySelectorAll("a[data-con-partida]").forEach(enlace => {
        enlace.href = enlace.getAttribute("href").replace(/&idPartida=\d*/, "") + "&idPartida=" + idPartida;
    });
    document.querySelectorAll("button[data-con-partida]").forEach(boton => {
        boton.dataset.destino = boton.dataset.destino.replace(/&idPartida=\d*/, "") + "&idPartida=" + idPartida;
    });
}

// Pinta un enlace <a> por cada lugar. Al pulsarlo se guarda la nueva ubicación en
// sessionStorage y se vuelve a la ventana de juego a través de index.php.
async function iniciarMapa() {
    const idPartida = mapa.dataset.idPartida;
    const contenedor = document.getElementById("mapaLugares");
    const modelo = new ModeloEscena();

    // sin limpiar la sesión: se usa la partida que se estaba jugando
    const datos = await modelo.sacarDatos(false, false);
    const partida = modelo.obtenerPartida(idPartida);

    datos.Lugar.forEach((lugar, indice) => {
        // si un lugar no tiene posición definida, se reparte en una fila bajo la isla
        const pos = POSICIONES_MAPA[lugar.idLugar] ?? { x: 20 + indice * 12, y: 90 };

        const enlace = document.createElement("a");
        enlace.className = "mapa-lugar";
        enlace.href = `index.php?controlador=CPartidas&metodo=mostrarVentanaJuego&idPartida=${idPartida}`;
        enlace.dataset.idLugar = lugar.idLugar;
        enlace.style.left = pos.x + "%";
        enlace.style.bottom = (100 - pos.y) + "%";
        if (partida && partida.ubicacion == lugar.idLugar) enlace.classList.add("actual");

        // Personajes que según su horario (día y tramo de la partida) están en este lugar
        const presentes = partida ? modelo.personajesEnLugar(idPartida, lugar.idLugar) : [];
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
                // si la imagen no carga, se muestra el nombre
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

// Crear vista
if (form) {
    let modelo = new ModeloUsuario();
    let controlador = new ControladorUsuario(modelo);
    let vista = new VistaUsuario(controlador, form);
    controlador.probarValidaciones();
}else if(escena){
    let modelo = new ModeloEscena();
    let controlador = new ControladorEscena(modelo, null);
    let vista = new VistaEscena(controlador);
    controlador.vista = vista;
    controlador.obtenerDatos();

    // Los enlaces del nav y los botones de abajo llevan la partida actual
    enlazarConPartida(controlador.idPartida);

    // Los botones de abajo (Inventario, Relaciones) navegan con el destino que lleven
    document.querySelectorAll("button[data-destino]").forEach(boton => {
        boton.addEventListener("click", () => { window.location.href = boton.dataset.destino; });
    });

    // Guardar la partida con el botón del nav
    let guardando = false; // evita que un doble clic cree dos partidas
    document.getElementById("btnGuardar").addEventListener("click", async (e) => {
        e.preventDefault();
        if (guardando) return;
        guardando = true;
        const ok = await controlador.guardarPartida();
        guardando = false;
        if (ok) enlazarConPartida(controlador.idPartida); // si era nueva, ya tiene id
        alert(ok ? "Partida guardada" : "No se pudo guardar");
    });
}else if(mapa){
    iniciarMapa().catch(error => console.error("Mapa: no se pudieron cargar los lugares", error));
}else if(inventario){
    // Inventario: modelo, controlador y vista, y se arranca la pantalla
    const modelo = new ModeloInventario();
    const controlador = new ControladorInventario(modelo);
    const vista = new VistaInventario(controlador);
    vista.iniciar();
}else if(document.body.classList.contains("vista-relaciones") ||
         document.body.classList.contains("vista-personaje")){
    // Lista de relaciones y ficha de personaje
    let modelo = new ModeloRelaciones();
    let controlador = new ControladorRelaciones(modelo, null);
    let vista = new VistaRelaciones(controlador);
    controlador.vista = vista;
    controlador.obtenerDatos();
}
