<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <h1>MENU DE DIALOGOS</h1>
        <a href="../VISTAS/vistaAlta.html">ALTA DIALOGOS</a>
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
                        echo '<td><a href="../VISTAS/vistaModDia.php?numD=' . $fila['num_dialogo'] . '&idPers=' . $fila['idPersonaje'] . '">MODIFICAR</a></td>';
                        echo '<td><a href="../PROCESOS/index.php?controlador=CDialogos&metodo=modificarDialogo&numD=' . $fila['num_dialogo'] . '&idPers=' . $fila['idPersonaje'] . '">ELIMINAR</a></td>';
                    echo "</tr>";
                }
            ?>
        </table>
    </main>
</body>
</html>