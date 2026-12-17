-- =============================================
-- DIALOGOS DE AMBIENTE (num_dialogo 29 a 85)
-- Frases sin opciones de los personajes que no tienen la decision
-- de la mision. No gastan tramo: solo se cierran haciendo clic.
-- Ejecutar en phpMyAdmin sobre la BD isladesierta ya creada.
-- (Tambien estan incluidos en scriptDatabase.sql)
-- =============================================

USE isladesierta;

INSERT INTO Dialogos (idPersonaje, num_dialogo, mensaje) VALUES
-- Mision 1: Despertar en la isla
(1, 29, 'Hemos naufragado, que es lo que pasa cuando un avión no llega a su destino. Yo me quedo a la sombra, que alguien tiene que pensar.'),
(3, 30, 'Este cangrejo dice que no es el primer avión que cae aquí. Bueno, lo dice con las pinzas, pero se le entiende.'),
(4, 31, 'Yo ya estoy registrando los restos del avión. Mientras otros duermen, aquí trabajamos las de siempre.'),
-- Mision 2: El recuento
(1, 32, 'Somos cuatro, y si contamos bien seguimos siendo cuatro. Las cuentas claras y el agua para quien la encuentre.'),
(3, 33, 'Yo cuento cinco: nosotros cuatro y el cangrejo. Él también tiene sed, eh.'),
(4, 34, '¿Racionar? Seguro que al final racionamos las mismas y otros se beben el doble.'),
-- Mision 3: Los restos del avion
(1, 35, 'Una bengala y un botiquín. Lo importante no es quién los encuentra, sino quién decide qué se hace con ellos. Y eso, modestamente, lo decido yo.'),
(2, 36, 'Bien visto lo del botiquín. Apúntalo todo: lo que tenemos, lo que falta y quién lo usa. Sin orden, esto no dura ni tres días.'),
(3, 37, 'En el avión había un asiento con mi nombre. Bueno, con un número, pero yo sé que era el mío. Me lo he traído de recuerdo.'),
-- Mision 4: El simplon
(1, 38, 'Lo de los cocos no es una mala idea. Es una idea, y como idea, es mala. Pero dejémosle, que así no molesta.'),
(2, 39, 'Barajas lleva toda la mañana tirando cocos al agua. No sé si reírme o preocuparme por las provisiones.'),
(4, 40, 'Mientras Barajas juega con los cocos, yo sigo buscando cosas útiles. Ya veréis quién os saca de aquí.'),
-- Mision 5: El manantial
(2, 41, 'Agua dulce, por fin. Pero esos ruidos entre los árboles no me gustan nada. No bebáis sin hervirla primero.'),
(3, 42, 'Los ruidos son un jabalí. O un mono. O mi tío Paco, que también se perdió una vez. Yo le llamaría, por si acaso.'),
(4, 43, 'Un manantial, y lo descubre Rajoy tumbado. Claro, el mérito siempre para el que no suda.'),
-- Mision 6: El trato de Rajoy
(2, 44, 'Rajoy va ofreciendo tratos a todo el mundo. Ten cuidado: en sus acuerdos, el que trabaja siempre eres tú.'),
(3, 45, 'Rajoy me ha ofrecido un trato a mí también. Yo le he dado un coco y él me ha dado las gracias. Creo que he ganado.'),
(4, 46, '¿Una alianza con Rajoy? Eso no es una alianza, es explotación con buenos modales.'),
-- Mision 7: La costa
(1, 47, 'Un mechero. Ahora tenemos fuego, que es casi tan importante como tener a alguien que lo encienda. Yo superviso.'),
(2, 48, 'Con el mechero podremos hervir agua y hacer fuego de noche. Guardadlo bien, no tenemos otro.'),
(3, 49, 'He visto un barco en el horizonte. Ah, no, era una gaviota. Pero tenía forma de barco, de verdad.'),
-- Mision 8: La noche del temporal
(1, 50, 'Esto es un temporal, y los temporales son así: llueve, sopla el viento y después escampa. Yo me quedo donde no llueva.'),
(3, 51, 'El árbol me ha dicho que la tormenta pasará pronto. Bueno, no me ha dicho nada, pero ha movido mucho las ramas.'),
(4, 52, 'Si me hubierais hecho caso con el refugio, ahora no estaríamos empapados. Pero nada, aquí mandan otros.'),
-- Mision 9: La Cueva
(1, 53, 'Una cueva es un sitio muy estratégico para reflexionar. Se está seco y nadie te pide que hagas nada.'),
(2, 54, 'La cueva nos protege de la lluvia, pero desde ahí nadie verá una señal. Hay que pensarlo bien.'),
(3, 55, 'En la cueva hay dibujos en la pared. Seguro que los hice yo en mi otra vida. Ese de ahí soy yo con un mamut.'),
-- Mision 10: La pelea
(1, 56, 'Yo no discuto. Escucho, reflexiono y, si hace falta, sigo escuchando. Que grite ella, que tiene más energía.'),
(2, 57, 'Si seguimos peleándonos, no llegamos al final de la semana. Necesitamos a todos, aunque algunos trabajen menos.'),
(3, 58, 'No os peleéis, que el cangrejo se pone nervioso. Mirad, ya se ha escondido debajo de una piedra.'),
-- Mision 11: El fuego de senal
(1, 59, 'Una hoguera muy grande, sí. Cuanto más grande sea, más se verá. Es así de sencillo, aunque no lo parezca.'),
(3, 60, 'Yo pongo las piedras en círculo, que así lo hacían en mi pueblo. Bueno, allí hacían barbacoas, pero sirve igual.'),
(4, 61, '¿Esperar a que alguien vea humo? Mientras vosotros apiláis leña, yo pienso en cómo salir de aquí de verdad.'),
-- Mision 12: La balsa
(1, 62, 'Una balsa es un barco pequeño, y un barco pequeño es una balsa. Yo la apoyo, siempre que no tenga que remar.'),
(2, 63, 'He visto los nudos de la balsa y no me fío. Si el mar se pone feo, esa cosa no aguanta ni diez minutos.'),
(3, 64, 'Yo ya he navegado en una balsa como esa. Bueno, era un colchón hinchable en la piscina, pero flotaba muy bien.'),
-- Mision 13: El mapa nautico
(1, 65, 'Un mapa es un papel que dice dónde están las cosas. Si sabemos leerlo, mejor. Si no, también es un papel.'),
(2, 66, 'Si ese mapa marca rutas de barcos, puede salvarnos. Déjame verlo antes de que Barajas lo use de servilleta.'),
(4, 67, 'Claro, tenía que encontrarlo Barajas. Yo me paso el día buscando y la suerte se la lleva el que pasaba por ahí.'),
-- Mision 14: El secreto de Rajoy
(1, 68, '¿Una radio? Yo no he visto ninguna radio. Y si la he visto, no la he escondido. Y si la he escondido, era por precaución.'),
(3, 69, 'Rajoy estaba entre las rocas hablando solo. Yo también hablo solo, pero no escondo cosas. Bueno, cocos sí.'),
(4, 70, '¡Lo sabía! Los de arriba siempre se guardan lo mejor para ellos. Esa radio es de todos.'),
-- Mision 15: La radio rota
(1, 71, 'Esa radio no es mía, ni de nadie. Es una radio, y como todas las radios, a veces funciona y a veces no.'),
(2, 72, 'Le faltan un par de cables, pero creo que puedo repararla. Necesito tiempo y que nadie la toque.'),
(4, 73, 'Una radio escondida desde el primer día. Mientras nosotros pasábamos sed, alguien jugaba a los secretos.'),
-- Mision 16: El grupo se rompe
(1, 74, 'Me voy con Ester, sí, pero no porque me vaya, sino porque alguien tiene que acompañarla. Es una cuestión de responsabilidad.'),
(2, 75, 'Si Ester se va sola, la perdemos. Y si nos dividimos, nadie nos verá cuando pase la patrulla.'),
(3, 76, 'Si todos se van, yo me quedo con el cangrejo. Él nunca me ha abandonado. Bueno, una vez, pero volvió.'),
-- Mision 17: La senal
(1, 77, 'Hoy pasa la patrulla. O pasa o no pasa, pero si pasa, que nos vea. Eso es lo que yo siempre he defendido.'),
(3, 78, '¡Yo agito los brazos! ¡Y los pies! Bueno, los pies no, que me caigo. Pero los brazos con mucha fuerza.'),
(4, 79, 'No me fío de una hoguera. Si la patrulla no la ve, mi balsa es la única salida que nos queda.'),
-- Mision 18: La balsa al mar
(1, 80, 'En la balsa caben los que caben. Los que no caben, no caben. Es una cuestión de espacio, no de política.'),
(2, 81, 'Esas olas son demasiado grandes. Si salimos ahora, la balsa vuelca antes de llegar a ningún sitio.'),
(3, 82, 'Yo subo el último, que soy muy caballero. O el primero, que me da miedo quedarme solo. Decidid vosotros.'),
-- Mision 19: La espera
(2, 83, 'Sentarse a esperar no es un plan. Si la patrulla pasa hoy, tenemos que hacer algo, lo que sea.'),
(3, 84, 'Yo tengo la radio y los cocos preparados. Si falla una cosa, probamos la otra. Ese es mi plan B. Y mi plan A.'),
(4, 85, 'Rajoy tumbado y nosotros mirando al horizonte. Siete días aquí y nada ha cambiado.');

