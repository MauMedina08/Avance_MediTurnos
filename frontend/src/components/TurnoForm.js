import { useState } from "react";

function TurnoForm({ pacientes, profesionales, onReservar }) {
  const [form, setForm] = useState({
    paciente: "",
    profesional: "",
    fecha: "",
    hora: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.paciente || !form.profesional || !form.fecha || !form.hora) return;
    onReservar(form);
    setForm({ paciente: "", profesional: "", fecha: "", hora: "" });
  };

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-light">
        <h5 className="mb-0">Reservar turno</h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-12">
              <label className="form-label">Paciente</label>
              <select
                className="form-select"
                name="paciente"
                value={form.paciente}
                onChange={handleChange}
                required
              >
                <option value="">Seleccionar paciente</option>
                {pacientes.map((p) => (
                  <option key={p.id} value={`${p.nombre} ${p.apellido}`.trim()}>
                    {p.nombre} {p.apellido}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-12">
              <label className="form-label">Profesional</label>
              <select
                className="form-select"
                name="profesional"
                value={form.profesional}
                onChange={handleChange}
                required
              >
                <option value="">Seleccionar profesional</option>
                {profesionales.map((prof) => (
                  <option key={prof} value={prof}>
                    {prof}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label">Fecha</label>
              <input
                type="date"
                className="form-control"
                name="fecha"
                value={form.fecha}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Hora</label>
              <input
                type="time"
                className="form-control"
                name="hora"
                value={form.hora}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-12">
              <button type="submit" className="btn btn-primary">
                Reservar turno
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TurnoForm;
