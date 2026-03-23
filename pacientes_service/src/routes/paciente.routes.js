const express = require('express');
const router = express.Router();
const pacienteController = require('../controllers/paciente_controller');
const { validatePaciente } = require('../middlewares/validators');

// POST /pacientes - Crear un nuevo paciente (con validación)
router.post('/', validatePaciente, pacienteController.registrarPaciente);

// GET /pacientes - Listar todos los pacientes
router.get('/', pacienteController.listarPacientes);

// GET /pacientes/:id - Obtener un paciente por ID
router.get('/:id', pacienteController.consultarPaciente);

// PUT /pacientes/:id - Actualizar un paciente
router.put('/:id', validatePaciente, pacienteController.actualizarPaciente);

// DELETE /pacientes/:id - Eliminar un paciente
router.delete('/:id', pacienteController.eliminarPaciente);

// GET /pacientes/:id/cobertura - Obtener cobertura del paciente
router.get('/:id/cobertura', pacienteController.consultarCobertura);

module.exports = router;
