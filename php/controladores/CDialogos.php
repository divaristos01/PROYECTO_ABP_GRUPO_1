<?php
    require_once "modelos/MDialogo.php";

    class CDialogos{
        public $vista;

        public function mostrarInfoDialogos(){
            $objDialogo=new Dialogos();
            $datos=$objDialogo->mostrarInfoDialogos();
            if($datos==true){
                $this->vista="vistas/vistaMenuDialogos.php";
                return $datos;
            }
            $this->vista="vistas/mensaje.php";
            return $objDialogo->error;
        }

        public function insertarDialogo(){
            $objDialogo=new Dialogos();
            $datos=$objDialogo->altaDialogos($_POST["personaje"], $_POST["mensaje"]);
            $this->vista="vistas/mensaje.php";
            if(!$datos){
                return $objDialogo->error;
            }
            return "EL DIALOGO SE HA INTRODUCIDO CORRECTAMENTE";
        }

        public function modificarDialogo(){
            $objDialogo=new Dialogos();
            $datos=$objDialogo->modificar($_POST["numD"], $_POST["idPers"], $_POST["mensaje"]);
            $this->vista="vistas/mensaje.php";
            if(!$datos){
                return $objDialogo->error;
            }
            return "EL DIALOGO SE HA MODIFICADO CORRECTAMENTE";
        }

        public function eliminarDialogo(){
            $objDialogo=new Dialogos();
            $datos=$objDialogo->eliminar($_GET["numD"], $_GET["idPers"]);
            $this->vista="vistas/mensaje.php";
            if(!$datos){
                return $objDialogo->error;
            }
            return "EL DIALOGO SE HA ELIMINADO CORRECTAMENTE";
        }

        public function obtenerRespuesta(){
            $objDialogo=new Dialogos();
            $datos=$objDialogo->obtenerRespuesta();
            return $datos;
        }

        public function mostrarAltaDialogo(){
            $this->vista="vistas/vistaAlta.html";
        }

        public function mostrarModificacionDialogo(){
            $objDialogo=new Dialogos();
            $datos=$objDialogo->mostrarInfoDialogos($_GET["numD"], $_GET["idPers"]);
            if($datos==true){
                $this->vista="vistas/vistaModDia.php";
                return $datos;
            }
            $this->vista="vistas/mensaje.php";
            return $objDialogo->error;
        }
    }
?>