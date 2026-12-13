<?php
    require_once "modelos/MPersonaje.php";

    class CPersonajes{
        public $vista;

        public function mostrarInfoPersonaje(){
            $objMPer=new Personajes;

            $datos=$objMPer->mostrarInfo();

            if($objMPer->mostrarInfo()){
                $this->vista="vistas/vistaInicial.php";
                return $datos;
            }
            $this->vista="vistas/mensaje.php";
            return $objMPer->error;
        }

        public function modificarPers(){
            $objMPer=new Personajes;
            $datos=$objMPer->modificarPers($_POST["idPers"], $_POST["nombre"], $_POST["sprite"]);
            $this->vista="vistas/mensaje.php";
            if(!$datos){
                return $objMPer->error;
            }
            return "EL PERSONAJE SE HA MODIFICADO CORRECTAMENTE";
        }
    }

?>