<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="../css/estilos.css">
    <title>Borrar Partidas</title>
</head>
<body id="cargar-partida">
    <main>

        <section id="usuario">
            <p>Usuario: <?php echo $_SESSION['usuario']; ?></p>
        </section>

        <section id="partidas">
            <h2>Borrar partida</h2>
            <?php
                foreach ($datos as $fila) {

                    switch ($fila["tramos"]) {
                        case 1: $tramo = "Mañana"; break;
                        case 2: $tramo = "Tarde"; break;
                        case 3: $tramo = "Noche"; break;
                    }

                    switch ($fila["ubicacion"]) {
                        case 1: $ubicacion = "Playa"; break;
                        case 2: $ubicacion = "Restos del avión"; break;
                        case 3: $ubicacion = "Selva"; break;
                        case 4: $ubicacion = "Manantial"; break;
                        case 5: $ubicacion = "Cueva"; break;
                        case 6: $ubicacion = "Acantilado"; break;
                    }
                echo "<form method='post' action='./index.php?controlador=CPartidas&metodo=borrarPartida' onsubmit='return confirm(\"¿Seguro que quieres borrar esta partida?\")'>";
                echo "<input type='hidden' name='idPartida' value='" . $fila["idPartida"] . "'>";
                echo "<button type='submit'>DÍA " . $fila["diaSemana"] . " - " . $tramo . " - " . $ubicacion . "</button>";
                echo "</form><br>";
            }?>

            <a href="./index.php?controlador=CPartidas&metodo=mostrarMenu">Volver</a>

        </section>

    </main>

</body>
</html>