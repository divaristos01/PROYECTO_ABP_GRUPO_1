<?php
    require_once "modelos/MEscena.php";

    class CEscena{
        public $vista;

        public function obtenerDatos(){
            $objEscena=new Escena();
            $usuario=$_SESSION['usuario'];

            $datos=[
                "success"               => true,
                "Lugar"                 => $objEscena->obtenerLugares(),
                "Personaje"             => $objEscena->obtenerPersonajes(),
                "Dialogos"              => $objEscena->obtenerDialogos(),
                "Opciones"              => $objEscena->obtenerOpciones(),
                "Misiones"              => $objEscena->obtenerMisiones(),
                "MisionesDialogos"      => $objEscena->obtenerMisionesDialogos(),
                "Objeto"                => $objEscena->obtenerObjetos(),
                "Partida"               => $objEscena->obtenerPartidas($usuario),
                "personajePartidaLugar" => $objEscena->obtenerPersonajesPartida($usuario),
                "PartidaObjeto"         => $objEscena->obtenerObjetosPartida($usuario)
            ];

            $this->vista="vistas/json.php";
            return $datos;
        }
    }
?>
