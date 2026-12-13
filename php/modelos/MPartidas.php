<?php
    require_once "configdb.php";

    class Partidas extends Conexion{

        public function visualizarCargarPartidas(){
            $sql="SELECT * FROM partida";
            $resultado=$this->conexion->query($sql);
            return $resultado;
        }
        
        public function cargarPartida($idPartida){
            $sql="SELECT * FROM partida WHERE idPartida=$idPartida";
            $resultado=$this->conexion->query($sql);
            return $resultado->fetch_assoc();
        }
    }
?>