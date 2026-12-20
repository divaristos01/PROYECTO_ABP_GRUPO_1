<?php
    require_once "configdb.php";

    class Escena extends Conexion{
        public $error="";

        public function __construct(){
            parent::__construct();
            $this->conexion->set_charset("utf8mb4");
        }

        public function obtenerLugares(){
            // La imagen activa de LugarImagen manda; si no hay, la de Lugar
            $sql = "SELECT l.idLugar, l.nombre, IFNULL(li.archivo, l.imagen) AS imagen
                    FROM Lugar l
                    LEFT JOIN LugarImagen li ON li.idLugar = l.idLugar AND li.activa = 1";
            return $this->ejecutarConsulta($sql, "los lugares");
        }

        public function obtenerPersonajes(){
            $sql = "SELECT * FROM Personaje";
            return $this->ejecutarConsulta($sql, "los personajes");
        }

        public function obtenerDialogos(){
            $sql = "SELECT * FROM Dialogos";
            return $this->ejecutarConsulta($sql, "los diálogos");
        }

        public function obtenerOpciones(){
            $sql = "SELECT * FROM Opciones";
            return $this->ejecutarConsulta($sql, "las opciones");
        }

        public function obtenerMisiones(){
            $sql = "SELECT * FROM Misiones";
            return $this->ejecutarConsulta($sql, "las misiones");
        }

        public function obtenerMisionesDialogos(){
            $sql = "SELECT * FROM MisionesDialogos";
            return $this->ejecutarConsulta($sql, "las misiones de los diálogos");
        }

        public function obtenerObjetos(){
            $sql = "SELECT * FROM Objeto";
            return $this->ejecutarConsulta($sql, "los objetos");
        }

        public function obtenerPartidas($usuario){
            $sql = "SELECT p.*
                    FROM Partida p
                    INNER JOIN Usuarios u ON p.idUsuario = u.idUsuario
                    WHERE u.jugador = ?";
            return $this->ejecutarConsulta($sql, "las partidas", $usuario);
        }

        public function obtenerPersonajesPartida($usuario){
            $sql = "SELECT ppl.*
                    FROM personajePartidaLugar ppl
                    INNER JOIN Partida p ON ppl.idPartida = p.idPartida
                    INNER JOIN Usuarios u ON p.idUsuario = u.idUsuario
                    WHERE u.jugador = ?";
            return $this->ejecutarConsulta($sql, "los personajes de la partida", $usuario);
        }

        public function obtenerObjetosPartida($usuario){
            $sql = "SELECT po.*
                    FROM PartidaObjeto po
                    INNER JOIN Partida p ON po.idPartida = p.idPartida
                    INNER JOIN Usuarios u ON p.idUsuario = u.idUsuario
                    WHERE u.jugador = ?";
            return $this->ejecutarConsulta($sql, "los objetos de la partida", $usuario);
        }

        // Con get_result los números llegan como int y no como texto
        private function ejecutarConsulta($sql, $nombre, $usuario=null){
            try{
                $consulta = $this->conexion->prepare($sql);
                if($usuario !== null){
                    $consulta->bind_param("s", $usuario);
                }
                $consulta->execute();
                $resultado = $consulta->get_result();

                $filas = [];
                while ($fila = $resultado->fetch_assoc()) {
                    $filas[] = $fila;
                }

                $consulta->close();
                return $filas;

            }catch(mysqli_sql_exception $e){
                $this->error="Error al consultar " . $nombre . ": " . $e->getMessage();
                return false;
            }
        }
    }
?>
