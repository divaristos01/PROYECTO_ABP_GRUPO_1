
<?php
    require_once "configdb.php";

    class Partidas extends Conexion{
        public $error="";

        public function guardarPartida($datos, $jugador){
            try{
                $this->conexion->begin_transaction();

                $p = $datos['partida'];
                if($p['idPartida'] == 0){
                    $id = $this->insertarPartida($p, $jugador);
                }else{
                    $id = $this->actualizarPartida($p, $jugador);
                }

                $this->guardarPersonajes($id, $datos['personajes']);
                $this->guardarObjetos($id, $datos['objetos']);

                $this->conexion->commit();
                return $id;

            }catch(Exception $e){
                $this->conexion->rollback();  // si algo falla no se guarda nada a medias
                $this->error = "Error al guardar: " . $e->getMessage();
                return false;
            }
        }

        private function insertarPartida($p, $jugador){
            $consulta = $this->conexion->prepare(
                "INSERT INTO Partida (idUsuario, tramos, diaSemana, ubicacion, ramaHistoria)
                SELECT idUsuario, ?, ?, ?, ? FROM Usuarios WHERE jugador=?");
            $consulta->bind_param("iiiis", $p['tramos'], $p['diaSemana'], $p['ubicacion'], $p['ramaHistoria'], $jugador);
            $consulta->execute();
            return $this->conexion->insert_id;
        }

        private function actualizarPartida($p, $jugador){
            // Para que nadie guarde encima de una partida de otro
            $consulta = $this->conexion->prepare(
                "SELECT idPartida FROM Partida WHERE idPartida=?
                AND idUsuario=(SELECT idUsuario FROM Usuarios WHERE jugador=?)");
            $consulta->bind_param("is", $p['idPartida'], $jugador);
            $consulta->execute();
            if(!$consulta->get_result()->fetch_assoc()){
                throw new Exception("Esa partida no es tuya o no existe.");
            }

            $consulta = $this->conexion->prepare(
                "UPDATE Partida SET tramos=?, diaSemana=?, ubicacion=?, ramaHistoria=? WHERE idPartida=?");
            $consulta->bind_param("iiiii", $p['tramos'], $p['diaSemana'], $p['ubicacion'], $p['ramaHistoria'], $p['idPartida']);
            $consulta->execute();
            return $p['idPartida'];
        }

        private function guardarPersonajes($id, $personajes){
            $consulta = $this->conexion->prepare("DELETE FROM personajePartidaLugar WHERE idPartida=?");
            $consulta->bind_param("i", $id);
            $consulta->execute();

            $consulta = $this->conexion->prepare(
                "INSERT INTO personajePartidaLugar (idPartida, idPersonaje, idLugar, vivo, relacion)
                VALUES (?, ?, ?, ?, ?)");
            foreach($personajes as $x){
                $consulta->bind_param("iiiis", $id, $x['idPersonaje'], $x['idLugar'], $x['vivo'], $x['relacion']);
                $consulta->execute();
            }
        }

        private function guardarObjetos($id, $objetos){
            $consulta = $this->conexion->prepare("DELETE FROM PartidaObjeto WHERE idPartida=?");
            $consulta->bind_param("i", $id);
            $consulta->execute();

            $consulta = $this->conexion->prepare(
                "INSERT INTO PartidaObjeto (idPartida, idObjeto, estado) VALUES (?, ?, ?)");
            foreach($objetos as $o){
                $consulta->bind_param("iii", $id, $o['idObjeto'], $o['estado']);
                $consulta->execute();
            }
        }

        public function visualizarCargarPartidas(){
            $sql = "SELECT p.*
                    FROM Partida p
                    INNER JOIN Usuarios u ON p.idUsuario = u.idUsuario
                    WHERE u.jugador = ?";

            try{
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

            }catch(mysqli_sql_exception $e){
                $this->error="Error al consultar las partidas: " . $e->getMessage();
                return false;
            }
        }

        public function cargarPartida($idPartida){
            $sql="SELECT * FROM partida WHERE idPartida=?";

            try{
                $consulta = $this->conexion->prepare($sql);
                $consulta->bind_param("i", $idPartida);
                $consulta->execute();
                $resultado = $consulta->get_result();

                $partida = $resultado->fetch_assoc();
                $consulta->close();

                if(!$partida){
                    $this->error="No se ha encontrado la partida.";
                    return false;
                }

                return $partida;

            }catch(mysqli_sql_exception $e){
                $this->error="Error al cargar la partida: " . $e->getMessage();
                return false;
            }
        }

        public function borrarPartida($idPartida, $jugador){
            $sql="DELETE FROM Partida
                  WHERE idPartida=?
                  AND idUsuario=(SELECT idUsuario FROM Usuarios WHERE jugador=?)";

            try{
                $consulta = $this->conexion->prepare($sql);
                $consulta->bind_param("is", $idPartida, $jugador);
                $consulta->execute();
                $borradas = $consulta->affected_rows;
                $consulta->close();

                if($borradas == 0){
                    $this->error="No se ha encontrado la partida.";
                    return false;
                }

                return true;

            }catch(mysqli_sql_exception $e){
                $this->error="Error al borrar la partida: " . $e->getMessage();
                return false;
            }
        }

        public function iniciarSesion($usuario, $contrasena) {
            $sql = "SELECT * FROM Usuarios WHERE jugador = ?";

            try{
                $consulta = $this->conexion->prepare($sql);
                $consulta->bind_param("s", $usuario);
                $consulta->execute();
                $resultado = $consulta->get_result();

                if ($resultado->num_rows > 0) {
                    $fila = $resultado->fetch_assoc();

                    if (password_verify($contrasena, $fila['password'])) {
                        $consulta->close();
                        return true;
                    }
                }

                $consulta->close();
                $this->error="Usuario o contraseña incorrectos.";
                return false;

            }catch(mysqli_sql_exception $e){
                $this->error="Error al iniciar sesión: " . $e->getMessage();
                return false;
            }
        }

        public function borrarCuenta($usuario, $contrasena) {
            if (!$this->iniciarSesion($usuario, $contrasena)) {
                return false;
            }
            try{
                $consulta = $this->conexion->prepare("DELETE FROM Usuarios WHERE jugador = ?");
                $consulta->bind_param("s", $usuario);
                $consulta->execute();
                $consulta->close();
                return true;
            }catch(mysqli_sql_exception $e){
                $this->error="Error al borrar la cuenta: " . $e->getMessage();
                return false;
            }
        }

        public function registrarUsuario($usuario, $contrasena) {
            $sql = "INSERT INTO Usuarios (jugador, password, esAdmin) VALUES (?, ?, 0)";

            try{
                $contrasena = password_hash($contrasena, PASSWORD_DEFAULT);

                $consulta = $this->conexion->prepare($sql);
                $consulta->bind_param("ss", $usuario, $contrasena);
                $consulta->execute();
                $consulta->close();

                return true;

            }catch(mysqli_sql_exception $e){
                $codigo=$e->getCode();

                if($codigo==1062){
                    $this->error="Ya existe un usuario con ese nombre.";
                }elseif($codigo==1048){
                    $this->error="Falta un campo obligatorio.";
                }elseif($codigo==1406){
                    $this->error="El nombre de usuario o la contraseña son demasiado largos.";
                }else{
                    $this->error="Error al registrar el usuario: " . $e->getMessage();
                }

                return false;
            }
        }
    }
?>
