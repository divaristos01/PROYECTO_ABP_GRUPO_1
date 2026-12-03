<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PERSONAJES</title>
    <link href="https://fonts.googleapis.com/css2?family=DotGothic16&family=Jersey+10&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../../CSS/admin.css">
</head>
<body>

    <h1>VISUALIZACION DE PERSONAJES</h1>

    <div class="admin-container">
        <div class="admin-sidebar">
            <a href="#" class="active">Personajes</a>
            <a href="../PROCESOS/index.php?controlador=CDialogos&metodo=mostrarInfoDialogos">Diálogos</a>
            <a href="#">Misiones</a>
            <a href="#">Ajustes</a>
        </div>

        <div class="admin-content">
            <table>
                <tr>
                    <th>IDPERSONAJE</th>
                    <th>NOMBRE</th>
                    <th>IMAGEN</th>
                    <th>ACCIONES</th>
                </tr>
                <?php
                    while($fila=$datos->fetch_array()){
                        echo "<tr>";
                            echo "<td>" . $fila['idPersonaje'] . "</td>";
                            echo "<td>" . $fila['nombre'] . "</td>";
                            echo '<td><img src="' . $fila['sprite'] . '" alt="imagen"></td>';
                            echo '<td><a href="">MODIFICAR</a></td>';
                        echo "</tr>";
                    }
                ?>
            </table>
        </div>
        
        <a href="../../index.html" class="btn-volver">Volver</a>
    </div>

</body>
</html>