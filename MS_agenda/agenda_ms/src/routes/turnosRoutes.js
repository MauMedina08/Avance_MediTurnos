const express = require("express");
const router = express.Router();
const controller = require("../controllers/turnosController");
const { verifyToken } = require("../middlewares/authMiddleware");
const validationMiddleware = require("../middlewares/validationMiddleware");
const { crearTurnoSchema, modificarTurnoSchema } = require("../validations/turnosValidation");

// router.use(verifyToken);

router.get("/disponibilidad", controller.getDisponibilidad);
router.post("/", validationMiddleware(crearTurnoSchema), controller.crearTurno);
router.put("/:id", validationMiddleware(modificarTurnoSchema), controller.modificarTurno);
router.delete("/:id", controller.cancelarTurno);
router.get("/paciente/:id", controller.turnosPaciente);

module.exports = router;