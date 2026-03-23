import { useState, useEffect } from "react";
import PacientesList from "../components/PacientesList";
import PacienteForm from "../components/PacienteForm";
import {
  getPacientes,
  createPaciente,
  updatePaciente,
  deletePaciente
} from "../services/api";

function Pacientes() {
  const [pacientes, setPacientes] = useState([]);
  const [editando, setEditando] = useState(null);

  // 🔥 CARGAR PACIENTES AL INICIAR
  useEffect(() => {
    getPacientes().then((data) => {
      setPacientes(data.data || []);
    });
  }, []);

  // 🔥 GUARDAR (CREAR O EDITAR)
  const handleGuardar = async (datos) => {
    if (editando) {
      await updatePaciente(editando.id, datos);

      setPacientes((prev) =>
        prev.map((p) =>
          p.id === editando.id ? { ...p, ...datos } : p
        )
      );

      setEditando(null);
    } else {
      const res = await createPaciente(datos);

      setPacientes((prev) => [...prev, res.data]);
    }
  };

  // 🔥 EDITAR
  const handleEditar = (paciente) => {
    setEditando(paciente);
  };

  // 🔥 ELIMINAR
  const handleEliminar = async (id) => {
    if (window.confirm("¿Eliminar este paciente?")) {
      await deletePaciente(id);
      setPacientes((prev) => prev.filter((p) => p.id !== id));

      if (editando?.id === id) setEditando(null);
    }
  };

  return (
    <div className="container-fluid py-4">
      <h1 className="h3 mb-4">Gestión de pacientes</h1>

      <div className="row">
        <div className="col-lg-4 mb-4">
          <PacienteForm
            onGuardar={handleGuardar}
            pacienteEditando={editando}
            onCancelarEdit={() => setEditando(null)}
          />
        </div>

        <div className="col-lg-8">
          <PacientesList
            pacientes={pacientes}
            onEditar={handleEditar}
            onEliminar={handleEliminar}
          />
        </div>
      </div>
    </div>
  );
}

export default Pacientes;