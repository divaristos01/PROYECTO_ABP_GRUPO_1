<?php
    $controlador=$_GET["controlador"];
    $metodo=$_GET["metodo"];

    require_once "../CONTROLADORES/" . $controlador . ".php";

    $CControlador=new $controlador;
    $datos=$CControlador->$metodo();

    include $CControlador->vista;
?>