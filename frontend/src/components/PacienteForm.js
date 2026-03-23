import { useState, useEffect } from "react";

function PacienteForm({ onGuardar, pacienteEditando, onCancelarEdit }) {
  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    dni: "",
    telefono: "",
    email: "",
    fecha_nacimiento: ""
  });

  useEffect(() => {
    if (pacienteEditando) {
      setForm({
        nombre: pacienteEditando.nombre || "",
        apellido: pacienteEditando.apellido || "",
        dni: pacienteEditando.dni || "",
        telefono: pacienteEditando.telefono || "",
        email: pacienteEditando.email || "",
        fecha_nacimiento: pacienteEditando.fecha_nacimiento
          ? pacienteEditando.fecha_nacimiento.split("T")[0]
          : ""
      });
    } else {
      setForm({
        nombre: "",
        apellido: "",
        dni: "",
        telefono: "",
        email: "",
        fecha_nacimiento: ""
      });
    }
  }, [pacienteEditando]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.nombre.trim() || !form.apellido.trim() || !form.dni.trim()) return;

    const datos = {
      ...form,
      fecha_nacimiento: form.fecha_nacimiento
        ? new Date(form.fecha_nacimiento).toISOString().split("T")[0]
        : null
    };

    onGuardar(pacienteEditando ? { ...pacienteEditando, ...datos } : datos);

    if (!pacienteEditando) {
      setForm({
        nombre: "",
        apellido: "",
        dni: "",
        telefono: "",
        email: "",
        fecha_nacimiento: ""
      });
    }
  };

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-light">
        <h5 className="mb-0">
          {pacienteEditando ? "Editar paciente" : "Nuevo paciente"}
        </h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Nombre *</label>
              <input
                type="text"
                className="form-control"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Apellido *</label>
              <input
                type="text"
                className="form-control"
                name="apellido"
                value={form.apellido}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">DNI *</label>
              <input
                type="text"
                className="form-control"
                name="dni"
                value={form.dni}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Teléfono</label>
              <input
                type="text"
                className="form-control"
                name="telefono"
                value={form.telefono}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Fecha de nacimiento *</label>
              <input
                type="date"
                className="form-control"
                name="fecha_nacimiento"
                value={form.fecha_nacimiento}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-12">
              <button type="submit" className="btn btn-primary me-2">
                Guardar paciente
              </button>
              {pacienteEditando && onCancelarEdit && (
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={onCancelarEdit}
                >
                  Cancelar
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PacienteForm;