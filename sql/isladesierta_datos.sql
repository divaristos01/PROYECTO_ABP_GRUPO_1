USE isladesierta;

-- INSERTAR PERSONAJES
-- =============================================

INSERT INTO Personaje (nombre, sprite) VALUES
('Rajoy', 'rajoy.png'),
('Metrika', 'metrika.png'),
('Barajas', 'barajas.png'),
('Ester Expósito', 'ester_exposito.png');
-- =============================================
-- LUGARES
-- =============================================
INSERT INTO Lugar (idLugar, nombre, imagen) VALUES
(1, 'Playa', 'playa.png'),
(2, 'Restos del avión', 'restos_avion.png'),
(3, 'Selva', 'selva.png'),
(4, 'Manantial', 'manantial.png'),
(5, 'Cueva', 'cueva.png'),
(6, 'Acantilado', 'acantilado.png');

-- =============================================
-- OBJETOS
-- =============================================
INSERT INTO Objeto (idObjeto, nombre, descripcion) VALUES
(1, 'Bengala', 'Una bengala de emergencia del avión. Solo sirve una vez.'),
(2, 'Mechero', 'Un mechero encontrado entre las rocas. Imprescindible para el fuego.'),
(3, 'Botiquin', 'Un botiquin con vendas y desinfectante.'),
(4, 'Hacha', 'Un hacha para cortar madera y construir la balsa.'),
(5, 'Mapa nautico', 'Muestra una ruta de barcos que pasa cerca de la isla.'),
(6, 'Radio rota', 'Una radio estropeada. Quiza alguien pueda repararla.');

-- =============================================
-- MISIONES
-- Dia 1: 1 | Dia 2: 2-4 | Dia 3: 5-7 | Dia 4: 8-10
-- Dia 5: 11-13 | Dia 6: 14-16 | Dia 7: 17-19 | Finales: 20-28
-- =============================================
INSERT INTO Misiones (idMision, nombre) VALUES
(1,  'Despertar en la isla'),
(2,  'El recuento'),
(3,  'Los restos del avión'),
(4,  'El simplon'),
(5,  'El manantial'),
(6,  'El trato de Rajoy'),
(7,  'La costa'),
(8,  'La noche del temporal'),
(9,  'La Cueva'),
(10, 'La pelea'),
(11, 'El fuego de senal'),
(12, 'La balsa'),
(13, 'El mapa nautico'),
(14, 'El secreto de Rajoy'),
(15, 'La radio rota'),
(16, 'El grupo se rompe'),
(17, 'La senal'),
(18, 'La balsa al mar'),
(19, 'La espera'),
(20, 'FINAL A: Rescate'),
(21, 'FINAL B: Solos en el mar'),
(22, 'FINAL C: Silencio'),
(23, 'FINAL D: Traicion'),
(24, 'FINAL E: El heroe inesperado'),
(25, 'FINAL F: Rescate a medias'),
(26, 'FINAL G: La isla es nuestra'),
(27, 'FINAL H: Mar adentro'),
(28, 'FINAL I: La radio');

