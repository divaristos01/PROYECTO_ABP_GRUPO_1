<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Modificar misión - Seven Days</title>
    <link rel="stylesheet" href="../css/estilos.css">
</head>
<body class="misiones-page">

    <main>
        <h1>MODIFICAR MISIÓN</h1>

        <form action="index.php?controlador=CMisiones&metodo=modificarMision" method="POST">

            <label for="mision">Selecciona la misión que quieres modificar:</label>

            <select name="idMision" id="mision" required>
                <option value="">Selecciona una misión</option>

                <?php foreach ($datos as $mision) { ?>
                    <option value="<?php echo $mision['idMision']; ?>">
                        <?php echo $mision['nombre']; ?>
                    </option>
                <?php } ?>

            </select>

            <br><br>

            <label for="nombre">Nuevo nombre:</label>
            <input type="text" name="nombre" id="nombre" required>

            <br><br>

            <button type="submit">MODIFICAR MISIÓN</button>

        </form>

        <br>

        <a href="./index.php?controlador=CMisiones&metodo=mostrarMenuMisiones">
            Volver al menú de misiones
        </a>
    </main>

</body>
</html>