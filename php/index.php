<?php
    session_start();
    $controlador = $_GET["controlador"] ?? "CPartidas";
    $metodo      = $_GET["metodo"] ?? "mostrarLogin";

    $publicos = ["mostrarLogin", "mostrarRegistro", "mostrarBorrarCuenta",
                 "iniciarSesion", "iniciarSesionAdmin", "registrar", "borrarCuenta"];

    $esPublico = ($controlador === "CPartidas") && in_array($metodo, $publicos, true);

    if(!isset($_SESSION['usuario']) && !$esPublico){
        $controlador = "CPartidas";
        $metodo = "mostrarLogin";
    }

    require_once __DIR__ . "/controladores/" . $controlador . ".php";

    $CControlador = new $controlador;
    $datos = $CControlador->$metodo();

    include __DIR__ . "/" . $CControlador->vista;
?>