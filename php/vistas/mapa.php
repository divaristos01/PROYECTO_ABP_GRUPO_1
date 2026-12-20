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

<body id="ventana-juego">

    <main>

        <section id="mapa">

            <p id="mapaAyuda">Elige a dónde quieres ir</p>

            <div id="mapaImagen">
                <img src="../img/Mapa.png" alt="Mapa de la isla">
                <div id="mapaLugares"></div>
            </div>

            <a id="mapaVolver" href="index.php?controlador=CPartidas&metodo=mostrarVentanaJuego&idPartida=<?= $idPartida ?>">Volver</a>
        </section>

        <script type="module" src="../js/app.js"></script>

    </main>

</body>
</html>