-- =============================================
-- DIALOGOS (num_dialogo = idMision)
-- =============================================
INSERT INTO Dialogos (idPersonaje, num_dialogo, mensaje) VALUES
-- DIA 1
(2, 1, 'Despertad, estamos en una isla y el avión está destrozado. Barajas habla con un cangrejo, Ester protesta por la injusticia de clase y Rajoy reflexiona a la sombra. ¿Por dónde empezamos?'),
-- DIA 2
(2, 2, 'Somos cuatro, unas latas y una botella de agua. Sin agua dulce no duramos. Yo voy a la selva a buscar un manantial. ¿Alguien me acompaña o racionamos y esperamos?'),
(4, 3, 'Mira lo que he encontrado: una bengala y un botiquín. Yo lo habría hallado antes si me hubierais hecho caso. Esto pasa cuando mandan los de siempre.'),
(3, 4, 'Yo aquí ya estuve, en otra vida. Lo recuerdo todo: hay que lanzar cocos al mar para que los peces avisen a un barco. Funciona, me lo dijo un amigo.'),
-- DIA 3
(1, 5, 'Un manantial, qué hallazgo tan oportuno. Lo estratégico sería que otro lo resuelva, pero se oyen ruidos entre los árboles y no pienso ser yo quien averigüe qué son.'),
(1, 6, 'Escucha, amigo: hagamos una alianza estratégica. Yo superviso el trabajo y tú lo ejecutas, y a cambio te debo un favor de la mayor importancia. No seas ingenuo.'),
(4, 7, 'Un mechero entre las rocas. Puro talento mío, claro. Pero de agua ni rastro, y yo no pienso seguir caminando para que otros se lleven el mérito.'),
-- DIA 4
(2, 8, '¡Una tormenta! El fuego casi se apaga y Barajas está hablando con un árbol. No podemos con todo, ¡decidid rápido qué salvamos!'),
(4, 9, 'Esta cueva es segura, sí, pero está lejos del mar. Si nos escondemos aquí nadie nos verá. Yo digo que hay que ser visibles, no vivir como topos.'),
(4, 10, '¡Capitalista! Tú no has movido un dedo desde que llegamos y encima das lecciones. ¡Esto es una injusticia de clase y lo sabes!'),
-- DIA 5
(2, 11, 'Con leña y piedras haremos una señal que se vea desde el aire. Ester dice que esperar es rendirse, pero es nuestra mejor baza. ¿Me ayudas?'),
(4, 12, 'Yo construyo la balsa con el hacha, soy la mejor ingeniera que hay aquí. Metrika duda de que aguante, pero ella siempre duda de todo.'),
(3, 13, 'Mira lo que he pisado: un papel con rayas y flechas. Creo que es un mapa del tesoro. ¿O de barcos? Yo qué sé, pero lo he encontrado yo.'),
-- DIA 6
(2, 14, 'Alguien ha visto a Rajoy esconder una radio rota entre las rocas. Si es verdad, nos ha estado mintiendo desde el primer día. ¿Cómo lo afrontamos?'),
(3, 15, 'Oye, he encontrado una radio. Está rota, pero Rajoy se ha puesto blanco. ¿Será que no es suya? Metrika dice que igual se puede arreglar.'),
(4, 16, 'Yo me largo por mi cuenta, estoy harta de esperar. Rajoy dice que viene conmigo, aunque no sé si por mí o por escaquearse del trabajo.'),
-- DIA 7
(2, 17, 'Hoy pasa la patrulla. Estamos en el Acantilado con el fuego encendido. Que nos vean a todos o solo a los que tengamos cerca: tú decides.'),
(4, 18, 'La balsa está en el agua, pero las olas son enormes y no cabemos todos. Yo no me bajo, que conste, pero tú decides quién sube.'),
(1, 19, 'Aquí en la playa, tan tranquilos y sin ninguna señal. La patrulla pasará de largo, es una conclusión elemental. A menos que alguien haga algo sensato.'),
-- FINALES
(2, 20, 'Nos han visto. Nos recogen a los cuatro, lo hemos conseguido juntos. Aunque Rajoy ya va diciendo que fue idea suya.'),
(4, 21, 'La balsa aguanta. Los que confiáis en mí venís, los demás os quedáis. Es justicia, aunque a nadie le guste.'),
(1, 22, 'La patrulla ha pasado de largo. Silencio. Habría sido más sensato hacer algo, pero esa es solo mi humilde opinión.'),
(4, 23, 'Rajoy y yo nos vamos con la única señal. Lo siento, no hay sitio para todos. Que cada cual se las apañe.'),
(3, 24, '¡Cocos al agua! ¡Funciona, funciona! ¡La patrulla nos ve! Yo ya lo dije, os lo dije en otra vida.'),
(2, 25, 'Solo caben unos pocos. Los demás esperad al segundo barco. Perdonadme, prometo que volveré a por vosotros.'),
(2, 26, 'Has cedido la balsa y te quedas con los que no quieren irse. Con el tiempo, esta isla empieza a parecer un hogar.'),
(4, 27, 'La balsa no aguanta y se hunde. Nos rescatan horas después, empapados y sin hablar. Y la hice yo, que conste.'),
(1, 28, 'La radio funciona y mi mensaje ha llegado a la patrulla. Naturalmente, ha sido gracias a mi mediación.');

-- =============================================
-- MISIONES <-> DIALOGOS
-- =============================================
INSERT INTO MisionesDialogos (idMision, idPersonaje, num_dialogo) VALUES
(1, 2, 1),  (2, 2, 2),  (3, 4, 3),  (4, 3, 4),
(5, 1, 5),  (6, 1, 6),  (7, 4, 7),
(8, 2, 8),  (9, 4, 9),  (10, 4, 10),
(11, 2, 11), (12, 4, 12), (13, 3, 13),
(14, 2, 14), (15, 3, 15), (16, 4, 16),
(17, 2, 17), (18, 4, 18), (19, 1, 19),
(20, 2, 20), (21, 4, 21), (22, 1, 22), (23, 4, 23), (24, 3, 24),
(25, 2, 25), (26, 2, 26), (27, 4, 27), (28, 1, 28);

