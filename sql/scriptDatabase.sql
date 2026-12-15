
-- ============================================
-- BASE DE DATOS: SEVEN DAYS
-- =============================================

CREATE DATABASE IF NOT EXISTS isladesierta
CHARACTER SET utf8mb4
COLLATE utf8mb4_spanish_ci;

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
    sprite VARCHAR(50) NOT NULL,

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
        PRIMARY KEY (idUsuario)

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
-- INSERTAR PERSONAJES
-- =============================================

INSERT INTO Personaje (nombre, sprite) VALUES
('Rajoy', 'rajoy.png'),
('Metrika', 'metrika.png'),
('Barajas', 'barajas.png'),
('Ester Expósito', 'ester_exposito.png');


-- =============================================
-- INSERTAR UN DIALOGO POR PERSONAJE
-- =============================================

INSERT INTO Dialogos (idPersonaje, mensaje) VALUES
(1, 'Cuanto peor mejor para todos y cuanto peor para todos mejor.'),
(2, 'Aquí hay que organizarse si queremos sobrevivir.'),
(3, 'Yo solo digo que esto tiene muy mala pinta.'),
(4, 'No pienso quedarme aquí esperando a que nos rescaten.');