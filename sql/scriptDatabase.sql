-- ============================================
-- BASE DE DATOS: SEVEN DAYS
-- OJO: borra la base de datos si ya existe
-- =============================================

SET NAMES utf8mb4;

USE isladesierta;


-- =============================================
-- 1. LUGAR
-- =============================================

CREATE TABLE Lugar (
    idLugar TINYINT UNSIGNED NOT NULL AUTO_INCREMENT,
    nombre VARCHAR(50) NOT NULL,
    imagen VARCHAR(50) NOT NULL,

    CONSTRAINT pk_lugar
        PRIMARY KEY (idLugar)

) ENGINE=InnoDB;


-- =============================================
-- 2. PERSONAJE
-- =============================================

CREATE TABLE Personaje (
    idPersonaje TINYINT UNSIGNED NOT NULL AUTO_INCREMENT,
    nombre VARCHAR(15) NOT NULL,
    -- LONGBLOB porque el diccionario pide varbinary(MAX)
    sprite LONGBLOB NOT NULL,

    CONSTRAINT pk_personaje
        PRIMARY KEY (idPersonaje)

) ENGINE=InnoDB;


-- =============================================
-- 3. DIALOGOS
-- =============================================

CREATE TABLE Dialogos (
    idPersonaje TINYINT UNSIGNED NOT NULL,
    num_dialogo SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
    mensaje VARCHAR(250) NOT NULL,

    CONSTRAINT pk_dialogos
        PRIMARY KEY (idPersonaje, num_dialogo),

    INDEX idx_dialogos_num (num_dialogo),

    CONSTRAINT fk_dialogos_personaje
        FOREIGN KEY (idPersonaje)
        REFERENCES Personaje(idPersonaje)
        ON DELETE CASCADE
        ON UPDATE CASCADE

) ENGINE=InnoDB;


-- =============================================
-- 4. OPCIONES
-- =============================================

CREATE TABLE Opciones (
    idPersonaje TINYINT UNSIGNED NOT NULL,
    num_dialogo SMALLINT UNSIGNED NOT NULL,
    idOpciones TINYINT UNSIGNED NOT NULL,
    contenido VARCHAR(30) NOT NULL,
    cambiarMision TINYINT UNSIGNED NULL,

    CONSTRAINT pk_opciones
        PRIMARY KEY (idPersonaje, num_dialogo, idOpciones),

    CONSTRAINT chk_id_opciones
        CHECK (idOpciones BETWEEN 1 AND 3),

    CONSTRAINT fk_opciones_dialogos
        FOREIGN KEY (idPersonaje, num_dialogo)
        REFERENCES Dialogos(idPersonaje, num_dialogo)
        ON DELETE CASCADE
        ON UPDATE CASCADE

) ENGINE=InnoDB;


-- =============================================
-- 5. MISIONES
-- =============================================

CREATE TABLE Misiones (
    idMision TINYINT UNSIGNED NOT NULL AUTO_INCREMENT,
    nombre VARCHAR(50) NOT NULL,

    CONSTRAINT pk_misiones
        PRIMARY KEY (idMision)

) ENGINE=InnoDB;


-- =============================================
-- 6. USUARIOS
-- =============================================

CREATE TABLE Usuarios (
    idUsuario SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
    jugador VARCHAR(50) NOT NULL,
    password VARCHAR(60) NOT NULL,
    esAdmin BOOLEAN NOT NULL,

    CONSTRAINT pk_usuarios
        PRIMARY KEY (idUsuario),

    -- para que no se repitan los nombres
    CONSTRAINT uq_usuarios_jugador
        UNIQUE (jugador)

) ENGINE=InnoDB;


-- =============================================
-- 7. MISIONESDIALOGOS
-- =============================================

CREATE TABLE MisionesDialogos (
    idMision TINYINT UNSIGNED NOT NULL,
    idPersonaje TINYINT UNSIGNED NOT NULL,
    num_dialogo SMALLINT UNSIGNED NOT NULL,

    CONSTRAINT pk_misionesdialogos
        PRIMARY KEY (idMision, idPersonaje, num_dialogo),

    CONSTRAINT fk_md_mision
        FOREIGN KEY (idMision)
        REFERENCES Misiones(idMision)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_md_dialogo
        FOREIGN KEY (idPersonaje, num_dialogo)
        REFERENCES Dialogos(idPersonaje, num_dialogo)
        ON DELETE CASCADE
        ON UPDATE CASCADE

) ENGINE=InnoDB;


