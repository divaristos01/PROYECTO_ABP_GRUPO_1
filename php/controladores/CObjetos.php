<?php
    require_once "modelos/MObjetos.php";

    class CObjetos{
        public $vista;

        public function mostrarInfoObjetos(){
            $objMObj = new Objetos;

            $datos= $objMObj->mostrarInfo();

            if($objMObj->mostrarInfo()){
                $this->vista="vistas/vistaObj.php";
                return $datos;
            }
            $this->vista="vistas/mensaje.php";
            return $objMObj->error;
        }

        public function insertarObjeto(){
            $objMObj=new Objetos();
            $datos=$objMObj->altaObjetos($_POST["nombre"], $_POST["descripcion"], $_POST["sprite"]);
            $this->vista="vistas/mensaje.php";
            if(!$datos){
                return $objMObj->error;
            }
            return "EL OBJETO SE HA INTRODUCIDO CORRECTAMENTE";
        }

        public function modificarObjeto(){
            $objMObj=new Objetos;

            $datos=$objMObj->modificarObjeto($_POST["idObjeto"], $_POST["nombre"], $_POST["sprite"], $_POST["descripcion"]);
            $this->vista="vistas/mensaje.php";
            if(!$datos){
                return $objMObj->error;
            }
            return "EL OBJETO SE HA MODIFICADO CORRECTAMENTE";
        }

        public function eliminarObjeto(){
            $objMObj=new Objetos();
            $datos=$objMObj->eliminar($_GET["idObjeto"]);
            $this->vista="vistas/mensaje.php";
            if(!$datos){
                return $objMObj->error;
            }
            return "EL OBJETO SE HA ELIMINADO CORRECTAMENTE";
        }
        
        public function mostrarAltaObjeto(){
            $this->vista="vistas/altaObjeto.html";
        }

        public function mostrarModificacionObjeto(){
            $objMObj=new Objetos;

            $datos=$objMObj->mostrarInfo($_GET["idObjeto"]);

            if($objMObj->mostrarInfo($_GET["idObjeto"])){
                $this->vista="vistas/vistaModObj.php";
                return $datos;
            }
            $this->vista="vistas/mensaje.php";
            return $objMObj->error;
        }
    }

?>