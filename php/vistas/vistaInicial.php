<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PERSONAJES</title>
    <link rel="stylesheet" href="../css/estilos.css">
</head>
<body class="admin-page">
    <header>
        <h1>VISUALIZACION DE PERSONAJES</h1>
    </header>

    <div class="admin-container">
        <aside class="admin-sidebar">
            <a href="./index.php?controlador=CPersonajes&metodo=mostrarInfoPersonaje" class="active">PERSONAJES</a>
            <a href="./index.php?controlador=CDialogos&metodo=mostrarInfoDialogos">MENU DIALOGOS</a>
            <a href="./index.php?controlador=CDialogos&metodo=mostrarAltaDialogo">ALTA DIALOGOS</a>
            <a href="./index.php?controlador=CObjetos&metodo=mostrarInfoObjetos">OBJETOS</a>
            <a href="./index.php?controlador=CObjetos&metodo=mostrarAltaObjeto">ALTA OBJETOS</a>
            <a href="./index.php?controlador=CLugares&metodo=mostrarInfoLugares">LUGARES</a>
            <a href="./index.php?controlador=CLugares&metodo=mostrarAltaLugar">ALTA LUGARES</a>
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
                            echo '<td><a href="index.php?controlador=CPersonajes&metodo=mostrarModificacionPersonaje&idPers=' . $fila['idPersonaje'] . '">MODIFICAR</a></td>';
                        echo "</tr>";
                    }
                ?>
            </table>
        </main>
    </div>
</body>
</html>