const pacienteService = require('../services/paciente_services');

const registrarPaciente = async (req, res, next) => {
    try {
        const paciente = await pacienteService.registrar(req.body);
        res.status(201).json({
            success: true,
            data: paciente,
            message: 'Paciente creado exitosamente'
        });
    } catch (err) {
        next(err);
    }
};

const consultarPaciente = async (req, res, next) => {
    try {
        const paciente = await pacienteService.buscarPorId(req.params.id);
        if (!paciente) {
            const error = new Error('Paciente no encontrado');
            error.statusCode = 404;
            error.type = 'NOT_FOUND';
            throw error;
        }
        res.json({
            success: true,
            data: paciente
        });
    } catch (err) {
        next(err);
    }
};

const actualizarPaciente = async (req, res, next) => {
    try {
        const paciente = await pacienteService.actualizar(req.params.id, req.body);
        res.json({
            success: true,
            data: paciente,
            message: 'Paciente actualizado exitosamente'
        });
    } catch (err) {
        next(err);
    }
};

const consultarCobertura = async (req, res, next) => {
    try {
        const cobertura = await pacienteService.obtenerCobertura(req.params.id);
        if (!cobertura) {
            const error = new Error('Sin cobertura registrada');
            error.statusCode = 404;
            error.type = 'NOT_FOUND';
            throw error;
        }
        res.json({
            success: true,
            data: cobertura
        });
    } catch (err) {
        next(err);
    }
};

const listarPacientes = async (req, res, next) => {
    try {
        const pacientes = await pacienteService.listarTodos();
        res.json({
            success: true,
            data: pacientes
        });
    } catch (err) {
        next(err);
    }
};

const eliminarPaciente = async (req, res, next) => {
    try {
        await pacienteService.eliminar(req.params.id);
        res.json({
            success: true,
            message: 'Paciente eliminado exitosamente'
        });
    } catch (err) {
        next(err);
    }
};

module.exports = { registrarPaciente, consultarPaciente, actualizarPaciente, consultarCobertura, listarPacientes, eliminarPaciente };