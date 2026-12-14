<?php
    session_start();
    if(!isset($_POST['usuario'])){
        if(!isset($_SESSION['usuario'])){
            session_abort();
            echo "No has iniciado sesion aún";
            header("Location: ./vistas/login.html");
            exit;
        }
    }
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

    include $CControlador->vista;
?>