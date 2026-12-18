<?php
$idPartida = (int)$datos['partida']['idPartida'];
$personajes = $datos['personajes'] ?? [];
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>RELACIONES</title>
    <link rel="stylesheet" href="../css/estilos.css">
</head>
<body class="vista-relaciones">
    <header><h1>Relaciones</h1></header>
    <main>
        <section id="personajes">
            <?php if (empty($personajes)): ?>
                <p class="sin-personajes">No hay personajes asociados a esta partida.</p>
            <?php else: ?>
                <?php foreach ($personajes as $personaje): ?>
                    <?php
                        $id = (int)$personaje['idPersonaje'];
                        $nombre = $personaje['nombre'];
                        $sprite = $personaje['sprite'];
                        $relacion = max(0, min(100, (int)$personaje['relacion']));
                    ?>
                    <article class="personaje" id="personaje-<?= $id ?>">
                        <a href="index.php?controlador=CPartidas&metodo=mostrarPersonaje&idPartida=<?= $idPartida ?>&idPersonaje=<?= $id ?>">
                            <img src="../img/<?= htmlspecialchars($sprite, ENT_QUOTES, 'UTF-8') ?>" alt="<?= htmlspecialchars($nombre, ENT_QUOTES, 'UTF-8') ?>">
                            <span><?= htmlspecialchars($nombre, ENT_QUOTES, 'UTF-8') ?></span>
                            <span class="relacion-resumen">Relación: <?= $relacion ?>%</span>
                        </a>
                    </article>
                <?php endforeach; ?>
            <?php endif; ?>
            <div id="volver">
                <a href="index.php?controlador=CPartidas&metodo=mostrarVentanaJuego&idPartida=<?= $idPartida ?>">Volver</a>
            </div>
        </section>
    </main>
</body>
</html>
