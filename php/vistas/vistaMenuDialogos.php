<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MENU DIALOGOS</title>
    <link rel="stylesheet" href="../css/estilos.css">
</head>
<body class="admin-page">
    <header>
        <h1>MENU DE DIALOGOS</h1>
    </header>

    <div class="admin-container">
        <aside class="admin-sidebar">
            <a href="./index.php?controlador=CPersonajes&metodo=mostrarInfoPersonaje">PERSONAJES</a>
            <a href="./index.php?controlador=CDialogos&metodo=mostrarInfoDialogos" class="active">MENU DIALOGOS</a>
            <a href="./index.php?controlador=CDialogos&metodo=mostrarAltaDialogo">ALTA DIALOGOS</a>
            <a href="./index.php?controlador=CObjetos&metodo=mostrarInfoObjetos">OBJETOS</a>
            <a href="./index.php?controlador=CObjetos&metodo=mostrarAltaObjeto">ALTA OBJETOS</a>
            <a href="./index.php?controlador=CLugares&metodo=mostrarInfoLugares">LUGARES</a>
            <a href="./index.php?controlador=CLugares&metodo=mostrarAltaLugar">ALTA LUGARES</a>
        </aside>

        <main class="admin-content">
            <h1>MENU DE DIALOGOS</h1>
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
                            echo '<td><a href="index.php?controlador=CDialogos&metodo=mostrarModificacionDialogo&numD=' . $fila['num_dialogo'] . '&idPers=' . $fila['idPersonaje'] . '">MODIFICAR</a></td>';
                            echo '<td><a href="index.php?controlador=CDialogos&metodo=eliminarDialogo&numD=' . $fila['num_dialogo'] . '&idPers=' . $fila['idPersonaje'] . '">ELIMINAR</a></td>';
                        echo "</tr>";
                    }
                ?>
            </table>
        </main>

        <a href="index.php?controlador=CPartidas&metodo=mostrarMenu" class="btn-volver">VOLVER</a>
    </div>
</body>
</html>