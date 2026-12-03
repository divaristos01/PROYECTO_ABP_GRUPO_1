<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MENSAJE</title>
    <link href="https://fonts.googleapis.com/css2?family=DotGothic16&family=Jersey+10&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../../CSS/admin.css">
</head>
<body>

    <h1>NOTIFICACIÓN</h1>

    <div class="admin-container">
        <div class="admin-sidebar">
            <a href="../PROCESOS/index.php?controlador=CPersonajes&metodo=mostrarInfoPersonaje">Personajes</a>
            <a href="../PROCESOS/index.php?controlador=CDialogos&metodo=mostrarInfoDialogos">Diálogos</a>
        </div>

        <div class="admin-content">
            <div class="mensaje-panel">
                <p><?php echo $datos; ?></p>
                <br>
                <a href="../PROCESOS/index.php?controlador=CPersonajes&metodo=mostrarInfoPersonaje" class="btn-volver" style="position: static; margin-top: 20px;">Volver al menú</a>
            </div>
        </div>
    </div>

</body>
</html>