<?php
    require_once "modelos/MMisiones.php";
    require_once "modelos/MDialogo.php";

    class CMisiones{
        public $vista;
        public $modelo;

        public function __construct()
        {
            $this->vista = "";
            $this->modelo = new Misiones();
        }

        public function anadirMision(){
            $nombre = $_POST['nombre'];
            $this->modelo->anadirMision($nombre);
            $this->vista = "vistas/MenuMisiones.html";
        }

        public function mostrarAnadirMision(){
            $this->vista = "vistas/AnadirMision.html";
        }

        public function mostrarModificarMision(){
            $this->vista = "vistas/ModificarMision.php";
            return $this->modelo->obtenerDatos();
        }

        public function mostrarBorrarMision(){
            $this->vista = "vistas/BorrarMision.php";
            return $this->modelo->obtenerDatos();
        }

        public function mostrarAsignarMisionDialogo() {
            $modeloDialogos = new Dialogos();
            $misiones = $this->modelo->obtenerDatos();
            $dialogos = $modeloDialogos->mostrarInfoDialogos();

            $datos = [
                "misiones" => $misiones,
                "dialogos" => $dialogos
            ];

            $this->vista = "vistas/AsignarMisionDialogo.php";

            return $datos;
        }
        public function asignarMisionDialogo() {
            $modeloDialogos = new Dialogos();

            $idMision = $_POST['idMision'];
            $numDialogo = $_POST['dialogo'];

            $personaje = $modeloDialogos->obtenerPersonajeDialogos($numDialogo);

            $this->modelo->asignarMisionDialogo($idMision, $numDialogo, $personaje);

            return $this->mostrarAsignarMisionDialogo();
        }

        public function modificarMision(){
            $idMision = $_POST['idMision'];
            $nombre = $_POST['nombre'];
            $this->modelo->modificarMision($idMision, $nombre);
            $this->mostrarModificarMision();
        }

        public function borrarMision(){
            $idMision = $_POST['idMision'];
            $this->modelo->borrarMision($idMision);
            $this->mostrarBorrarMision();
        }
        public function mostrarMenuMisiones(){
            $this->vista = "vistas/MenuMisiones.html";
        }


    }
?>