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

    require_once "controladores/" . $controlador . ".php";

    $CControlador=new $controlador;
    $datos=$CControlador->$metodo();

    if(!empty($CControlador->vista)){
    include $CControlador->vista;
    }else{
    header("Content-Type: application/json; charset=utf-8");
    //echo json_encode($datos);
    var_dump($datos);
    }
?>