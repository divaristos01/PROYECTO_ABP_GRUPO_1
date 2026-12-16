<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Borrar misión - Seven Days</title>
    <link rel="stylesheet" href="../css/estilos.css">
</head>
<body class="misiones-page">

    <main>
        <h1>BORRAR MISIÓN</h1>

        <form action="index.php?controlador=CMisiones&metodo=borrarMision" method="POST">

            <label for="mision">Selecciona la misión que quieres borrar:</label>

            <select name="idMision" id="mision" required>
                <option value="">Selecciona una misión</option>

                <?php foreach ($datos as $mision) { ?>
                    <option value="<?php echo $mision['idMision']; ?>">
                        <?php echo $mision['nombre']; ?>
                    </option>
                <?php } ?>

            </select>

            <br><br>

            <button type="submit">BORRAR MISIÓN</button>

        </form>

        <br>

        <a href="./index.php?controlador=CMisiones&metodo=mostrarMenuMisiones">
            Volver al menú de misiones
        </a>
    </main>

</body>
</html>