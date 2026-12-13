<?php
    require_once "configdb.php";

    class Misiones extends Conexion{

        public function obtenerDatos(){
            $sql = "SELECT * FROM misiones";
            $consulta = $this->conexion->prepare($sql);
            $consulta->execute();
            return $consulta->get_result();
        }
        public function anadirMision($nombre){
            $sql = "INSERT INTO Misiones (nombre) VALUES (?)";

            $consulta = $this->conexion->prepare($sql);
            $consulta->bind_param("s", $nombre);

            if ($consulta->execute()) {
                echo "Misión añadida correctamente.";
            } else {
                echo "Error al añadir la misión: " . $consulta->error;
            }
        }

        public function asignarMisionDialogo($idMision, $numDialogo, $personaje) {
            $sql = "INSERT INTO misionesdialogos (idMision, idPersonaje, num_dialogo) VALUES (?, ?, ?)";
            $consulta = $this->conexion->prepare($sql);
            $consulta->bind_param("iii", $idMision, $personaje, $numDialogo);

            if ($consulta->execute()) {
                echo "Misión asignada correctamente al diálogo.";
            } else {
                echo "Error al asignar la misión al diálogo: " . $consulta->error;
            }
        }

        public function modificarMision($idMision, $nombre){
            $sql = "UPDATE misiones SET nombre = ? WHERE idMision = ?";
            $consulta = $this->conexion->prepare($sql);
            $consulta->bind_param("si", $nombre, $idMision);

            if ($consulta->execute()) {
                echo "Misión modificada correctamente.";
            } else {
                echo "Error al modificar la misión: " . $consulta->error;
            }
        }

        public function borrarMision($idMision){
            $sql = "DELETE FROM misiones WHERE idMision = ?";
            $consulta = $this->conexion->prepare($sql);
            $consulta->bind_param("i", $idMision);

            if ($consulta->execute()) {
                echo "Misión borrada correctamente.";
            } else {
                echo "Error al borrar la misión: " . $consulta->error;
            }
        }
    }
?>