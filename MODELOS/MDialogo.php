<?php
    require_once "../configdb.php";

    class Dialogos extends Conexion{
        public $error="";

        public function mostrarInfoDialogos(){
            $sql="SELECT * FROM Dialogos";
            $resultado=$this->conexion->query($sql);
            if($resultado->num_rows==0){
                $this->error="NO HAY DIALOGOS DISPONIBLES";
            }elseif($resultado->num_rows>=1){
                return $resultado;
            }
        }
    }
?>