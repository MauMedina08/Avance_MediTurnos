import { useState, useEffect } from "react";
import {
  turnosIniciales,
  profesionalesDisponibles
} from "../services/fakeApi";
import { usePacientes } from "../context/PacientesContext";
import TurnosList from "../components/TurnosList";
import TurnoForm from "../components/TurnoForm";

function Agenda() {
  const { pacientes } = usePacientes();
  const [turnos, setTurnos] = useState([]);

  useEffect(() => {
    setTurnos([...turnosIniciales]);
  }, []);

  const generarId = () => {
    const ids = turnos.map((t) => t.id);
    return ids.length ? Math.max(...ids) + 1 : 1;
  };

  const handleReservar = (datos) => {
    const nuevo = {
      id: generarId(),
      paciente: datos.paciente,
      profesional: datos.profesional,
      fecha: datos.fecha,
      hora: datos.hora,
      estado: "Reservado"
    };
    setTurnos((prev) => [...prev, nuevo]);
  };

  const handleCambiarEstado = (id, estado) => {
    setTurnos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, estado } : t))
    );
  };

  return (
    <div className="container-fluid py-4">
      <h1 className="h3 mb-4">Agenda de turnos</h1>
      <div className="row">
        <div className="col-lg-4 mb-4">
          <TurnoForm
            pacientes={pacientes}
            profesionales={profesionalesDisponibles}
            onReservar={handleReservar}
          />
        </div>
        <div className="col-lg-8">
          <TurnosList turnos={turnos} onCambiarEstado={handleCambiarEstado} />
        </div>
      </div>
    </div>
  );
}

export default Agenda;
