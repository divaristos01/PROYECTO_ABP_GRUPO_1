<?php
    require_once "configdb.php";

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

        public function modificarPers($idPers, $nombre, $sprite){
            $sql="UPDATE Personaje SET nombre='$nombre', sprite='$sprite' WHERE idPersonaje='$idPers'";
            $resultado=$this->conexion->query($sql);
            if($resultado){
                return true;
            }

            $codigo=$this->conexion->errno;

            if($codigo==1062){
                //valor duplicado en una columna UNIQUE
                $this->error="Ya existe un personaje con ese nombre.";
            }elseif($codigo==1048){
                //se intenta guardar NULL en una columna NOT NULL
                $this->error="Falta un campo obligatorio.";
            }elseif($codigo==1406){
                //el texto supera el tamaño de la columna
                $this->error="El nombre o el sprite son demasiado largos.";
            }else{
                //cualquier otro error
                $this->error="Error al modificar: " . $this->conexion->error;
            }
            return false;
        }
    }
?>