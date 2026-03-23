const Joi = require('joi');

const pacienteSchema = Joi.object({
    dni: Joi.string().required().messages({
        'string.empty': 'El DNI es obligatorio',
        'any.required': 'El DNI es obligatorio'
    }),
    nombre: Joi.string().required().messages({
        'string.empty': 'El nombre es obligatorio',
        'any.required': 'El nombre es obligatorio'
    }),
    apellido: Joi.string().required().messages({
        'string.empty': 'El apellido es obligatorio',
        'any.required': 'El apellido es obligatorio'
    }),
    fecha_nacimiento: Joi.date().iso().required().messages({
        'date.base': 'La fecha de nacimiento debe ser una fecha válida',
        'date.format': 'La fecha de nacimiento debe tener formato ISO (YYYY-MM-DD)',
        'any.required': 'La fecha de nacimiento es obligatoria'
    }),
    telefono: Joi.string().optional(),
    email: Joi.string().email().optional().messages({
        'string.email': 'El email debe tener un formato válido'
    }),
    obra_social_id: Joi.number().integer().optional()
});

const validatePaciente = (req, res, next) => {
    const { error } = pacienteSchema.validate(req.body, { abortEarly: false });
    
    if (error) {
        const errorMessages = error.details.map(detail => detail.message);
        const err = new Error(errorMessages.join(', '));
        err.statusCode = 400;
        err.type = 'VALIDATION_ERROR';
        return next(err);
    }
    
    next();
};

module.exports = {
    validatePaciente
};
