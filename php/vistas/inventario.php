<?php $idPartida = (int)$datos['idPartida']; ?>
<!DOCTYPE html>
<html lang="es">
    
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Inventario - Seven Days</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="../css/estilos.css">
</head>

<body class="vista-inventario">

    <main class="inventario">

        <section class="zona-inventario">

            <h1 class="titulo">Inventario</h1>

            <div class="grilla" id="inventario-grilla" role="list" aria-label="Objetos del inventario"></div>

        </section>

        <section class="zona-personaje">

            <h2 class="nombre-personaje" id="nombre-personaje"></h2>

            <div class="retrato">
                <img id="imagen-personaje" src="../img/personaje-placeholder.svg" alt="Retrato del personaje">
            </div>

        </section>

        <p class="detalle-item" id="detalle-item" aria-live="polite"></p>

        <button class="volver" id="boton-volver" type="button"
                data-volver="index.php?controlador=CPartidas&metodo=mostrarVentanaJuego&idPartida=<?= $idPartida ?>">Volver</button>

    </main>

    <script type="module" src="../js/app.js"></script>

</body>

</html>
