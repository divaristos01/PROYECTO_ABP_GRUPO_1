<?php
    session_start();
    $esLogin = isset($_GET["metodo"]) && $_GET["metodo"] === "mostrarLogin";

    if(!$esLogin){
        if(!isset($_POST['usuario'])){
            if(!isset($_SESSION['usuario'])){
                session_abort();
                header("Location: ./vistas/login.html");
                exit;
            }
        }
    }
    if(isset($_GET["controlador"])){
        $controlador=$_GET["controlador"];
    }else{
        $controlador="CPartidas";
    }

    //método por defecto
    if(isset($_GET["metodo"])){
        $metodo=$_GET["metodo"];
    }else{
        $metodo="mostrarLogin";
    }

    require_once "controladores/" . $controlador . ".php";

    $CControlador=new $controlador;
    $datos=$CControlador->$metodo();

    include $CControlador->vista;
?>
