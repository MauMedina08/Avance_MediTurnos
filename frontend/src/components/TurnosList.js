function TurnosList({ turnos, onCambiarEstado }) {
  const badgeClass = (estado) => {
    if (estado === "Reservado") return "bg-primary";
    if (estado === "Completado") return "bg-success";
    if (estado === "Cancelado") return "bg-secondary";
    return "bg-light text-dark";
  };

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-light d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Turnos</h5>
        <span className="badge bg-primary">{turnos.length} turno(s)</span>
      </div>
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-hover table-striped mb-0">
            <thead className="table-light">
              <tr>
                <th>Paciente</th>
                <th>Profesional</th>
                <th>Fecha</th>
                <th>Hora</th>
                <th>Estado</th>
                <th className="text-end">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {turnos.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center text-muted py-4">
                    No hay turnos registrados.
                  </td>
                </tr>
              ) : (
                turnos.map((t) => (
                  <tr key={t.id}>
                    <td>{t.paciente}</td>
                    <td>{t.profesional}</td>
                    <td>{t.fecha}</td>
                    <td>{t.hora}</td>
                    <td>
                      <span className={`badge ${badgeClass(t.estado)}`}>
                        {t.estado}
                      </span>
                    </td>
                    <td className="text-end">
                      {t.estado === "Reservado" && (
                        <>
                          <button
                            type="button"
                            className="btn btn-sm btn-success me-1"
                            onClick={() => onCambiarEstado(t.id, "Completado")}
                          >
                            Completado
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() => onCambiarEstado(t.id, "Cancelado")}
                          >
                            Cancelar
                          </button>
                        </>
                      )}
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

export default TurnosList;
