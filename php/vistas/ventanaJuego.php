<?php $idPartida = (int)$datos['idPartida']; ?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Seven Days</title>
    <link rel="stylesheet" href="../css/estilos.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DotGothic16&family=Jersey+10&display=swap" rel="stylesheet">
</head>

<body id="ventana-juego">

    <header>
        <nav>
            <a id="enlaceMapa" href="index.php?controlador=CPartidas&metodo=mostrarMapa&idPartida=<?= $idPartida ?>">Mapa</a>
            <a id="enlaceMisiones" href="index.php?controlador=CPartidas&metodo=mostrarMisiones&idPartida=<?= $idPartida ?>">Misiones</a>
            <a id="btnMenu" href="index.php?controlador=CPartidas&metodo=mostrarMenu">Menú principal</a>
            <a id="btnGuardar" href="index.php?controlador=CPartidas&metodo=mostrarVentanaJuego&idPartida=<?= $idPartida ?>">Guardar</a>
            <a id="enlaceCargar" href="index.php?controlador=CPartidas&metodo=visualizarCargarPartidas&volver=juego&idPartida=<?= $idPartida ?>">Cargar partida</a>
        </nav>
    </header>

    <main>

        <section id="escena">

            <div id="tiempo">
                <span id="reloj"></span>
                <button id="btnRecoger">Buscar objeto</button>
                <button id="btnDar">Dar objeto</button>
                <!-- Solo sale si hoy falta la misión -->
                <p id="avisoMision" style="display:none"></p>
            </div>

            <!-- Lo rellena VistaEscena.js al pulsar Dar objeto -->
            <div id="panelDar" style="display:none"></div>

            <div id="personajesEscena"></div>

            <div id="dialogos">

                <div class="dialogo" id="opcion1" style="display:none">
                    <span></span>
                    <p></p>
                </div>

                <div class="dialogo" id="opcion2" style="display:none">
                    <span></span>
                    <p></p>
                </div>

                <div class="dialogo" id="opcion3" style="display:none">
                    <span></span>
                    <p></p>
                </div>

            </div>

            <div id="respuesta" style="display:none"></div>

        </section>

        <section id="opciones">

            <!-- app.js les pone la partida actual -->
            <button type="button" id="btnInventario">Inventario</button>

            <button type="button" id="btnRelaciones">Relaciones</button>

        </section>

        <script type="module" src="../js/app.js"></script>

    </main>

</body>
</html>
