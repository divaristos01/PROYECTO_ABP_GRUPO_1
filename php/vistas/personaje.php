<?php
$idPartida = (int)$datos['partida']['idPartida'];
$idPersonaje = (int)$datos['idPersonaje'];
$nombre = $datos['nombre'];
$sprite = $datos['sprite'];
$relacion = max(0, min(100, (int)$datos['relacion']));
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= htmlspecialchars($nombre, ENT_QUOTES, 'UTF-8') ?></title>
    <link rel="stylesheet" href="../css/estilos.css">
</head>
<body class="vista-personaje">
    <header><h1><?= htmlspecialchars($nombre, ENT_QUOTES, 'UTF-8') ?></h1></header>
    <main>
        <section id="ficha">
            <aside id="gustos">
                <h2>Le gusta:</h2>
                <ul>
                    <?php foreach ($datos['gustos'] as $gusto): ?>
                        <li><?= htmlspecialchars($gusto, ENT_QUOTES, 'UTF-8') ?></li>
                    <?php endforeach; ?>
                </ul>
            </aside>
            <article id="retrato">
                <img src="../img/<?= htmlspecialchars($sprite, ENT_QUOTES, 'UTF-8') ?>" alt="<?= htmlspecialchars($nombre, ENT_QUOTES, 'UTF-8') ?>">
            </article>
            <h2 id="titulo-relacion">Relación</h2>
            <div id="relacion">
                <div id="barra">
                    <div id="nivel" style="height: <?= $relacion ?>%"></div>
                </div>
                <p id="porcentaje"><?= $relacion ?>%</p>
            </div>
        </section>
        <div id="volver">
            <a href="index.php?controlador=CPartidas&metodo=mostrarRelaciones&idPartida=<?= $idPartida ?>">Volver</a>
        </div>
    </main>
</body>
</html>
