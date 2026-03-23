/**
 * API REST - Conexión con el API Gateway local
 */

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8080";

export const getPacientes = async () => {
  const res = await fetch(`${API_URL}/pacientes`);
  return res.json();
};

export const getPacienteById = async (id) => {
  const res = await fetch(`${API_URL}/pacientes/${id}`);
  return res.json();
};

export const createPaciente = async (data) => {
  const res = await fetch(`${API_URL}/pacientes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const updatePaciente = async (id, data) => {
  const res = await fetch(`${API_URL}/pacientes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const deletePaciente = async (id) => {
  const res = await fetch(`${API_URL}/pacientes/${id}`, {
    method: "DELETE"
  });
  return res.json();
};

export const getTurnos = async () => {
  const res = await fetch(`${API_URL}/turnos`);
  return res.json();
};

export const getTurnoById = async (id) => {
  const res = await fetch(`${API_URL}/turnos/${id}`);
  return res.json();
};

export const createTurno = async (data) => {
  const res = await fetch(`${API_URL}/turnos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const updateTurno = async (id, data) => {
  const res = await fetch(`${API_URL}/turnos/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const deleteTurno = async (id) => {
  const res = await fetch(`${API_URL}/turnos/${id}`, {
    method: "DELETE"
  });
  return res.json();
};
