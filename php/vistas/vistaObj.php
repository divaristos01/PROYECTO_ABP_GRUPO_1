<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>OBJETOS</title>
    <link rel="stylesheet" href="../css/estilos.css">
</head>
<body class="admin-page">
    <header>
        <h1>VISUALIZACION DE OBJETOS</h1>
    </header>

    <div class="admin-container">
        <aside class="admin-sidebar">
            <a href="./index.php?controlador=CPersonajes&metodo=mostrarInfoPersonaje">PERSONAJES</a>
            <a href="./index.php?controlador=CDialogos&metodo=mostrarInfoDialogos">MENU DIALOGOS</a>
            <a href="./index.php?controlador=CDialogos&metodo=mostrarAltaDialogo">ALTA DIALOGOS</a>
            <a href="./index.php?controlador=CObjetos&metodo=mostrarInfoObjetos" class="active">OBJETOS</a>
            <a href="./index.php?controlador=CObjetos&metodo=mostrarAltaObjeto">ALTA OBJETOS</a>
            <a href="./index.php?controlador=CLugares&metodo=mostrarInfoLugares">LUGARES</a>
            <a href="./index.php?controlador=CLugares&metodo=mostrarAltaLugar">ALTA LUGARES</a>
        </aside>

        <main class="admin-content">
            <h1>LISTADO DE OBJETOS</h1>
            <table>
                <tr>
                    <th>IDOBJETO</th>
                    <th>NOMBRE</th>
                    <th>DESCRIPCION</th>
                    <th>IMAGEN</th>
                    <th>MODIFICAR</th>
                    <th>ELIMINAR</th>
                </tr>
                <?php
                    while($fila=$datos->fetch_array()){
                        echo "<tr>";
                            echo "<td>" . $fila['idObjeto'] . "</td>";
                            echo "<td>" . $fila['nombre'] . "</td>";
                            echo "<td>" . $fila['descripcion'] . "</td>";
                            echo '<td><img src="../img/items/' . $fila['sprite'] . '" alt="imagen"></td>';
                            echo '<td><a href="index.php?controlador=CObjetos&metodo=mostrarModificacionObjeto&idObjeto=' . $fila['idObjeto'] . '">MODIFICAR</a></td>';
                            echo '<td><a href="index.php?controlador=CObjetos&metodo=eliminarObjeto&idObjeto=' . $fila['idObjeto'] . '">ELIMINAR</a></td>';
                        echo "</tr>";
                    }
                ?>
            </table>
        </main>

        <a href="index.php?controlador=CPartidas&metodo=mostrarMenu" class="btn-volver">VOLVER</a>
    </div>
</body>
</html>
