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

        public function altaDialogos($idPersonaje, $mensaje){
            $sql="INSERT INTO Dialogos(idPersonaje, mensaje) VALUES ($idPersonaje, $mensaje)";
            
            if($this->conexion->query($sql)){
                return true;
            }
            $codigo=$this->conexion->errno;

            
        }
    }
?>