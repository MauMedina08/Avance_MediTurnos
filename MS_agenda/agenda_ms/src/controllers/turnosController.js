const pool = require("../db/connection");
const { v4: uuidv4 } = require("uuid");


// CONSULTAR DISPONIBILIDAD
exports.getDisponibilidad = async (req, res) => {
 try {

  const result = await pool.query(
   "SELECT * FROM disponibilidad WHERE estado = 'disponible'"
  );

  res.json(result.rows);

 } catch (error) {

  res.status(500).json({ error: error.message });

 }
};



// CREAR TURNO
exports.crearTurno = async (req, res) => {

 try {

  const { id_paciente, id_profesional, id_tipo_estudio, fecha_hora } = req.body;

  const id_turno = uuidv4();

  // 1️⃣ VALIDAR DISPONIBILIDAD
  const disponibilidad = await pool.query(
   `SELECT * FROM disponibilidad
    WHERE id_profesional = $1
    AND $2 BETWEEN fecha_inicio AND fecha_fin
    AND estado = 'disponible'`,
   [id_profesional, fecha_hora]
  );

  if (disponibilidad.rows.length === 0) {

   return res.status(400).json({
    error: "El profesional no tiene disponibilidad en ese horario"
   });

  }

  // 2️⃣ EVITAR DOBLE TURNO
  const turnoExistente = await pool.query(
   `SELECT * FROM turno
    WHERE id_profesional = $1
    AND fecha_hora = $2
    AND estado = true`,
   [id_profesional, fecha_hora]
  );

  if (turnoExistente.rows.length > 0) {

   return res.status(400).json({
    error: "Ya existe un turno reservado en ese horario"
   });

  }

  // 3️⃣ CREAR TURNO
  await pool.query(
   `INSERT INTO turno
   (id_turno,id_paciente,id_profesional,id_tipo_estudio,fecha_hora,estado)
   VALUES ($1,$2,$3,$4,$5,true)`,
   [id_turno,id_paciente,id_profesional,id_tipo_estudio,fecha_hora]
  );


  // 4️⃣ MARCAR DISPONIBILIDAD COMO OCUPADA
  await pool.query(
   `UPDATE disponibilidad
    SET estado = 'ocupado'
    WHERE id_profesional = $1
    AND $2 BETWEEN fecha_inicio AND fecha_fin`,
   [id_profesional, fecha_hora]
  );

  res.json({ mensaje: "Turno creado correctamente" });

 } catch (error) {

  res.status(500).json({ error: error.message });

 }

};



// MODIFICAR TURNO
exports.modificarTurno = async (req, res) => {

 try {

  const { id } = req.params;
  const { fecha_hora } = req.body;

  await pool.query(
   "UPDATE turno SET fecha_hora = $1 WHERE id_turno = $2",
   [fecha_hora, id]
  );

  res.json({ mensaje: "Turno modificado" });

 } catch (error) {

  res.status(500).json({ error: error.message });

 }

};



// CANCELAR TURNO
exports.cancelarTurno = async (req, res) => {

 try {

  const { id } = req.params;

  await pool.query(
   "UPDATE turno SET estado = false WHERE id_turno = $1",
   [id]
  );

  res.json({ mensaje: "Turno cancelado" });

 } catch (error) {

  res.status(500).json({ error: error.message });

 }

};



// CONSULTAR TURNOS POR PACIENTE
exports.turnosPaciente = async (req, res) => {

 try {

  const { id } = req.params;

  const result = await pool.query(
   "SELECT * FROM turno WHERE id_paciente = $1",
   [id]
  );

  res.json(result.rows);

 } catch (error) {

  res.status(500).json({ error: error.message });

 }

};