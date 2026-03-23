/**
 * Mock API - Simula la base de datos mientras el backend Node.js no está listo.
 * Los datos se exportan como arrays que pueden ser mutados desde los componentes.
 */

export const pacientesIniciales = [
  {
    id: 1,
    nombre: "Carlos",
    apellido: "Perez",
    documento: "12345678",
    telefono: "3001234567",
    email: "carlos@email.com",
    fechaNacimiento: "1985-05-15"
  },
  {
    id: 2,
    nombre: "Maria",
    apellido: "Gomez",
    documento: "87654321",
    telefono: "3007654321",
    email: "maria@email.com",
    fechaNacimiento: "1990-08-22"
  }
];

export const turnosIniciales = [
  {
    id: 1,
    pacienteId: 1,
    paciente: "Carlos Perez",
    profesional: "Dr. Rodriguez",
    fecha: "2026-03-20",
    hora: "10:00",
    estado: "Reservado"
  },
  {
    id: 2,
    pacienteId: 2,
    paciente: "Maria Gomez",
    profesional: "Dra. Martinez",
    fecha: "2026-03-21",
    hora: "14:30",
    estado: "Reservado"
  }
];

export const profesionalesDisponibles = [
  "Dr. Rodriguez",
  "Dra. Martinez",
  "Dr. Lopez",
  "Dra. Fernandez"
];