-- =============================================
-- 8. PARTIDA
-- =============================================

CREATE TABLE Partida (
    idPartida SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
    tramos TINYINT UNSIGNED NOT NULL,
    diaSemana TINYINT UNSIGNED NOT NULL,
    ubicacion TINYINT UNSIGNED NOT NULL,
    idUsuario SMALLINT UNSIGNED NOT NULL,
    ramaHistoria TINYINT UNSIGNED NOT NULL,

    CONSTRAINT pk_partida
        PRIMARY KEY (idPartida),

    CONSTRAINT chk_tramos
        CHECK (tramos BETWEEN 1 AND 3),

    CONSTRAINT chk_diaSemana
        CHECK (diaSemana BETWEEN 1 AND 7),

    CONSTRAINT fk_partida_lugar
        FOREIGN KEY (ubicacion)
        REFERENCES Lugar(idLugar)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

    CONSTRAINT fk_partida_usuario
        FOREIGN KEY (idUsuario)
        REFERENCES Usuarios(idUsuario)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_partida_mision
        FOREIGN KEY (ramaHistoria)
        REFERENCES Misiones(idMision)
        ON DELETE RESTRICT
        ON UPDATE CASCADE

) ENGINE=InnoDB;


-- =============================================
-- 9. OBJETO
-- =============================================

CREATE TABLE Objeto (
    idObjeto TINYINT UNSIGNED NOT NULL AUTO_INCREMENT,
    nombre VARCHAR(40) NOT NULL,
    descripcion VARCHAR(500) NULL,
    sprite LONGBLOB NULL,

    CONSTRAINT pk_objeto
        PRIMARY KEY (idObjeto)

) ENGINE=InnoDB;


-- =============================================
-- 10. PERSONAJEPARTIDALUGAR
-- =============================================

CREATE TABLE personajePartidaLugar (
    idPartida SMALLINT UNSIGNED NOT NULL,
    idPersonaje TINYINT UNSIGNED NOT NULL,
    idLugar TINYINT UNSIGNED NOT NULL,
    vivo BOOLEAN NOT NULL,
    relacion TINYINT UNSIGNED NOT NULL,

    CONSTRAINT pk_personajePartidaLugar
        PRIMARY KEY (idPartida, idPersonaje),

    CONSTRAINT chk_relacion
        CHECK (relacion BETWEEN 0 AND 100),

    CONSTRAINT fk_ppl_partida
        FOREIGN KEY (idPartida)
        REFERENCES Partida(idPartida)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_ppl_personaje
        FOREIGN KEY (idPersonaje)
        REFERENCES Personaje(idPersonaje)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_ppl_lugar
        FOREIGN KEY (idLugar)
        REFERENCES Lugar(idLugar)
        ON DELETE CASCADE
        ON UPDATE CASCADE

) ENGINE=InnoDB;


-- =============================================
-- 11. PARTIDAOBJETO
-- =============================================

CREATE TABLE PartidaObjeto (
    idPartida SMALLINT UNSIGNED NOT NULL,
    idObjeto TINYINT UNSIGNED NOT NULL,
    estado TINYINT UNSIGNED NOT NULL,

    CONSTRAINT pk_partidaObjeto
        PRIMARY KEY (idPartida, idObjeto),

    CONSTRAINT chk_estado
        CHECK (estado BETWEEN 1 AND 3),

    CONSTRAINT fk_po_partida
        FOREIGN KEY (idPartida)
        REFERENCES Partida(idPartida)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_po_objeto
        FOREIGN KEY (idObjeto)
        REFERENCES Objeto(idObjeto)
        ON DELETE CASCADE
        ON UPDATE CASCADE

) ENGINE=InnoDB;


-- =============================================
-- 12. LUGARIMAGEN
-- =============================================

CREATE TABLE LugarImagen (
    idImagen SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
    idLugar TINYINT UNSIGNED NOT NULL,
    archivo VARCHAR(50) NOT NULL,
    activa BOOLEAN NULL,

    CONSTRAINT pk_lugarimagen
        PRIMARY KEY (idImagen),

    CONSTRAINT uq_lugarimagen_archivo
        UNIQUE (idLugar, archivo),

    -- Solo una imagen activa por lugar (las demás van a NULL)
    CONSTRAINT uq_lugarimagen_activa
        UNIQUE (idLugar, activa),

    CONSTRAINT chk_lugarimagen_activa
        CHECK (activa IS NULL OR activa = 1),

    CONSTRAINT fk_lugarimagen_lugar
        FOREIGN KEY (idLugar)
        REFERENCES Lugar(idLugar)
        ON DELETE CASCADE
        ON UPDATE CASCADE

) ENGINE=InnoDB;


