<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MENU DIALOGOS</title>
    <link href="https://fonts.googleapis.com/css2?family=DotGothic16&family=Jersey+10&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../../CSS/admin.css">
</head>
<body>

    <h1>MENU DE DIALOGOS</h1>

    <div class="admin-container">
        <div class="admin-sidebar">
            <a href="../VISTAS/vistaInicial.php">Personajes</a>
            <a href="#" class="active">Diálogos</a>
            <a href="../VISTAS/vistaAlta.html">Alta Diálogos</a>
            <a href="#">Ajustes</a>
        </div>

        <div class="admin-content">
            <table>
                <tr>
                    <th>IDPERSONAJE</th>
                    <th>NUM_DIALOGO</th>
                    <th>MENSAJE</th>
                    <th>ACCIONES</th>
                </tr>
                <?php
                    while($fila=$datos->fetch_array()){
                        echo "<tr>";
                            echo "<td>" . $fila['idPersonaje'] . "</td>";
                            echo "<td>" . $fila['num_dialogo'] . "</td>";
                            echo "<td>" . $fila['mensaje'] . "</td>";
                            echo '<td><a href="">MODIFICAR</a> <a href="">ELIMINAR</a></td>';
                        echo "</tr>";
                    }
                ?>
            </table>
        </div>

        <a href="../../index.html" class="btn-volver">Volver</a>
    </div>

</body>
</html>