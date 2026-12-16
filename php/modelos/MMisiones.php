-
<?php
    require_once "configdb.php";

    class Misiones extends Conexion{
        public $error="";

        public function obtenerDatos(){
            $sql = "SELECT * FROM misiones";

            try{
                $consulta = $this->conexion->prepare($sql);
                $consulta->execute();
                $resultado = $consulta->get_result();

                if($resultado->num_rows==0){
                    $this->error="NO HAY MISIONES DISPONIBLES";
                    return false;
                }

                return $resultado;

            }catch(mysqli_sql_exception $e){
                $this->error="Error al consultar las misiones: " . $e->getMessage();
                return false;
            }
        }

        public function anadirMision($nombre){
            $sql = "INSERT INTO Misiones (nombre) VALUES (?)";

            try{
                $consulta = $this->conexion->prepare($sql);
                $consulta->bind_param("s", $nombre);
                $consulta->execute();
                $consulta->close();

                return true;

            }catch(mysqli_sql_exception $e){
                $codigo=$e->getCode();

                if($codigo==1062){
                    $this->error="Ya existe una misión con ese nombre.";
                }elseif($codigo==1048){
                    $this->error="Falta un campo obligatorio.";
                }elseif($codigo==1406){
                    $this->error="El nombre de la misión es demasiado largo.";
                }else{
                    $this->error="Error al añadir la misión: " . $e->getMessage();
                }

                return false;
            }
        }

        public function asignarMisionDialogo($idMision, $numDialogo, $personaje) {
            $sql = "INSERT INTO misionesdialogos (idMision, idPersonaje, num_dialogo) VALUES (?, ?, ?)";

            try{
                $consulta = $this->conexion->prepare($sql);
                $consulta->bind_param("iii", $idMision, $personaje, $numDialogo);
                $consulta->execute();
                $consulta->close();

                return true;

            }catch(mysqli_sql_exception $e){
                $codigo=$e->getCode();

                if($codigo==1062){
                    $this->error="Esta misión ya está asignada a ese diálogo.";
                }elseif($codigo==1452){
                    $this->error="La misión, el personaje o el diálogo no existen.";
                }elseif($codigo==1048){
                    $this->error="Falta un campo obligatorio.";
                }else{
                    $this->error="Error al asignar la misión al diálogo: " . $e->getMessage();
                }

                return false;
            }
        }

        public function modificarMision($idMision, $nombre){
            $sql = "UPDATE misiones SET nombre = ? WHERE idMision = ?";

            try{
                $consulta = $this->conexion->prepare($sql);
                $consulta->bind_param("si", $nombre, $idMision);
                $consulta->execute();
                $consulta->close();

                return true;

            }catch(mysqli_sql_exception $e){
                $codigo=$e->getCode();

                if($codigo==1062){
                    $this->error="Ya existe una misión con ese nombre.";
                }elseif($codigo==1048){
                    $this->error="Falta un campo obligatorio.";
                }elseif($codigo==1406){
                    $this->error="El nombre de la misión es demasiado largo.";
                }elseif($codigo==1452){
                    $this->error="La misión indicada no existe.";
                }else{
                    $this->error="Error al modificar la misión: " . $e->getMessage();
                }

                return false;
            }
        }

        public function borrarMision($idMision){
            $sql = "DELETE FROM misiones WHERE idMision = ?";

            try{
                $consulta = $this->conexion->prepare($sql);
                $consulta->bind_param("i", $idMision);
                $consulta->execute();

                if($consulta->affected_rows==0){
                    $this->error="No se ha encontrado la misión que quieres borrar.";
                    $consulta->close();
                    return false;
                }

                $consulta->close();
                return true;

            }catch(mysqli_sql_exception $e){
                $codigo=$e->getCode();

                if($codigo==1451){
                    $this->error="No se puede borrar la misión porque está asignada a uno o varios diálogos.";
                }else{
                    $this->error="Error al borrar la misión: " . $e->getMessage();
                }

                return false;
            }
        }
    }
?>