-- =============================================
-- FK de cambiarMision (aquí porque Misiones se crea después)
-- =============================================

ALTER TABLE Opciones
    ADD CONSTRAINT fk_opciones_mision
        FOREIGN KEY (cambiarMision)
        REFERENCES Misiones(idMision)
        ON DELETE SET NULL
        ON UPDATE CASCADE;


-- =============================================
-- PERSONAJES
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
-- IMÁGENES DE LOS LUGARES
-- =============================================
INSERT INTO LugarImagen (idLugar, archivo, activa) VALUES
(1, 'playa.png', 1),
(2, 'restos_avion.png', 1),
(3, 'selva.png', 1),
(4, 'manantial.png', 1),
(5, 'cueva.png', 1),
(6, 'acantilado.png', 1);

-- =============================================
-- OBJETOS
-- =============================================
-- El lugar y la probabilidad de cada objeto están en js/datos/api.json
INSERT INTO Objeto (idObjeto, nombre, descripcion, sprite) VALUES
(1, 'Bengala', 'Una bengala de emergencia del avión. Solo sirve una vez.', 'items/bengala.png'),
(2, 'Mechero', 'Un mechero encontrado entre las rocas. Imprescindible para el fuego.', 'items/mechero.png'),
(3, 'Botiquin', 'Un botiquin con vendas y desinfectante.', 'items/botiquin.png'),
(4, 'Hacha', 'Un hacha para cortar madera y construir la balsa.', 'items/hacha.png'),
(5, 'Mapa nautico', 'Muestra una ruta de barcos que pasa cerca de la isla.', 'items/mapa_nautico.png'),
(6, 'Radio rota', 'Una radio estropeada. Quiza alguien pueda repararla.', 'items/radio_rota.png'),
(7, 'Coco', 'Un coco caído de una palmera. Tiene agua dentro.', 'items/coco.png'),
(8, 'Caña de pescar', 'Una caña improvisada con un palo y un hilo del avión.', 'items/cana_pescar.png'),
(9, 'Cigarros', 'Un paquete de cigarros algo húmedo de la tienda del avión.', 'items/cigarros.png'),
(10, 'Cerveza', 'Una lata de cerveza caliente que ha sobrevivido al accidente.', 'items/cerveza.png'),
(11, 'Espejo de bolsillo', 'Un espejo pequeño. También sirve para hacer señales con el sol.', 'items/espejo.png'),
(12, 'Palo', 'Un palo largo y recto. Útil para casi todo.', 'items/palo.png'),
(13, 'Flor', 'Una flor tropical de colores muy vivos.', 'items/flor.png'),
(14, 'Brújula', 'Una brújula vieja. La aguja todavía marca el norte.', 'items/brujula.png'),
(15, 'Joyas', 'Unas joyas antiguas escondidas entre las piedras de la cueva.', 'items/joyas.png'),
(16, 'Catalejo', 'Un catalejo oxidado. Desde el acantilado se ve muy lejos.', 'items/catalejo.png');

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
(1, 28, 'La radio funciona y mi mensaje ha llegado a la patrulla. Naturalmente, ha sido gracias a mi mediación.'),
-- DIALOGOS DE AMBIENTE (sin opciones)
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
(4, 85, 'Rajoy tumbado y nosotros mirando al horizonte. Siete días aquí y nada ha cambiado.'),
-- DIA 1: dos decisiones más para llegar a 3
(1, 86, 'Ya que estamos aquí, habrá que organizarse. Propongo que alguien busque comida, que alguien busque agua y que yo lo supervise todo. ¿Qué te parece?'),
(4, 87, 'Esta noche alguien tiene que vigilar el fuego. Yo ya he trabajado bastante por hoy. ¿Te ofreces tú o se lo pedimos a Rajoy?');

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
(25, 2, 25), (26, 2, 26), (27, 4, 27), (28, 1, 28),
-- Dialogos de ambiente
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
(19, 2, 83), (19, 3, 84), (19, 4, 85),
-- Decisiones extra del dia 1
(1, 1, 86), (1, 4, 87);

