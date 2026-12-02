<?php
    require_once "../MODELOS/MDialogo.php";

    class CDialogos{
        public $vista;

        public function mostrarInfoDialogos(){
            $objDialogo=new Dialogos();
            $datos=$objDialogo->mostrarInfoDialogos();
            if($datos==true){
                $this->vista="../VISTAS/vistaMenuDialogos.php";
                return $datos;
            }
            $this->vista="../VISTAS/mensaje.php";
            return $objDialogo->error;
        }
    }

?>