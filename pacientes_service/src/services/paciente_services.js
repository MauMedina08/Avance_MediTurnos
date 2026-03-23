const db = require('../config/database');
const publisher = require('../events/publisher');

const registrar = async (datos) => {
    const { nombre, apellido, dni, fecha_nacimiento, telefono, email, obra_social_id, numero_afiliado } = datos;

    try {
        const { rows } = await db.query(
            `INSERT INTO pacientes (nombre, apellido, dni, fecha_nacimiento, telefono, email)
     VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
            [nombre, apellido, dni, fecha_nacimiento, telefono, email]
        );

        const paciente = rows[0];

        if (obra_social_id) {
            await db.query(
                `INSERT INTO coberturas (paciente_id, obra_social_id, numero_afiliado)
       VALUES ($1, $2, $3)`,
                [paciente.id, obra_social_id, numero_afiliado]
            );
        }

        await publisher.publicar('paciente_creado', { pacienteId: paciente.id, dni: paciente.dni });

        return paciente;
    } catch (error) {
        // Si es error de DNI duplicado (PostgreSQL code 23505)
        if (error.code === '23505') {
            const err = new Error('Ya existe un paciente con ese DNI');
            err.statusCode = 409;
            err.type = 'CONFLICT';
            throw err;
        }
        throw error;
    }
};

const buscarPorId = async (id) => {
    const { rows } = await db.query('SELECT * FROM pacientes WHERE id = $1', [id]);
    return rows[0] || null;
};

const actualizar = async (id, datos) => {
    const { nombre, apellido, telefono, email } = datos;
    const { rows } = await db.query(
        `UPDATE pacientes SET nombre=$1, apellido=$2, telefono=$3, email=$4, updated_at=NOW()
     WHERE id=$5 RETURNING *`,
        [nombre, apellido, telefono, email, id]
    );
    return rows[0];
};

const obtenerCobertura = async (pacienteId) => {
    const { rows } = await db.query(
        `SELECT c.*, os.nombre AS obra_social, os.codigo
     FROM coberturas c
     JOIN obras_sociales os ON os.id = c.obra_social_id
     WHERE c.paciente_id = $1`,
        [pacienteId]
    );

    if (rows[0]) {
        await publisher.publicar('cobertura_validada', { pacienteId, obraSocialId: rows[0].obra_social_id });
    }

    return rows[0] || null;
};

const listarTodos = async () => {
    const { rows } = await db.query('SELECT * FROM pacientes ORDER BY id DESC');
    return rows;
};

const eliminar = async (id) => {
    const { rows } = await db.query('DELETE FROM pacientes WHERE id = $1 RETURNING *', [id]);
    if (rows.length === 0) {
        const error = new Error('Paciente no encontrado');
        error.statusCode = 404;
        error.type = 'NOT_FOUND';
        throw error;
    }
    await publisher.publicar('paciente_eliminado', { pacienteId: id });
    return rows[0];
};

module.exports = { registrar, buscarPorId, actualizar, obtenerCobertura, listarTodos, eliminar };