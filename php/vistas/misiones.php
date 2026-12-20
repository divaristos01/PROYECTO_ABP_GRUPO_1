<?php $idPartida = (int)$datos['idPartida']; ?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Misiones - Seven Days</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DotGothic16&family=Jersey+10&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../css/estilos.css">
</head>

<body id="vista-misiones">

    <main id="misiones">

        <section id="panelMisiones">

            <div class="columna-misiones">
                <h1 class="titulo-misiones">PENDIENTES</h1>
                <p id="ramaActual"></p>
                <ul class="lista-misiones" id="listaPendientes"></ul>
            </div>

            <div class="columna-misiones">
                <h1 class="titulo-misiones" id="tituloCompletadas">COMPLETADAS</h1>
                <ul class="lista-misiones" id="listaCompletadas"></ul>
            </div>

        </section>

        <a id="volverMisiones"
           href="index.php?controlador=CPartidas&metodo=mostrarVentanaJuego&idPartida=<?= $idPartida ?>">Volver</a>

    </main>

    <script type="module" src="../js/app.js"></script>

</body>
</html>
