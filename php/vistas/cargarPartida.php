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
                            $ubicacion = "Orilla";
                            break;
                        case 2:
                            $ubicacion = "Bosque";
                            break;
                        case 3:
                            $ubicacion = "Mar";
                            break;
                        case 4:
                            $ubicacion = "Campamento";
                            break;
                    }

                    // El enlace pasa por index.php: el controlador CPartidas recoge el
                    // idPartida y lo lleva a la vista ventanaJuego.
                    echo "<a href='index.php?controlador=CPartidas&metodo=mostrarVentanaJuego&idPartida=" .
                        (int)$fila["idPartida"] . "&cargar=1'>"
                        . " DÍA " .
                        (int)$fila["diaSemana"] . " - " .
                        $tramo . " - " .
                        $ubicacion .
                        "</a><br>";
                }
            ?>

            <a href="./index.php?controlador=CPartidas&metodo=mostrarMenu">Volver</a>

        </section>

    </main>
</body>
</html>
