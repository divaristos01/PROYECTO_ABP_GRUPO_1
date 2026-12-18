<?php $idPartida = (int)$datos['idPartida']; ?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Seven Days - Mapa</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="../css/estilos.css">
</head>

<body id="ventana-juego" class="vista-mapa">

    <header>
        <nav>
            <a href="index.php?controlador=CPartidas&metodo=mostrarMapa&idPartida=<?= $idPartida ?>">Mapa</a>
            <a>Misiones</a>
            <a>Mañana</a>
            <a href="index.php?controlador=CPartidas&metodo=visualizarCargarPartidas">Partida</a>
        </nav>
    </header>

    <main>

        <section class="mapa" id="mapa" data-id-partida="<?= $idPartida ?>">

            <p class="mapa-ayuda">Elige a dónde quieres ir</p>

            <div class="mapa-imagen">
                <img src="../img/Mapa.png" alt="Mapa de la isla">
                <div class="mapa-lugares" id="mapaLugares"></div>
            </div>

            <a class="mapa-volver" href="index.php?controlador=CPartidas&metodo=mostrarVentanaJuego&idPartida=<?= $idPartida ?>">Volver</a>
        </section>

        <script type="module" src="../js/app.js"></script>

    </main>

</body>
</html>
