<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ALTA</title>
    <link href="https://fonts.googleapis.com/css2?family=DotGothic16&family=Jersey+10&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../../css/admin.css">
</head>
<body>
    <h1>MODIFICAR DIÁLOGO</h1>

    <div class="admin-container">
        <aside class="admin-sidebar">
            <a href="../index.php?controlador=CPersonajes&metodo=mostrarInfoPersonaje">PERSONAJES</a>
            <a href="../index.php?controlador=CDialogos&metodo=mostrarInfoDialogos" class="active">DIÁLOGOS</a>
        </aside>

        <main class="admin-content">
            <h1>EDITAR MENSAJE</h1>
            <form action="../index.php?controlador=CDialogos&metodo=modificarDialogo" method="post">
                <input type="hidden" name="numD" value="<?php echo $_GET['numD']; ?>">
                <input type="hidden" name="idPers" value="<?php echo $_GET['idPers']; ?>">
                <input type="text" name="mensaje" placeholder="mensaje">
                <input type="submit">
            </form>
        </main>

        <a href="../index.php?controlador=CDialogos&metodo=mostrarInfoDialogos" class="btn-volver">VOLVER</a>
    </div>
</body>
</html>