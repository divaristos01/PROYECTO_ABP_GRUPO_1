<?php
    require_once "configdb.php";

    class Partidas extends Conexion{

        public function visualizarCargarPartidas(){
                $sql = "SELECT p.*
            FROM Partida p
            INNER JOIN Usuarios u ON p.idUsuario = u.idUsuario
            WHERE u.jugador = ?";
            $consulta = $this->conexion->prepare($sql);
            $consulta->bind_param("s", $_SESSION['usuario']);
            $consulta->execute();
            $resultado = $consulta->get_result();
            $partidas = [];
            while ($fila = $resultado->fetch_assoc()) {
                $partidas[] = $fila;
            }
            $consulta->close();
            return $partidas;
        }
        
        public function cargarPartida($idPartida){
            $sql="SELECT * FROM partida WHERE idPartida=?";
            $consulta = $this->conexion->prepare($sql);
            $consulta->bind_param("i", $idPartida);
            $consulta->execute();
            $resultado = $consulta->get_result();
            return $resultado->fetch_assoc();
        }
        
        public function iniciarSesion($usuario, $contrasena) {
            $sql = "SELECT * FROM Usuarios WHERE jugador = ? AND password = ?";
            $consulta = $this->conexion->prepare($sql);
            $consulta->bind_param("ss", $usuario, $contrasena);
            $consulta->execute();
            $resultado = $consulta->get_result();
            return $resultado->num_rows > 0; 
        }
    }
?>