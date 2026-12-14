<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PERSONAJES</title>
    <link href="https://fonts.googleapis.com/css2?family=DotGothic16&family=Jersey+10&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../css/admin.css">
</head>
<body>
    <header>
        <h1>VISUALIZACION DE PERSONAJES</h1>
    </header>

    <div class="admin-container">
        <aside class="admin-sidebar">
            <a href="index.php?controlador=CPersonajes&metodo=mostrarInfoPersonaje" class="active">PERSONAJES</a>
            <a href="index.php?controlador=CDialogos&metodo=mostrarInfoDialogos">MENU DIALOGOS</a>
            <a href="vistas/vistaAlta.html">ALTA DIALOGOS</a>
        </aside>

        <main class="admin-content">
            <h1>VISUALIZACION DE PERSONAJES</h1>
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
                            echo '<td><img src="../img/' . $fila['sprite'] . '" alt="imagen"></td>';
                            echo '<td><a href="vistas/vistaModPers.php?idPers='.$fila['idPersonaje'].'">MODIFICAR</a></td>';
                        echo "</tr>";
                    }
                ?>
            </table>
        </main>
    </div>
</body>
</html>