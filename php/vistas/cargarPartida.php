<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="../css/estilos.css">
<title>Cargar Partida</title>
</head>
<body id="cargar-partida">
    <main>

        <section id="usuario">
            <p>Usuario: <?php echo htmlspecialchars($_SESSION['usuario']); ?></p>
        </section>

        <section id="partidas">
            <h2>Cargar Partida</h2>
            <?php
                if (empty($datos)) {
                    echo "<p>No tienes partidas guardadas.</p>";
                    $datos = [];
                }

                foreach ($datos as $fila) {

                    $tramo = "";
                    $ubicacion = "";

                    switch ($fila["tramos"]) {
                        case 1:
                            $tramo = "Mañana";
                            break;
                        case 2:
                            $tramo = "Tarde";
                            break;
                        case 3:
                            $tramo = "Noche";
                            break;
                    }

                    switch ($fila["ubicacion"]) {
                        case 1:
                            $ubicacion = "Playa";
                            break;
                        case 2:
                            $ubicacion = "Restos del avión";
                            break;
                        case 3:
                            $ubicacion = "Selva";
                            break;
                        case 4:
                            $ubicacion = "Manantial";
                            break;
                        case 5:
                            $ubicacion = "Cueva";
                            break;
                        case 6:
                            $ubicacion = "Acantilado";
                            break;
                    }

                    echo "<a href='index.php?controlador=CPartidas&metodo=mostrarVentanaJuego&idPartida=" .
                        (int)$fila["idPartida"] . "&cargar=1'>"
                        . " DÍA " .
                        (int)$fila["diaSemana"] . " - " .
                        $tramo . " - " .
                        $ubicacion .
                        "</a><br>";
                }
            ?>

            <?php
                // Si vienes del juego, Volver te devuelve a la partida
                $enlaceVolver = "./index.php?controlador=CPartidas&metodo=mostrarMenu";
                if (isset($_GET["volver"]) && $_GET["volver"] == "juego" && isset($_GET["idPartida"])) {
                    $enlaceVolver = "./index.php?controlador=CPartidas&metodo=mostrarVentanaJuego&idPartida=" . (int)$_GET["idPartida"];
                }
            ?>
            <a href="<?php echo $enlaceVolver; ?>">Volver</a>

        </section>

    </main>
</body>
</html>
