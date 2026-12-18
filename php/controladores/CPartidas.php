<?php
    require_once "modelos/MPartidas.php";

    class CPartidas{
        public $vista;
        public $modelo;

        public function __construct() {
            $this->modelo = new Partidas();
            $this->vista = "";
        }

        public function visualizarCargarPartidas(){
            $datos = $this->modelo->visualizarCargarPartidas();
            $this->vista = "vistas/cargarPartida.php";
            return $datos;
        }

        public function visualizarBorrarPartidas(){
            $datos = $this->modelo->visualizarCargarPartidas();
            $this->vista = "vistas/borrarPartida.php";
            return $datos;
        }

        public function borrarPartida(){
            // Solo se borra si la partida es del usuario que ha iniciado sesión
            if(isset($_POST["idPartida"])){
                $this->modelo->borrarPartida($_POST["idPartida"], $_SESSION["usuario"]);
            }
            return $this->visualizarBorrarPartidas(); // vuelve a la lista actualizada
        }

        public function iniciarSesion(){
            $usuario = $_POST['usuario'];
            $contrasena = $_POST['contrasena'];
            if ($this->modelo->iniciarSesion($usuario, $contrasena)) {
                // Inicio de sesión exitoso
                $_SESSION['usuario'] = $usuario;
                $this->vista = "vistas/menu.html";
            } else {
                // Inicio de sesión fallido
                $error = "Usuario o contraseña incorrectos.";
                $this->vista = "vistas/login.html";
                return $error;
            }
        }

        public function iniciarSesionAdmin(){
            $usuario = $_POST['usuario'];
            $contrasena = $_POST['contrasena'];
            if ($this->modelo->iniciarSesion($usuario, $contrasena)) {
                // Inicio de sesión exitoso
                $_SESSION['usuario'] = $usuario;
                $this->vista = "vistas/menuAdministrador.html";
            } else {
                // Inicio de sesión fallido
                $error = "Usuario o contraseña incorrectos.";
                $this->vista = "vistas/loginAdmin.html";
                return $error;
            }
        }

        public function cerrarSesion(){
            session_destroy();
            $this->vista = "vistas/login.html";
        }

        public function guardarPartida(){
            header('Content-Type: application/json');
            $datos = json_decode(file_get_contents('php://input'), true);

            if(!isset($_SESSION['usuario'])){
                echo json_encode(["ok" => false, "error" => "Debes iniciar sesión."]);
            }elseif(!isset($datos['partida'], $datos['personajes'], $datos['objetos'])){
                echo json_encode(["ok" => false, "error" => "Datos incompletos."]);
            }else{
                $id = $this->modelo->guardarPartida($datos, $_SESSION['usuario']);
                echo json_encode($id
                    ? ["ok" => true, "idPartida" => $id]
                    : ["ok" => false, "error" => $this->modelo->error]);
            }
            exit; // para que index.php no añada HTML al JSON
        }

        public function registrar() {
            $usuario = $_POST['usuario'];
            $contrasena = $_POST['contrasena'];
            $this->modelo->registrarUsuario($usuario, $contrasena);
            $this->vista = "vistas/registro.html";
        }
		
		public function mostrarRegistro() {
            $this->vista = "vistas/registro.html";
        }
        public function mostrarLogin() {
            $this->vista = "vistas/login.html";
        }
        public function mostrarMenu() {
            $this->vista = "vistas/menu.html";
        }
        public function mostrarBorrarCuenta() {
            $this->vista = "vistas/deleteAccount.html";
        }

        // ---------------------------------------------------------------
        //  Pantallas de la partida en curso. Todas se piden por index.php:
        //  index.php?controlador=CPartidas&metodo=mostrarVentanaJuego&idPartida=N
        //  (partida nueva: ...&nueva=1, el JS la inicializa y le pone el id 0)
        // ---------------------------------------------------------------

        // Lee el idPartida de la URL. Devuelve un entero >= 0 o null si no es válido.
        private function leerIdPartida() {
            if ((int)($_GET['nueva'] ?? 0) === 1) {
                return 0;
            }
            $id = filter_input(INPUT_GET, 'idPartida', FILTER_VALIDATE_INT);
            return ($id !== false && $id !== null && $id >= 0) ? $id : null;
        }

        // Prepara una vista que necesita el id de la partida.
        // Si el id no es válido, se vuelve a la lista de partidas.
        private function vistaDePartida($vista) {
            $id = $this->leerIdPartida();
            if ($id === null) {
                return $this->visualizarCargarPartidas();
            }
            $this->vista = $vista;
            return ['idPartida' => $id];
        }

        public function mostrarVentanaJuego() {
            return $this->vistaDePartida("vistas/ventanaJuego.php");
        }

        public function mostrarInventario() {
            return $this->vistaDePartida("vistas/inventario.php");
        }

        public function mostrarMapa() {
            return $this->vistaDePartida("vistas/mapa.php");
        }

    }
?>