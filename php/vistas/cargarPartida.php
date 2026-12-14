<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link href="https://fonts.googleapis.com/css2?family=DotGothic16&family=Jersey+10&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../css/cargarPartida.css">
    <title>Cargar Partida</title>
</head>
<body>
    <main>

        <section>
            <p>Usuario: <?php echo $_SESSION['usuario'] ?></p>
        </section>

        <section>
            <h2>Cargar Partida</h2>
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
                        $fila["idPartida"] . "'>" 
                        ." DÍA " .
                        $fila["diaSemana"] . " - " .
                        $tramo . " - " .
                        $ubicacion .
                        "</a><br>";
                }
            ?>

            <a href="./vistas/menu.html">Volver</a>

        </section>

    </main>

</body>
</html>
