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

        public function mostrarRelaciones(){
            $this->vista="vistas/relaciones.html";
        }

        public function mostrarFicha(){
            $this->vista="vistas/fichaPersonaje.html";
        }

        public function modificarPers(){
            $objMPer=new Personajes;

            $sprite=$_FILES["sprite"]["name"];
            move_uploaded_file($_FILES["sprite"]["tmp_name"], "../img/".$sprite);

            $datos=$objMPer->modificarPers($_POST["idPers"], $_POST["nombre"], $sprite);
            $this->vista="vistas/mensaje.php";
            if(!$datos){
                return $objMPer->error;
            }
            return "EL PERSONAJE SE HA MODIFICADO CORRECTAMENTE";
        }
    }

?>