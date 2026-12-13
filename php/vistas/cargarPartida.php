
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cargar Partida</title>
</head>
<body>

    <header>
        <nav>
            <button>Mapa</button>
            <button>Misiones</button>
            <button>Mañana</button>
            <button>Partida</button>
        </nav>
    </header>

    <main>

        <section>
            <p>Usuario: Juan</p>
        </section>

        <section>
            <?php
                foreach ($datos as $fila) {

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

                    echo "<a href='../index.php?controlador=CPartidas&metodo=cargarPartida&idPartida=" .
                        $fila["idPartida"] . "'>" .
                        $fila["idPartida"] . " - DÍA " .
                        $fila["diaSemana"] . " - " .
                        $tramo . " - " .
                        $ubicacion .
                        "</a><br>";
                }
            ?>

            <a href="./menuPrincipal.php">Volver</a>

        </section>

    </main>

</body>
</html>
