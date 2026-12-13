<?php
    require_once "modelos/MPartidas.php";

    class CPartidas{
        public $vista;
        public $modelo;

        public function __construct()
        {
            $this->vista = "";
            $this->modelo = new Partidas();
        }

        public function visualizarCargarPartidas(){
            $datos = $this->modelo->visualizarCargarPartidas();
            $this->vista = "vistas/cargarPartida.php";
            return $datos;
        }
    }
?>