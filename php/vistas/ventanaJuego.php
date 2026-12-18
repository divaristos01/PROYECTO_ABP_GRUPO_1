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
            <a data-con-partida href="index.php?controlador=CPartidas&metodo=mostrarMapa&idPartida=<?= $idPartida ?>">Mapa</a>
            <a>Misiones</a>
            <a id="btnDia" href="index.php?controlador=CPartidas&metodo=mostrarVentanaJuego&idPartida=<?= $idPartida ?>">Mañana</a>
            <a id="btnGuardar" href="index.php?controlador=CPartidas&metodo=mostrarVentanaJuego&idPartida=<?= $idPartida ?>">Guardar</a>
            <a href="index.php?controlador=CPartidas&metodo=visualizarCargarPartidas">Partida</a>
        </nav>
    </header>

    <main>

        <section class="escena" id="escena">

            <div class="tiempo">
                <span id="reloj"></span>
                <button id="btnTramo">Pasar tramo</button>
            </div>

            <!-- Botones para hablar con cada personaje presente (los pinta VistaEscena.js) -->
            <div class="hablar" id="hablar" style="display:none"></div>

            <div class="personaje"></div>

            <div class="dialogos">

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

            <div class="descripcion" id="respuesta" style="display:none"></div>

        </section>

        <section class="opciones">

            <button type="button" data-con-partida
                    data-destino="index.php?controlador=CPartidas&metodo=mostrarInventario&idPartida=<?= $idPartida ?>">
                Inventario
            </button>

            <button type="button" data-con-partida
                    data-destino="index.php?controlador=CPersonajes&metodo=mostrarRelaciones&idPartida=<?= $idPartida ?>">
                Relaciones
            </button>

            <button type="button">
                Configuración
            </button>

        </section>

        <script type="module" src="../js/app.js"></script>

    </main>

</body>
</html>
