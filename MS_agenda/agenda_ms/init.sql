-- Tabla: profesional
CREATE TABLE profesional (
    id_profesional UUID PRIMARY KEY,
    nombre VARCHAR(100),
    apellido VARCHAR(100),
    activo BOOLEAN,
    especialidad VARCHAR(100)
);

-- Tabla: consultorio
CREATE TABLE consultorio (
    num_consultorio UUID PRIMARY KEY,
    equipamiento TEXT,
    piso INT,
    centro_medico VARCHAR(100)
);

-- Tabla: tipo_estudio
CREATE TABLE tipo_estudio (
    id_tipo_estudio UUID PRIMARY KEY,
    nombre VARCHAR(100),
    duracion INT,
    descripcion TEXT,
    preparacion BOOLEAN
);

-- Tabla: disponibilidad
CREATE TABLE disponibilidad (
    id_dispo UUID PRIMARY KEY,
    id_profesional UUID,
    num_consultorio UUID,
    fecha_inicio TIMESTAMP,
    fecha_fin TIMESTAMP,
    estado VARCHAR(50),
    FOREIGN KEY (id_profesional) REFERENCES profesional(id_profesional),
    FOREIGN KEY (num_consultorio) REFERENCES consultorio(num_consultorio)
);

-- Tabla: turno
CREATE TABLE turno (
    id_turno UUID PRIMARY KEY,
    id_paciente UUID,
    id_profesional UUID,
    id_tipo_estudio UUID,
    fecha_hora TIMESTAMP,
    estado BOOLEAN,
    id_obra_social UUID,
    FOREIGN KEY (id_profesional) REFERENCES profesional(id_profesional),
    FOREIGN KEY (id_tipo_estudio) REFERENCES tipo_estudio(id_tipo_estudio)
);

-- Datos de prueba: profesionales
INSERT INTO profesional (id_profesional, nombre, apellido, activo, especialidad) VALUES
('11111111-1111-1111-1111-111111111111', 'Juan', 'Pérez', true, 'Cardiología'),
('22222222-2222-2222-2222-222222222222', 'María', 'García', true, 'Neurología');

-- Datos de prueba: consultorios
INSERT INTO consultorio (num_consultorio, equipamiento, piso, centro_medico) VALUES
('33333333-3333-3333-3333-333333333333', 'Electrocardiógrafo, tensiómetro', 1, 'Centro Médico Norte'),
('44444444-4444-4444-4444-444444444444', 'EEG, equipamiento neurológico', 2, 'Centro Médico Norte');

-- Datos de prueba: tipos de estudio
INSERT INTO tipo_estudio (id_tipo_estudio, nombre, duracion, descripcion, preparacion) VALUES
('55555555-5555-5555-5555-555555555555', 'Electrocardiograma', 30, 'Estudio de la actividad eléctrica del corazón', false),
('66666666-6666-6666-6666-666666666666', 'Electroencefalograma', 45, 'Registro de la actividad eléctrica cerebral', true),
('77777777-7777-7777-7777-777777777777', 'Consulta General', 20, 'Consulta médica general', false);

-- Datos de prueba: disponibilidad
INSERT INTO disponibilidad (id_dispo, id_profesional, num_consultorio, fecha_inicio, fecha_fin, estado) VALUES
('88888888-8888-8888-8888-888888888888', '11111111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333', '2025-03-20 09:00:00', '2025-03-20 10:00:00', 'disponible'),
('99999999-9999-9999-9999-999999999999', '11111111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333', '2025-03-20 10:00:00', '2025-03-20 11:00:00', 'disponible'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333', '2025-03-20 14:00:00', '2025-03-20 15:00:00', 'disponible'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '22222222-2222-2222-2222-222222222222', '44444444-4444-4444-4444-444444444444', '2025-03-20 09:00:00', '2025-03-20 10:00:00', 'disponible'),
('cccccccc-cccc-cccc-cccc-cccccccccccc', '22222222-2222-2222-2222-222222222222', '44444444-4444-4444-4444-444444444444', '2025-03-20 11:00:00', '2025-03-20 12:00:00', 'disponible');
