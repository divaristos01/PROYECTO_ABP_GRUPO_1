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
            // Para que nadie borre partidas de otro
            if(isset($_POST["idPartida"])){
                $this->modelo->borrarPartida($_POST["idPartida"], $_SESSION["usuario"]);
            }
            return $this->visualizarBorrarPartidas();
        }

        // Por si alguien se salta la validación del JavaScript
        private function validarUsuario($usuario, $contrasena, $esRegistro) {
            if (trim($usuario) == "") {
                return "Introduce tu usuario.";
            }
            if (strlen(trim($usuario)) < 3) {
                return "El usuario debe tener al menos 3 caracteres.";
            }
            if ($contrasena == "") {
                return "Introduce tu contraseña.";
            }
            if ($esRegistro) {
                if (strlen($contrasena) < 6) {
                    return "La contraseña debe tener mínimo 6 caracteres.";
                }
                if (!preg_match("/[A-Z]/", $contrasena)) {
                    return "La contraseña debe contener una mayúscula.";
                }
            }
            return "";
        }

        // Las vistas enseñan $datos["error"] o $datos["exito"]
        public function iniciarSesion(){
            $usuario = "";
            $contrasena = "";
            if (isset($_POST['usuario'])) $usuario = $_POST['usuario'];
            if (isset($_POST['contrasena'])) $contrasena = $_POST['contrasena'];

            $this->vista = "vistas/login.html";
            $error = $this->validarUsuario($usuario, $contrasena, false);
            if ($error != "") {
                return ["error" => $error];
            }
            if ($this->modelo->iniciarSesion($usuario, $contrasena)) {
                $_SESSION['usuario'] = $usuario;
                $this->vista = "vistas/menu.html";
            } else {
                return ["error" => $this->modelo->error];
            }
        }

        public function iniciarSesionAdmin(){
            $usuario = $_POST['usuario'];
            $contrasena = $_POST['contrasena'];
            if ($this->modelo->iniciarSesion($usuario, $contrasena)) {
                $_SESSION['usuario'] = $usuario;
                $this->vista = "vistas/menuAdministrador.html";
            } else {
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
            $this->vista = "json";
            $datos = json_decode(file_get_contents('php://input'), true);

            if(!isset($_SESSION['usuario'])){
                return ["ok" => false, "error" => "Debes iniciar sesión."];
            }
            if(!isset($datos['partida'], $datos['personajes'], $datos['objetos'])){
                return ["ok" => false, "error" => "Datos incompletos."];
            }

            $id = $this->modelo->guardarPartida($datos, $_SESSION['usuario']);
            return $id
                ? ["ok" => true, "idPartida" => $id]
                : ["ok" => false, "error" => $this->modelo->error];
        }

        public function registrar() {
            $usuario = "";
            $contrasena = "";
            if (isset($_POST['usuario'])) $usuario = trim($_POST['usuario']);
            if (isset($_POST['contrasena'])) $contrasena = $_POST['contrasena'];

            $this->vista = "vistas/registro.html";
            $error = $this->validarUsuario($usuario, $contrasena, true);
            if ($error != "") {
                return ["error" => $error];
            }
            if (!$this->modelo->registrarUsuario($usuario, $contrasena)) {
                // Por ejemplo, si el nombre ya existe
                return ["error" => $this->modelo->error];
            }
            // Redirige para que al recargar no se registre otra vez
            header("Location: index.php?controlador=CPartidas&metodo=mostrarLogin&registrado=1");
            exit;
        }
		
		public function mostrarRegistro() {
            $this->vista = "vistas/registro.html";
        }
        public function mostrarLogin() {
            $this->vista = "vistas/login.html";
            if (isset($_GET["registrado"])) {
                return ["exito" => "Cuenta creada. Ya puedes iniciar sesión."];
            }
        }
        public function mostrarMenu() {
            $this->vista = "vistas/menu.html";
        }
        public function mostrarBorrarCuenta() {
            $this->vista = "vistas/deleteAccount.html";
        }

        // Las partidas se borran solas por el ON DELETE CASCADE
        public function borrarCuenta() {
            $usuario = $_POST['usuario'] ?? "";
            $contrasena = $_POST['contrasena'] ?? "";

            if (!isset($_POST['confirmar'])) {
                $this->vista = "vistas/deleteAccount.html";
                return ["error" => "Debes confirmar que quieres borrar tu cuenta."];
            }
            if (!$this->modelo->borrarCuenta($usuario, $contrasena)) {
                $this->vista = "vistas/deleteAccount.html";
                return ["error" => $this->modelo->error];
            }
            if (($_SESSION['usuario'] ?? null) === $usuario) {
                session_destroy();
            }
            $this->vista = "vistas/login.html";
            return ["exito" => "Cuenta borrada."];
        }

        // Pantallas de la partida en curso

        private function leerIdPartida() {
            if ((int)($_GET['nueva'] ?? 0) === 1) {
                return 0;
            }
            $id = filter_input(INPUT_GET, 'idPartida', FILTER_VALIDATE_INT);
            return ($id !== false && $id !== null && $id >= 0) ? $id : null;
        }

        // Si el id no vale, se vuelve a la lista de partidas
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

        public function mostrarMisiones() {
            return $this->vistaDePartida("vistas/misiones.php");
        }

    }
?>