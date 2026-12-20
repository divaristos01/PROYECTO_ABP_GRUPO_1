<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MODIFICACION LUGAR</title>
    <link rel="stylesheet" href="../css/estilos.css">
</head>
<body class="admin-page">
    <h1>MODIFICAR LUGAR</h1>

    <div class="admin-container">
        <aside class="admin-sidebar">
            <a href="./index.php?controlador=CPersonajes&metodo=mostrarInfoPersonaje">PERSONAJES</a>
            <a href="./index.php?controlador=CDialogos&metodo=mostrarInfoDialogos">MENU DIALOGOS</a>
            <a href="./index.php?controlador=CDialogos&metodo=mostrarAltaDialogo">ALTA DIALOGOS</a>
            <a href="./index.php?controlador=CObjetos&metodo=mostrarInfoObjetos">OBJETOS</a>
            <a href="./index.php?controlador=CObjetos&metodo=mostrarAltaObjeto">ALTA OBJETOS</a>
            <a href="./index.php?controlador=CLugares&metodo=mostrarInfoLugares" class="active">LUGARES</a>
            <a href="./index.php?controlador=CLugares&metodo=mostrarAltaLugar">ALTA LUGARES</a>
        </aside>

        <main class="admin-content">
            <?php
                if($datos['mensaje']!==""){
                    echo "<p><strong>" . $datos['mensaje'] . "</strong></p>";
                }
            ?>

            <h1>MODIFICACION</h1>
            <form action="./index.php?controlador=CLugares&metodo=modificarLugar" method="post">
                <input type="hidden" name="idLugar" value="<?php echo $datos['idLugar']; ?>">
                <input type="text" name="nombre" placeholder="nombre" maxlength="50" value="<?php echo $datos['nombre']; ?>" required>
                <input type="submit" value="Modificar">
            </form>

            <h1>IMAGENES DEL LUGAR</h1>
            <table>
                <tr>
                    <th>IDIMAGEN</th>
                    <th>IMAGEN</th>
                    <th>ESTADO</th>
                    <th>ACTIVAR</th>
                    <th>ELIMINAR</th>
                </tr>
                <?php
                    if(count($datos['imagenes'])==0){
                        echo '<tr><td colspan="5">ESTE LUGAR TODAVIA NO TIENE IMAGENES</td></tr>';
                    }
                    foreach($datos['imagenes'] as $fila){
                        $url='index.php?controlador=CLugares&idLugar=' . $datos['idLugar'] . '&idImagen=' . $fila['idImagen'] . '&metodo=';
                        echo "<tr>";
                            echo "<td>" . $fila['idImagen'] . "</td>";
                            echo '<td><img src="../img/lugares/' . $fila['archivo'] . '" alt="imagen" width="160"></td>';
                            if($fila['activa']==1){
                                echo "<td>ACTIVA</td>";
                                echo "<td>-</td>";
                            }else{
                                echo "<td>INACTIVA</td>";
                                echo '<td><a href="' . $url . 'activarImagen">ACTIVAR</a></td>';
                            }
                            echo '<td><a href="' . $url . 'eliminarImagen" onclick="return confirm(\'¿Eliminar esta imagen?\');">ELIMINAR</a></td>';
                        echo "</tr>";
                    }
                ?>
            </table>

            <h1>AÑADIR IMAGENES</h1>
            <form action="./index.php?controlador=CLugares&metodo=subirImagenes" method="POST" enctype="multipart/form-data">
                <input type="hidden" name="idLugar" value="<?php echo $datos['idLugar']; ?>">
                <input type="file" name="imagenes[]" accept="image/png,image/jpeg,image/webp" multiple required>
                <input type="submit" value="Subir">
            </form>
        </main>

        <a href="./index.php?controlador=CLugares&metodo=mostrarInfoLugares" class="btn-volver">VOLVER</a>
    </div>
</body>
</html>
