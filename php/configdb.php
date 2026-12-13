<?php
    mysqli_report(MYSQLI_REPORT_OFF);
    class Conexion{
        private $servidor='localhost';
        private $usuario='root';
        private $password='';
        private $bbdd='isladesierta';
        public $conexion;

        public function __construct(){
            $this->conexion=new mysqli($this->servidor, $this->usuario, $this->password, $this->bbdd);
        }
    }
?>