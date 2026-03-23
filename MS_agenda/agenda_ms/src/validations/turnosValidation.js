const Joi = require("joi");

exports.crearTurnoSchema = Joi.object({
  id_paciente: Joi.string().uuid().required(),
  id_profesional: Joi.string().uuid().required(),
  id_tipo_estudio: Joi.string().uuid().required(),
  fecha_hora: Joi.date().iso().required()
});

exports.modificarTurnoSchema = Joi.object({
  fecha_hora: Joi.date().iso().required()
});