-- =============================================
-- OPCIONES (cambiarMision = misión a la que lleva)
-- =============================================
INSERT INTO Opciones (idPersonaje, num_dialogo, idOpciones, contenido, cambiarMision) VALUES
-- Dia 1
(2, 1, 1, 'Hacer recuento con Metrika', 2),
(2, 1, 2, 'Registrar el avión con Ester', 3),
(2, 1, 3, 'Situar a Barajas', 4),
-- Dia 2
(2, 2, 1, 'Ir a la selva con Metrika', 5),
(2, 2, 2, 'Racionar y esperar', 7),
(2, 2, 3, 'Pedir ayuda a Rajoy', 6),
(4, 3, 1, 'Guardar la Bengala', 6),
(4, 3, 2, 'Repartir el Botiquín', 5),
(4, 3, 3, 'Seguir buscando con Ester', 7),
(3, 4, 1, 'Escucharle con paciencia', 5),
(3, 4, 2, 'Seguirle la corriente', 7),
(3, 4, 3, 'Ignorarle', 6),
-- Dia 3
(1, 5, 1, 'Llenar todo y volver', 8),
(1, 5, 2, 'Investigar los ruidos', 9),
(1, 5, 3, 'Exigir a Rajoy que ayude', 10),
(1, 6, 1, 'Aceptar su trato', 9),
(1, 6, 2, 'Rechazarlo', 10),
(1, 6, 3, 'Contárselo a Metrika', 8),
(4, 7, 1, 'Guardar el Mechero', 9),
(4, 7, 2, 'Seguir hacia el Acantilado', 10),
(4, 7, 3, 'Volver a la playa', 8),
-- Dia 4
(2, 8, 1, 'Salvar el fuego', 11),
(2, 8, 2, 'Asegurar los suministros', 12),
(2, 8, 3, 'Ayudar a Barajas', 13),
(4, 9, 1, 'Mudarse a la Cueva', 12),
(4, 9, 2, 'Quedarse en la playa', 11),
(4, 9, 3, 'Dividir el grupo', 13),
(4, 10, 1, 'Apoyar a Ester', 13),
(4, 10, 2, 'Apoyar a Rajoy', 12),
(4, 10, 3, 'Pedir calma', 11),
-- Dia 5
(2, 11, 1, 'Convencer a Ester', 14),
(2, 11, 2, 'Dejar que se vaya a la balsa', 15),
(2, 11, 3, 'Aceptar el plan de Metrika', 14),
(4, 12, 1, 'Ayudar a Ester', 15),
(4, 12, 2, 'Escuchar a Metrika', 14),
(4, 12, 3, 'Trabajar a escondidas', 16),
(3, 13, 1, 'Compartir el mapa', 14),
(3, 13, 2, 'Guardarlo para ti', 16),
(3, 13, 3, 'Dárselo a Metrika', 15),
-- Dia 6
(2, 14, 1, 'Enfrentarlo ante todos', 17),
(2, 14, 2, 'Hablar con él a solas', 18),
(2, 14, 3, 'Registrar sus cosas', 19),
(3, 15, 1, 'Dejar que Metrika la repare', 18),
(3, 15, 2, 'Reclamársela a Rajoy', 17),
(3, 15, 3, 'Descartarla', 19),
(4, 16, 1, 'Retenerlos', 17),
(4, 16, 2, 'Dejarlos ir', 23),
(4, 16, 3, 'Ir con ellos', 19),
-- Dia 7
(2, 17, 1, 'Salvar a quien confía en ti', 25),
(2, 17, 2, 'Priorizar al grupo entero', 20),
(2, 17, 3, 'Actuar solo', 23),
(4, 18, 1, 'Elegir quién sube', 21),
(4, 18, 2, 'Subir todos', 27),
(4, 18, 3, 'Cederla y quedarte', 26),
(1, 19, 1, 'Gritar y agitar los brazos', 24),
(1, 19, 2, 'Probar la radio', 28),
(1, 19, 3, 'Rendirte', 22),
-- Dia 1 (extra): solo cambian la relación
(1, 86, 1, 'Buscar comida', NULL),
(1, 86, 2, 'Buscar agua con Metrika', NULL),
(1, 86, 3, 'Que trabaje él', NULL),
(4, 87, 1, 'Vigilo yo el fuego', NULL),
(4, 87, 2, 'Que lo vigile Rajoy', NULL),
(4, 87, 3, 'Hacer turnos todos', NULL);
