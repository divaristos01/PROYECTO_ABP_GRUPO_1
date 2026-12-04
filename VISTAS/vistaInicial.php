<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PERSONAJES</title>
</head>
<body>
    <header>
        <h1>VISUALIZACION DE PERSONAJES</h1>
        <a href="../PROCESOS/index.php?controlador=CDialogos&metodo=mostrarInfoDialogos">MENU DIALOGOS</a>
    </header>
    <main>
        <table>
            <tr>
                <th>IDPERSONAJE</th>
                <th>NOMBRE</th>
                <th>IMAGEN</th>
            </tr>
            <?php
                while($fila=$datos->fetch_array()){
                    echo "<tr>";
                        echo "<td>" . $fila['idPersonaje'] . "</td>";
                        echo "<td>" . $fila['nombre'] . "</td>";
                        echo '<td><img src="' . $fila['sprite'] . '" alt="imagen"></td>';
                        echo '<td><a href="../VISTAS/vistaModPers.php?idPers='.$fila['idPersonaje'].'">MODIFICAR</a></td>';
                    echo "</tr>";
                }
            ?>
        </table>
    </main>
</body>
</html>