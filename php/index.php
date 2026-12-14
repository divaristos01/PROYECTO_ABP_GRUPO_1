<?php
    session_start();
    if(!isset($_POST['usuario'])){
        if(!isset($_SESSION['usuario'])){
            session_abort();
            require_once "controladores/CPartidas.php";
            $CControlador = new CPartidas();
            $CControlador->mostrarLogin();
            require_once $CControlador->vista;
            exit;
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
