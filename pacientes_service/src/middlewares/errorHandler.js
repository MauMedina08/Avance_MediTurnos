const errorHandler = (err, req, res, next) => {
    console.error('Error:', err);

    // Error de validación (400)
    if (err.type === 'VALIDATION_ERROR') {
        return res.status(400).json({
            error: 'Error de validación',
            message: err.message,
            statusCode: 400
        });
    }

    // Error de recurso no encontrado (404)
    if (err.type === 'NOT_FOUND') {
        return res.status(404).json({
            error: 'No encontrado',
            message: err.message,
            statusCode: 404
        });
    }

    // Error de violación de unicidad en PostgreSQL (código 23505)
    if (err.code === '23505') {
        return res.status(409).json({
            error: 'Conflicto',
            message: 'El recurso ya existe. Verifique que el DNI no esté duplicado.',
            statusCode: 409
        });
    }

    // Error de clave foránea en PostgreSQL (código 23503)
    if (err.code === '23503') {
        return res.status(400).json({
            error: 'Error de referencia',
            message: 'El recurso relacionado no existe.',
            statusCode: 400
        });
    }

    // Error de base de datos genérico (500)
    if (err.code && err.code.startsWith('22') || err.code && err.code.startsWith('23') || err.code && err.code.startsWith('42')) {
        return res.status(500).json({
            error: 'Error de base de datos',
            message: 'Ocurrió un error al procesar la solicitud en la base de datos.',
            statusCode: 500
        });
    }

    // Error genérico del servidor (500)
    const statusCode = err.statusCode || 500;
    const message = statusCode === 500 ? 'Error interno del servidor' : err.message;

    res.status(statusCode).json({
        error: statusCode === 500 ? 'Error interno' : err.name || 'Error',
        message: message,
        statusCode: statusCode
    });
};

module.exports = errorHandler;
