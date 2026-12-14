<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MENSAJE</title>
    <link href="https://fonts.googleapis.com/css2?family=DotGothic16&family=Jersey+10&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../css/admin.css">
</head>
<body>
    <h1>RESULTADO</h1>

    <div class="admin-container">
        <aside class="admin-sidebar">
            <a href="index.php?controlador=CPersonajes&metodo=mostrarInfoPersonaje">PERSONAJES</a>
            <a href="index.php?controlador=CDialogos&metodo=mostrarInfoDialogos">DIÁLOGOS</a>
        </aside>

        <main class="admin-content">
            <div class="mensaje-panel">
                <?php   echo $datos   ?>
            </div>
            <a href="index.php?controlador=CPersonajes&metodo=mostrarInfoPersonaje">MENU PERSONAJES</a>
        </main>

        <a href="index.php?controlador=CPersonajes&metodo=mostrarInfoPersonaje" class="btn-volver">VOLVER</a>
    </div>
</body>
</html>