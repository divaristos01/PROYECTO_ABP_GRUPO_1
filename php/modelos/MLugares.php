<?php
    require_once "configdb.php";

    class Lugares extends Conexion{
        public $error="";

        // Lista de lugares con su imagen activa y el número de imágenes
        public function mostrarInfo(){
            $sql="SELECT l.idLugar, l.nombre, a.archivo AS activa,
                         (SELECT COUNT(*) FROM LugarImagen WHERE idLugar=l.idLugar) AS total
                  FROM Lugar l
                  LEFT JOIN LugarImagen a ON a.idLugar=l.idLugar AND a.activa=1
                  ORDER BY l.idLugar";

            try{
                $resultado=$this->conexion->query($sql);
                return $resultado->fetch_all(MYSQLI_ASSOC);
            }catch(mysqli_sql_exception $e){
                $this->error="Error al consultar: " . $this->conexion->error;
                return false;
            }
        }

        // Un lugar con todas sus imágenes (para la pantalla de modificación)
        public function mostrarLugar($idLugar){
            try{
                $stmt=$this->conexion->prepare("SELECT nombre FROM Lugar WHERE idLugar=?");
                $stmt->bind_param("i", $idLugar);
                $stmt->execute();
                $lugar=$stmt->get_result()->fetch_assoc();

                if(!$lugar){
                    $this->error="EL LUGAR NO EXISTE";
                    return false;
                }

                $stmt=$this->conexion->prepare("SELECT idImagen, archivo, activa FROM LugarImagen WHERE idLugar=? ORDER BY idImagen");
                $stmt->bind_param("i", $idLugar);
                $stmt->execute();
                $imagenes=$stmt->get_result()->fetch_all(MYSQLI_ASSOC);

                return ["idLugar"=>$idLugar, "nombre"=>$lugar["nombre"], "imagenes"=>$imagenes];
            }catch(mysqli_sql_exception $e){
                $this->error="Error al consultar: " . $this->conexion->error;
                return false;
            }
        }

        // Alta del lugar + sus imágenes en una sola transacción (la primera queda activa)
        public function altaLugar($nombre, $archivos){
            try{
                $this->conexion->begin_transaction();

                $stmt=$this->conexion->prepare("INSERT INTO Lugar (nombre) VALUES (?)");
                $stmt->bind_param("s", $nombre);
                $stmt->execute();
                $idLugar=$this->conexion->insert_id;

                $this->insertarImagenes($idLugar, $archivos, false);

                $this->conexion->commit();
                return $idLugar;
            }catch(mysqli_sql_exception $e){
                $this->conexion->rollback();
                $this->error=$this->traducirError($e, "guardar");
                return false;
            }
        }

        public function modificarLugar($idLugar, $nombre){
            try{
                $stmt=$this->conexion->prepare("UPDATE Lugar SET nombre=? WHERE idLugar=?");
                $stmt->bind_param("si", $nombre, $idLugar);
                $stmt->execute();
                return true;
            }catch(mysqli_sql_exception $e){
                $this->error=$this->traducirError($e, "modificar");
                return false;
            }
        }

        // Borra el lugar (las filas de LugarImagen caen en cascada) y devuelve
        // la lista de archivos para que el controlador los borre de la carpeta
        public function eliminarLugar($idLugar){
            try{
                $this->conexion->begin_transaction();

                $stmt=$this->conexion->prepare("SELECT archivo FROM LugarImagen WHERE idLugar=?");
                $stmt->bind_param("i", $idLugar);
                $stmt->execute();
                $archivos=array_column($stmt->get_result()->fetch_all(MYSQLI_ASSOC), "archivo");

                $stmt=$this->conexion->prepare("DELETE FROM Lugar WHERE idLugar=?");
                $stmt->bind_param("i", $idLugar);
                $stmt->execute();

                if($stmt->affected_rows!=1){
                    $this->conexion->rollback();
                    $this->error="EL LUGAR NO EXISTE";
                    return false;
                }

                $this->conexion->commit();
                return $archivos;
            }catch(mysqli_sql_exception $e){
                $this->conexion->rollback();
                $this->error=$this->traducirError($e, "eliminar");
                return false;
            }
        }

        // Añadir imágenes a un lugar existente (si no tenía ninguna, la primera queda activa)
        public function altaImagenes($idLugar, $archivos){
            try{
                $this->conexion->begin_transaction();

                $stmt=$this->conexion->prepare("SELECT COUNT(*) AS total FROM LugarImagen WHERE idLugar=?");
                $stmt->bind_param("i", $idLugar);
                $stmt->execute();
                $hayImagenes=$stmt->get_result()->fetch_assoc()["total"]>0;

                $this->insertarImagenes($idLugar, $archivos, $hayImagenes);

                $this->conexion->commit();
                return true;
            }catch(mysqli_sql_exception $e){
                $this->conexion->rollback();
                $this->error=$this->traducirError($e, "guardar");
                return false;
            }
        }

        // Deja activa solo la imagen elegida (el orden de los dos UPDATE importa)
        public function activarImagen($idLugar, $idImagen){
            try{
                $this->conexion->begin_transaction();

                $stmt=$this->conexion->prepare("UPDATE LugarImagen SET activa=NULL WHERE idLugar=?");
                $stmt->bind_param("i", $idLugar);
                $stmt->execute();

                $stmt=$this->conexion->prepare("UPDATE LugarImagen SET activa=1 WHERE idImagen=? AND idLugar=?");
                $stmt->bind_param("ii", $idImagen, $idLugar);
                $stmt->execute();

                if($stmt->affected_rows!=1){
                    $this->conexion->rollback();
                    $this->error="LA IMAGEN NO EXISTE";
                    return false;
                }

                $this->conexion->commit();
                return true;
            }catch(mysqli_sql_exception $e){
                $this->conexion->rollback();
                $this->error="Error al activar: " . $this->conexion->error;
                return false;
            }
        }

        // Devuelve el nombre del archivo borrado o false.
        // Si se borra la activa y quedan más, se activa la más reciente.
        public function eliminarImagen($idLugar, $idImagen){
            try{
                $this->conexion->begin_transaction();

                $stmt=$this->conexion->prepare("SELECT archivo, activa FROM LugarImagen WHERE idImagen=? AND idLugar=?");
                $stmt->bind_param("ii", $idImagen, $idLugar);
                $stmt->execute();
                $fila=$stmt->get_result()->fetch_assoc();

                if(!$fila){
                    $this->conexion->rollback();
                    $this->error="LA IMAGEN NO EXISTE";
                    return false;
                }

                $stmt=$this->conexion->prepare("DELETE FROM LugarImagen WHERE idImagen=? AND idLugar=?");
                $stmt->bind_param("ii", $idImagen, $idLugar);
                $stmt->execute();

                if($fila["activa"]==1){
                    $stmt=$this->conexion->prepare("UPDATE LugarImagen SET activa=1 WHERE idLugar=? ORDER BY idImagen DESC LIMIT 1");
                    $stmt->bind_param("i", $idLugar);
                    $stmt->execute();
                }

                $this->conexion->commit();
                return $fila["archivo"];
            }catch(mysqli_sql_exception $e){
                $this->conexion->rollback();
                $this->error="Error al eliminar: " . $this->conexion->error;
                return false;
            }
        }

        // Inserta las imágenes; si el lugar aún no tiene activa, la primera lo será
        private function insertarImagenes($idLugar, $archivos, $hayActiva){
            $stmt=$this->conexion->prepare("INSERT INTO LugarImagen (idLugar, archivo, activa) VALUES (?, ?, ?)");
            foreach($archivos as $i=>$archivo){
                $activa=(!$hayActiva && $i==0) ? 1 : null;
                $stmt->bind_param("isi", $idLugar, $archivo, $activa);
                $stmt->execute();
            }
        }

        private function traducirError($e, $accion){
            $codigo=$e->getCode();
            if($codigo==1062){
                return "Ya existe un registro con esos datos.";
            }elseif($codigo==1451){
                return "No se puede eliminar: hay partidas que usan este lugar.";
            }elseif($codigo==1452){
                return "El lugar indicado no existe.";
            }elseif($codigo==1406){
                return "Algún dato es demasiado largo.";
            }elseif($codigo==1048 || $codigo==1364){
                return "Falta un campo obligatorio (¿has quitado ya la columna Lugar.imagen?).";
            }
            return "Error al " . $accion . ": " . $this->conexion->error;
        }
    }
?>
