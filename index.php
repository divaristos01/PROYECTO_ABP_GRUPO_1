<?php
    if(isset($_GET["controlador"])){
        $controlador=$_GET["controlador"];
    }else{
        $controlador="CPersonajes";
    }

    //método por defecto
    if(isset($_GET["metodo"])){
        $metodo=$_GET["metodo"];
    }else{
        $metodo="mostrarInfoPersonaje";
    }

    require_once "controlodores/" . $controlador . ".php";

    $CControlador=new $controlador;
    $datos=$CControlador->$metodo();

    include $CControlador->vista;
?>