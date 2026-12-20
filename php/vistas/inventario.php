<?php $idPartida = (int)$datos['idPartida']; ?>
<!DOCTYPE html>
<html lang="es">
    
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Inventario - Seven Days</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="../css/estilos.css">
</head>

<body id="vista-inventario">

    <main id="inventario">

        <section id="zonaInventario">

            <h1 id="tituloInventario">Inventario</h1>

            <div id="inventario-grilla" role="list" aria-label="Objetos del inventario"></div>

        </section>

        <section id="zonaPersonaje">

            <h2 id="nombre-personaje"><?php
                if (isset($_SESSION['usuario'])) {
                    echo htmlspecialchars($_SESSION['usuario']);
                } else {
                    echo "Jugador";
                }
            ?></h2>

            <div id="retratoInventario">
                <img id="imagen-personaje" src="../img/jugador.png" alt="Retrato del personaje">
            </div>

        </section>

        <p id="detalle-item" aria-live="polite"></p>

        <button id="boton-volver" type="button">Volver</button>

    </main>

    <script type="module" src="../js/app.js"></script>

</body>

</html>
