<?php
    require_once "modelos/MPartidas.php";

    class CPartidas{
        public $vista;
        public $modelo;

        public function __construct() {
            $this->modelo = new Partidas();
            $this->vista = "";
        }

        public function guardarPartida(){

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
        public function borrarPartida(){

            if(!isset($_SESSION["usuario"])){
                return "Debes iniciar sesión.";
            }
            if(!isset($_POST["idPartida"])){
                return "No se ha indicado la partida.";
            }
            if(!$this->modelo->borrarPartida($_POST["idPartida"], $_SESSION["usuario"])){
                return $this->modelo->error;
            }
            return $this->visualizarBorrarPartidas();
        }

        public function mostrarMenu(){
            $this->vista = "vistas/menu.html";
        }
        
        public function cerrarSesion(){
            session_destroy();
            $this->vista = "vistas/login.html";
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
        public function mostrarBorrarCuenta(){
            $this->vista = "vistas/deleteAccount.html";
        }
        public function borrarCuenta() {
        $this->vista = "vistas/deleteAccount.html";
        if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['usuario'], $_POST['contrasena'])) {
            if (!isset($_POST['confirmar'])) {
            return "Debes marcar la casilla de confirmación para borrar la cuenta.";
        }
        $usuario = $_POST['usuario'];
        $contrasena = $_POST['contrasena'];

        if ($this->modelo->iniciarSesion($usuario, $contrasena)) {
            $this->modelo->eliminarUsuario($usuario);
            return "Cuenta eliminada correctamente.";
        } else {
            return "Usuario o contraseña incorrectos.";
        }
    }
}       
    }
?>