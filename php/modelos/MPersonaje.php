<?php
    require_once "configdb.php";

    class Personajes extends Conexion{
        public $error="";

        public function mostrarInfo(){
            $sql="SELECT * FROM Personaje";

            try{
                $resultado=$this->conexion->query($sql);
                if($resultado->num_rows==0){
                    $this->error="NO HAY PERSONAJES DISPONIBLES";
                    return false;
                }
                return $resultado;
            }catch(mysqli_sql_exception $e){
                $this->error="Error al consultar: " . $this->conexion->error;
                return false;
            }
        }

        public function modificarPers($idPers, $nombre, $sprite){
            $sql="UPDATE Personaje SET nombre='$nombre', sprite='$sprite' WHERE idPersonaje='$idPers'";

            try{
                $this->conexion->query($sql);
                return true;
            }catch(mysqli_sql_exception $e){
                $codigo=$this->conexion->errno;
                if($codigo==1062){
                    $this->error="Ya existe un personaje con ese nombre.";
                }elseif($codigo==1048){
                    $this->error="Falta un campo obligatorio.";
                }elseif($codigo==1406){
                    $this->error="El nombre o el sprite son demasiado largos.";
                }else{
                    $this->error="Error al modificar: " . $this->conexion->error;
                }
                return false;
            }
        }
    }
?>