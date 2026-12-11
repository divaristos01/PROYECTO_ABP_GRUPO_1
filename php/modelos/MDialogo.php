<?php
    require_once "configdb.php";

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
            $sql="INSERT INTO Dialogos(idPersonaje, mensaje) VALUES ('$idPersonaje', '$mensaje')";
            
            if($this->conexion->query($sql)){
                return true;
            }
            $codigo=$this->conexion->errno;
            if($codigo==1062){
                //valor repetido en una columna UNIQUE o PRIMARY KEY
                $this->error="PRIMARY KEY O UNIQUE DUPLICADA.";
            }elseif($codigo==1452){
                //la clave ajena tiene un valor que no existe en la tabla referenciada
                $this->error="El personaje indicado no existe relacionado no existe.";
            }elseif($codigo==1406){
                //el texto supera el tamaño de la columna
                $this->error="Algún dato es demasiado largo.";
            }elseif($codigo==1366){
                //el valor no es válido para la columna
                $this->error="Algún dato tiene un formato incorrecto.";
            }else{
                //cualquier otro error
                $this->error="Error al guardar: " . $this->conexion->error;
            }
            return false;
            
        }

        public function modificar($numD, $idPer, $mensaje){
            $sql="UPDATE Dialogos SET mensaje='$mensaje' WHERE num_dialogo='$numD' AND idPersonaje='$idPer'";
            $resultado=$this->conexion->query($sql);
            if($resultado){
                return true;
            }

            $codigo=$this->conexion->errno;

            if($codigo==1048){
                //se intenta guardar NULL en una columna NOT NULL
                $this->error="Falta un campo obligatorio.";
            }elseif($codigo==1406){
                //el texto supera el tamaño de la columna
                $this->error="El mensaje es demasiado largo.";
            }elseif($codigo==1366){
                //el valor no es válido para la columna
                $this->error="El mensaje tiene un formato incorrecto.";
            }else{
                //cualquier otro error
                $this->error="Error al guardar: " . $this->conexion->error;
            }
            return false;
        }

        public function eliminar($numD, $idPer){
            $sql="DELETE FROM Dialogos WHERE num_dialogo='$numD' AND idPersonaje='$idPer'";
            $resultado=$this->conexion->query($sql);

            if($resultado && $this->conexion->affected_rows==1){
                return true;
            }
            return false;
        }

        public function obtenerRespuesta(){
            $sql="SELECT * FROM Dialogos";
            $resultado=$this->conexion->query($sql);
            if($resultado->num_rows==0){
                $this->error="NO HAY DIALOGOS DISPONIBLES";
            }elseif($resultado->num_rows>=1){
                return $resultado;
            }
        }

        public function obtenerRespuesta(){
            $sql="SELECT * FROM Dialogos";
            $resultado=$this->conexion->query($sql);
            if($resultado->num_rows==0){
                $this->error="NO HAY DIALOGOS DISPONIBLES";
            }elseif($resultado->num_rows>=1){
                return $resultado;
            }
        }
        public function obtenerImagenPersonaje($idPersonaje) {
            $sql = "SELECT sprite FROM Personajes WHERE idPersonaje = '" . $idPersonaje . "'";
            $resultado = $this->conexion->query($sql);
            if ($resultado && $resultado->num_rows > 0) {
                $fila = $resultado->fetch_assoc();
                return $fila['sprite'];
            } else {
                return null; // O maneja el caso en que no haya resultados
            }
        }
        public function getMision($idPartida) {
            $sql = "SELECT mision FROM Partidas WHERE idPartida = '" . $idPartida . "'";
            $resultado = $this->conexion->query($sql);
            if ($resultado && $resultado->num_rows > 0) {
                $fila = $resultado->fetch_assoc();
                return $fila['mision'];
            } else {
                return null; // O maneja el caso en que no haya resultados
            }
        }
    }
?>