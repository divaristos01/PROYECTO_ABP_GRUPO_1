<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ALTA</title>
</head>
<body>
    <form action="../PROCESOS/index.php?controlador=CDialogos&metodo=modificarDialogo" method="post">
        <input type="hidden" name="numD" value="<?php echo $_GET['numD']; ?>">
        <input type="hidden" name="idPers" value="<?php echo $_GET['idPers']; ?>">
        <input type="text" name="mensaje" placeholder="mensaje">
        <input type="submit">
    </form>
</body>
</html>