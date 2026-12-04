<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MODIFICACION</title>
</head>
<body>
    <form action="../PROCESOS/index.php?controlador=CPersonajes&metodo=modificarPers" method="post">
        <input type="hidden" name="idPers" value="<?php echo $_GET['idPers']; ?>">
        <input type="text" name="nombre" placeholder="nombre">
        <input type="text" name="sprite" placeholder="sprite(acaba en .png)">
        <input type="submit">
    </form>
</body>
</html>