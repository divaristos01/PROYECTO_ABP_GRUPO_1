<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MENU DIALOGOS</title>
    <link href="https://fonts.googleapis.com/css2?family=DotGothic16&family=Jersey+10&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../css/admin.css">
</head>
<body>
    <h1>MENU DE DIALOGOS</h1>
        <a href="vistas/vistaAlta.html">ALTA DIALOGOS</a>
    </header>
    <main>
        <table>
            <tr>
                <th>IDPERSONAJE</th>
                <th>NUM_DIALOGO</th>
                <th>MENSAJE</th>
            </tr>
            <?php
                while($fila=$datos->fetch_array()){
                    echo "<tr>";
                        echo "<td>" . $fila['idPersonaje'] . "</td>";
                        echo "<td>" . $fila['num_dialogo'] . "</td>";
                        echo "<td>" . $fila['mensaje'] . "</td>";
                        echo '<td><a href="vistas/vistaModDia.php?numD=' . $fila['num_dialogo'] . '&idPers=' . $fila['idPersonaje'] . '">MODIFICAR</a></td>';
                        echo '<td><a href="index.php?controlador=CDialogos&metodo=eliminarDialogo&numD=' . $fila['num_dialogo'] . '&idPers=' . $fila['idPersonaje'] . '">ELIMINAR</a></td>';
                    echo "</tr>";
                }
            ?>
        </table>
    </main>
</body>
</html>