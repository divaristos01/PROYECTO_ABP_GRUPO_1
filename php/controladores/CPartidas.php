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

    }
?>