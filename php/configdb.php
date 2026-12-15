<?php
    // DOCUMENT_ROOT es httpdocs, así que su carpeta padre es la raíz
    $envPath = dirname($_SERVER['DOCUMENT_ROOT']) . '/.env';

    if (!file_exists($envPath)) {
        die("No se encuentra el archivo .env");
    }

    foreach (file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
        if (strpos($line, '=') === false || strpos($line, '#') === 0) continue;
        list($k, $v) = explode('=', $line, 2);
        $_ENV[trim($k)] = trim($v);
    }

    define('SERVIDOR', $_ENV['DB_SERVIDOR']);
    define('BBDD',     $_ENV['DB_BBDD']);
    define('USUARIO',  $_ENV['DB_USUARIO']);
    define('PASSWORD', $_ENV['DB_PASSWORD']);

    class Conexion {
        public $conexion;

        public function __construct() {
            $this->conexion = new mysqli(SERVIDOR, USUARIO, PASSWORD, BBDD);
            $this->conexion->set_charset('utf8mb4');
        }
    }