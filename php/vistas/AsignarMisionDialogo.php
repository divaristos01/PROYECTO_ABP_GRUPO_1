
<?php
    $misiones = $datos['misiones'];
    $dialogos = $datos['dialogos'];
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Asignar diálogo a misión - Seven Days</title>
    <link rel="stylesheet" href="../css/estilos.css">
</head>
<body class="misiones-page">

    <main>

        <h1>ASIGNAR DIÁLOGO A MISIÓN</h1>

        <form action="index.php?controlador=CMisiones&metodo=asignarMisionDialogo" method="POST">

            <label for="mision">Selecciona una misión:</label>

            <select name="idMision" id="mision" required>

                <option value="">Selecciona una misión</option>

                <?php foreach ($misiones as $mision) { ?>

                    <option value="<?php echo $mision['idMision']; ?>">
                        <?php echo $mision['nombre']; ?>
                    </option>

                <?php } ?>

            </select>

            <br><br>

            <label for="dialogo">Selecciona un diálogo:</label>

            <select name="dialogo" id="dialogo" required>

                <option value="">Selecciona un diálogo</option>

                <?php foreach ($dialogos as $dialogo) { ?>

                    <option value="<?php echo $dialogo['idPersonaje'] . '-' . $dialogo['num_dialogo']; ?>">
                        <?php echo $dialogo['mensaje']; ?>
                    </option>

                <?php } ?>

            </select>

            <br><br>

            <button type="submit">ASIGNAR DIÁLOGO</button>

        </form>

        <br>

        <a href="./index.php?controlador=CMisiones&metodo=mostrarMenuMisiones">
            Volver al menú de misiones
        </a>

    </main>

</body>
</html>