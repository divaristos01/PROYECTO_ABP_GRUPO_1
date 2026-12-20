<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>LUGARES</title>
    <link rel="stylesheet" href="../css/estilos.css">
</head>
<body class="admin-page">
    <header>
        <h1>VISUALIZACION DE LUGARES</h1>
    </header>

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
            <h1>LISTADO DE LUGARES</h1>
            <table>
                <tr>
                    <th>IDLUGAR</th>
                    <th>NOMBRE</th>
                    <th>IMAGEN ACTIVA</th>
                    <th>Nº IMAGENES</th>
                    <th>MODIFICAR</th>
                    <th>ELIMINAR</th>
                </tr>
                <?php
                    if(count($datos)==0){
                        echo '<tr><td colspan="6">NO HAY LUGARES DISPONIBLES</td></tr>';
                    }
                    foreach($datos as $fila){
                        echo "<tr>";
                            echo "<td>" . $fila['idLugar'] . "</td>";
                            echo "<td>" . $fila['nombre'] . "</td>";
                            if($fila['activa']){
                                echo '<td><img src="../img/lugares/' . $fila['activa'] . '" alt="imagen" width="160"></td>';
                            }else{
                                echo "<td>SIN IMAGEN ACTIVA</td>";
                            }
                            echo "<td>" . $fila['total'] . "</td>";
                            echo '<td><a href="index.php?controlador=CLugares&metodo=mostrarModificacionLugar&idLugar=' . $fila['idLugar'] . '">MODIFICAR</a></td>';
                            echo '<td><a href="index.php?controlador=CLugares&metodo=eliminarLugar&idLugar=' . $fila['idLugar'] . '" onclick="return confirm(\'¿Eliminar el lugar y todas sus imágenes?\');">ELIMINAR</a></td>';
                        echo "</tr>";
                    }
                ?>
            </table>
        </main>

        <a href="index.php?controlador=CPartidas&metodo=mostrarMenu" class="btn-volver">VOLVER</a>
    </div>
</body>
</html>
