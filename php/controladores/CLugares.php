<?php
    require_once "modelos/MLugares.php";

        class CPartidas{    
        public $vista;
        public $modelo;
        public function __construct() {
            $this->modelo = new Lugares();
            $this->vista = "";
        }
    }


?>