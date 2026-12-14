<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MODIFICACION</title>
    <link href="https://fonts.googleapis.com/css2?family=DotGothic16&family=Jersey+10&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../../css/admin.css">
</head>
<body>
    <h1>MODIFICACION</h1>

    <div class="admin-container">
        <aside class="admin-sidebar">
            <a href="../index.php?controlador=CPersonajes&metodo=mostrarInfoPersonaje" class="active">PERSONAJES</a>
            <a href="../index.php?controlador=CDialogos&metodo=mostrarInfoDialogos">DIÁLOGOS</a>
        </aside>

        <main class="admin-content">
            <h1>MODIFICACION</h1>
            <form action="../index.php?controlador=CPersonajes&metodo=modificarPers" enctype="multipart/form-data" method="post">
                <input type="hidden" name="idPers" value="<?php echo $_GET['idPers']; ?>">
                <input type="text" name="nombre" placeholder="nombre">
                <input type="file" name="sprite" placeholder="sprite(acaba en .png)">
                <input type="submit">
            </form>
        </main>

        <a href="../index.php?controlador=CPersonajes&metodo=mostrarInfoPersonaje" class="btn-volver">VOLVER</a>
    </div>
</body>
</html>