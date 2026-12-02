<?php
    require_once "../MODELOS/MPersonaje.php";

    class CPersonajes{
        public $vista;

        public function mostrarInfoPersonaje(){
            $objMPer=new Personajes;

            $datos=$objMPer->mostrarInfo();

            if($objMPer->mostrarInfo()){
                $this->vista="../VISTAS/vistaInicial.php";
                return $datos;
            }
            $this->vista="../VISTAS/mensaje.php";
            return $objMPer->error;
        }
    }

?>