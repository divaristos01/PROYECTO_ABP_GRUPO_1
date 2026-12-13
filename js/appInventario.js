import ModeloInventario from "./modelos/ModeloInventario.js";
import ControladorInventario from "./controladores/ControladorInventario.js";
import VistaInventario from "./vistas/VistaInventario.js";

// Crear modelo
const modelo = new ModeloInventario();

// Crear controlador
const controlador = new ControladorInventario(modelo);

// Crear vista y arrancar la pantalla
const vista = new VistaInventario(controlador);

vista.iniciar();
