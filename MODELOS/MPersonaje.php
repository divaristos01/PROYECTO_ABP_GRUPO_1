<?php
    require_once "../configdb.php";

    class Personajes extends Conexion{
        public $error="";

        public function mostrarInfo(){
            $sql="SELECT * FROM Personaje";
            $resultado=$this->conexion->query($sql);
            if($resultado->num_rows==0){
                $this->error="NO HAY PERSONAJES DISPONIBLES";
            }elseif($resultado->num_rows>=1){
                return $resultado;
            }
        }
    }
?>