-- =============================================
-- OPCIONES (el comentario "-> N" indica la mision destino)
-- =============================================
INSERT INTO Opciones (idPersonaje, num_dialogo, idOpciones, contenido) VALUES
-- Dia 1
(2, 1, 1, 'Hacer recuento con Metrika'),    -- -> 2
(2, 1, 2, 'Registrar el avión con Ester'),   -- -> 3
(2, 1, 3, 'Situar a Barajas'),              -- -> 4
-- Dia 2
(2, 2, 1, 'Ir a la selva con Metrika'),     -- -> 5
(2, 2, 2, 'Racionar y esperar'),            -- -> 7
(2, 2, 3, 'Pedir ayuda a Rajoy'),           -- -> 6
(4, 3, 1, 'Guardar la Bengala'),            -- -> 6
(4, 3, 2, 'Repartir el Botiquín'),          -- -> 5
(4, 3, 3, 'Seguir buscando con Ester'),     -- -> 7
(3, 4, 1, 'Escucharle con paciencia'),      -- -> 5
(3, 4, 2, 'Seguirle la corriente'),         -- -> 7
(3, 4, 3, 'Ignorarle'),                     -- -> 6
-- Dia 3
(1, 5, 1, 'Llenar todo y volver'),          -- -> 8
(1, 5, 2, 'Investigar los ruidos'),         -- -> 9
(1, 5, 3, 'Exigir a Rajoy que ayude'),      -- -> 10
(1, 6, 1, 'Aceptar su trato'),              -- -> 9
(1, 6, 2, 'Rechazarlo'),                    -- -> 10
(1, 6, 3, 'Contárselo a Metrika'),          -- -> 8
(4, 7, 1, 'Guardar el Mechero'),            -- -> 9
(4, 7, 2, 'Seguir hacia el Acantilado'),    -- -> 10
(4, 7, 3, 'Volver a la playa'),             -- -> 8
-- Dia 4
(2, 8, 1, 'Salvar el fuego'),               -- -> 11
(2, 8, 2, 'Asegurar los suministros'),      -- -> 12
(2, 8, 3, 'Ayudar a Barajas'),              -- -> 13
(4, 9, 1, 'Mudarse a la Cueva'),            -- -> 12
(4, 9, 2, 'Quedarse en la playa'),          -- -> 11
(4, 9, 3, 'Dividir el grupo'),              -- -> 13
(4, 10, 1, 'Apoyar a Ester'),               -- -> 13
(4, 10, 2, 'Apoyar a Rajoy'),               -- -> 12
(4, 10, 3, 'Pedir calma'),                  -- -> 11
-- Dia 5
(2, 11, 1, 'Convencer a Ester'),            -- -> 14
(2, 11, 2, 'Dejar que se vaya a la balsa'), -- -> 15
(2, 11, 3, 'Aceptar el plan de Metrika'),   -- -> 14
(4, 12, 1, 'Ayudar a Ester'),               -- -> 15
(4, 12, 2, 'Escuchar a Metrika'),           -- -> 14
(4, 12, 3, 'Trabajar a escondidas'),        -- -> 16
(3, 13, 1, 'Compartir el mapa'),            -- -> 14
(3, 13, 2, 'Guardarlo para ti'),            -- -> 16
(3, 13, 3, 'Dárselo a Metrika'),            -- -> 15
-- Dia 6
(2, 14, 1, 'Enfrentarlo ante todos'),       -- -> 17
(2, 14, 2, 'Hablar con él a solas'),        -- -> 18
(2, 14, 3, 'Registrar sus cosas'),          -- -> 19
(3, 15, 1, 'Dejar que Metrika la repare'),  -- -> 18
(3, 15, 2, 'Reclamársela a Rajoy'),         -- -> 17
(3, 15, 3, 'Descartarla'),                  -- -> 19
(4, 16, 1, 'Retenerlos'),                   -- -> 17
(4, 16, 2, 'Dejarlos ir'),                  -- -> 23
(4, 16, 3, 'Ir con ellos'),                 -- -> 19
-- Dia 7
(2, 17, 1, 'Salvar a quien confía en ti'),  -- -> 25
(2, 17, 2, 'Priorizar al grupo entero'),    -- -> 20
(2, 17, 3, 'Actuar solo'),                  -- -> 23
(4, 18, 1, 'Elegir quién sube'),            -- -> 21
(4, 18, 2, 'Subir todos'),                  -- -> 27
(4, 18, 3, 'Cederla y quedarte'),           -- -> 26
(1, 19, 1, 'Gritar y agitar los brazos'),   -- -> 24
(1, 19, 2, 'Probar la radio'),              -- -> 28
(1, 19, 3, 'Rendirte');                     -- -> 22
