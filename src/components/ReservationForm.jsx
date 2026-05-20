import React, { useState } from "react";
import { STATUS } from "../data";

export default function ReservationForm({ initial, onClose, onSave, onDelete }) {
  const [form, setForm] = useState(() => initial ? {...initial} : {
    resource: "CH-1A",
    userId: "",
    title: "",
    reason: "",
    start: new Date().toISOString().slice(0,16),
    end: new Date(new Date().getTime() + 3600000).toISOString().slice(0,16),
    status: "occupied"
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(f => ({...f, [name]: value}));
  }

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>{initial ? "Editar reserva" : "Nueva reserva"}</h3>
        <div className="form-row">
          <label>Recurso</label>
          <select name="resource" value={form.resource} onChange={handleChange}>
            <option>CH-1A</option>
            <option>CH-1B</option>
            <option>CH-2A</option>
            <option>CH-2B</option>
            <option>CH-3</option>
          </select>
        </div>

        <div className="form-row">
          <label>Título</label>
          <input name="title" value={form.title} onChange={handleChange} />
        </div>

        <div className="form-row">
          <label>Usuario (id)</label>
          <input name="userId" value={form.userId} onChange={handleChange} placeholder="samson" />
        </div>

        <div className="form-row">
          <label>Motivo</label>
          <input name="reason" value={form.reason} onChange={handleChange} />
        </div>

        <div className="form-row">
          <label>Inicio</label>
          <input type="datetime-local" name="start" value={form.start} onChange={handleChange} />
        </div>

        <div className="form-row">
          <label>Fin</label>
          <input type="datetime-local" name="end" value={form.end} onChange={handleChange} />
        </div>

        <div className="form-row">
          <label>Estado</label>
          <select name="status" value={form.status} onChange={handleChange}>
            {STATUS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="form-actions">
          <button onClick={() => onSave(form)}>Guardar</button>
          {initial && <button className="danger" onClick={() => onDelete(initial.id)}>Eliminar</button>}
          <button onClick={onClose}>Cerrar</button>
        </div>
      </div>
    </div>
  );
}
