<?php $idPartida = (int)$datos['idPartida']; ?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>RAJOY</title>
    <link rel="stylesheet" href="../css/estilos.css">
</head>
<body class="vista-personaje">
    <header>
        <h1>Rajoy</h1>
    </header>
    <main>
        <section id="ficha">
            <aside id="gustos">
                <h2>Le gusta:</h2>
                <ul>
                    <li>Coco</li>
                    <li>Bengala</li>
                    <li>Caña de pescar</li>
                </ul>
            </aside>

            <article id="retrato">
                <img src="../img/rajoy.png" alt="Rajoy">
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