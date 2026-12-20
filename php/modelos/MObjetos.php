<?php
    require_once "configdb.php";

    class Objetos extends Conexion{
        public $error="";

        public function mostrarInfo(){
            $sql="SELECT * FROM Objeto";

            try{
                $resultado=$this->conexion->query($sql);
                if($resultado->num_rows==0){
                    $this->error="NO HAY OBJETOS DISPONIBLES";
                    return false;
                }
                return $resultado;
            }catch(mysqli_sql_exception $e){
                $this->error="Error al consultar: " . $this->conexion->error;
                return false;
            }
        }

        public function altaObjetos($nombre, $descripcion, $sprite){
            $sql="INSERT INTO Objeto (nombre, descripcion, sprite) VALUES ('$nombre', '$descripcion','$sprite')";

            try{
                $this->conexion->query($sql);
                return true;
            }catch(mysqli_sql_exception $e){
                $codigo=$this->conexion->errno;
                if($codigo==1062){
                    $this->error="PRIMARY KEY O UNIQUE DUPLICADA.";
                }elseif($codigo==1452){
                    $this->error="El personaje indicado no existe.";
                }elseif($codigo==1406){
                    $this->error="Algún dato es demasiado largo.";
                }elseif($codigo==1366){
                    $this->error="Algún dato tiene un formato incorrecto.";
                }else{
                    $this->error="Error al guardar: " . $this->conexion->error;
                }
                return false;
            }
        }

        public function modificarObjeto($idObjeto, $nombre, $sprite, $descripcion){
            $sql="UPDATE Objeto SET nombre='$nombre', descripcion='$descripcion' , sprite ='$sprite'  WHERE idObjeto='$idObjeto'";

            try{
                $this->conexion->query($sql);
                return true;
            }catch(mysqli_sql_exception $e){
                $codigo=$this->conexion->errno;
                if($codigo==1062){
                    $this->error="Ya existe un objeto con ese nombre.";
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

        public function eliminar($idObjeto){
            $sql="DELETE FROM Objeto WHERE idObjeto='$idObjeto'";
            $resultado=$this->conexion->query($sql);
            if($resultado && $this->conexion->affected_rows==1){
                return true;
            }
            return false;
        }
    }
?>