// src/components/GiraForm.jsx
import { useEffect, useState } from "react";

const CIUDADES = [
  "Valparaíso",
  "La Serena",
  "Concepción",
  "Pucón",
  "Santiago",
  "Puerto Varas",
];

export default function GiraForm({ initial, onCancel, onSubmit }) {
  const [form, setForm] = useState({ nombre: "", ciudad: "", precio: "" });

  useEffect(() => {
    if (initial) {
      setForm({
        nombre: initial.nombre ?? "",
        ciudad: initial.ciudad ?? "",
        precio: String(initial.precio ?? ""),
      });
    } else {
      setForm({ nombre: "", ciudad: "", precio: "" });
    }
  }, [initial]);

  const change = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const submit = (e) => {
    e.preventDefault();
    onSubmit?.({
      nombre: form.nombre.trim(),
      ciudad: form.ciudad,
      precio: Number(form.precio) || 0,
    });
  };

  return (
    <form onSubmit={submit} className="row g-3" aria-label="Formulario de Gira">
      {/* Nombre */}
      <div className="col-md-6">
        <label htmlFor="nombre" className="form-label">Nombre</label>
        <input
          id="nombre"
          name="nombre"
          className="form-control"
          value={form.nombre}
          onChange={change}
          required
        />
      </div>

      {/* Ciudad (select) */}
      <div className="col-md-4">
        <label htmlFor="ciudad" className="form-label">Ciudad</label>
        <select
          id="ciudad"
          name="ciudad"
          className="form-select"
          value={form.ciudad}
          onChange={change}
          required
        >
          <option value="" disabled>Selecciona una ciudad…</option>
          {CIUDADES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Precio */}
      <div className="col-md-2">
        <label htmlFor="precio" className="form-label">Precio</label>
        <input
          id="precio"
          name="precio"
          type="number"
          min="0"
          className="form-control"
          value={form.precio}
          onChange={change}
          required
        />
      </div>

      <div className="col-12 d-flex gap-2">
        <button className="btn btn-primary" type="submit">Guardar</button>
        <button className="btn btn-outline-secondary" type="button" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  );
}
