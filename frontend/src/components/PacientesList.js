function PacientesList({ pacientes, onEditar, onEliminar }) {
  const nombreCompleto = (p) => `${p.nombre || ""} ${p.apellido || ""}`.trim() || "-";

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-light d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Listado de pacientes</h5>
        <span className="badge bg-primary">{pacientes.length} paciente(s)</span>
      </div>
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-hover table-striped mb-0">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>DNI</th>
                <th>Teléfono</th>
                <th>Email</th>
                <th className="text-end">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {pacientes.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center text-muted py-4">
                    No hay pacientes registrados.
                  </td>
                </tr>
              ) : (
                pacientes.filter(p => p && p.id).map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>{nombreCompleto(p)}</td>
                    <td>{p.dni || "-"}</td>
                    <td>{p.telefono || "-"}</td>
                    <td>{p.email || "-"}</td>
                    <td className="text-end">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-primary me-1"
                        onClick={() => onEditar(p)}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => onEliminar(p.id)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default PacientesList;