INSERT INTO MisionesDialogos (idMision, idPersonaje, num_dialogo) VALUES
(1, 1, 29),  (1, 3, 30),  (1, 4, 31),
(2, 1, 32),  (2, 3, 33),  (2, 4, 34),
(3, 1, 35),  (3, 2, 36),  (3, 3, 37),
(4, 1, 38),  (4, 2, 39),  (4, 4, 40),
(5, 2, 41),  (5, 3, 42),  (5, 4, 43),
(6, 2, 44),  (6, 3, 45),  (6, 4, 46),
(7, 1, 47),  (7, 2, 48),  (7, 3, 49),
(8, 1, 50),  (8, 3, 51),  (8, 4, 52),
(9, 1, 53),  (9, 2, 54),  (9, 3, 55),
(10, 1, 56), (10, 2, 57), (10, 3, 58),
(11, 1, 59), (11, 3, 60), (11, 4, 61),
(12, 1, 62), (12, 2, 63), (12, 3, 64),
(13, 1, 65), (13, 2, 66), (13, 4, 67),
(14, 1, 68), (14, 3, 69), (14, 4, 70),
(15, 1, 71), (15, 2, 72), (15, 4, 73),
(16, 1, 74), (16, 2, 75), (16, 3, 76),
(17, 1, 77), (17, 3, 78), (17, 4, 79),
(18, 1, 80), (18, 2, 81), (18, 3, 82),
(19, 2, 83), (19, 3, 84), (19, 4, 85);
