<?php $idPartida = (int)$datos['idPartida']; ?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ester</title>
    <link rel="stylesheet" href="../css/estilos.css">
</head>
<body class="vista-personaje">
    <header>
        <h1>Ester</h1>
    </header>
    <main>
        <section id="ficha">
            <aside id="gustos">
                <h2>Le gusta:</h2>
                <ul>
                    <li>Flor</li>
                    <li>Espejo de bolsillo</li>
                    <li>Catalejo</li>
                </ul>
            </aside>

            <article id="retrato">
                <img src="../img/ester_exposito.png" alt="Ester">
            </article>

            <h2 id="titulo-relacion">Relación</h2>

            <div id="relacion">
                <div id="barra">
                    <div id="nivel"></div>
                </div>
                <p id="porcentaje">50%</p>
            </div>
        </section>

        <div id="volver">
            <a href="index.php?controlador=CPartidas&metodo=mostrarRelaciones&idPartida=<?= $idPartida ?>">Volver</a>
        </div>
    </main>
</body>
</html>