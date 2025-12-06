// src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import GiraForm from "../components/GiraForm.jsx";
import { listGiras, createGira, updateGira, deleteGira } from "../services/girasStore.js";

export default function Dashboard() {
  const [rows, setRows] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editRow, setEditRow] = useState(null);

  const load = () => setRows(listGiras());
  useEffect(load, []);

  const onCreate = () => {
    setEditRow(null);
    setShowForm(true);
  };

  const onEdit = (row) => {
    setEditRow(row);
    setShowForm(true);
  };

  const onDelete = (id) => {
    if (confirm("¿Eliminar esta gira?")) {
      deleteGira(id);
      load();
    }
  };

  const onSubmit = (data) => {
    if (editRow) {
      updateGira(editRow.id, data);
    } else {
      createGira(data);
    }
    setShowForm(false);
    setEditRow(null);
    load();
  };

  const exportExcel = () => {
    // Convertimos los datos a hoja y descargamos
    const sheet = XLSX.utils.json_to_sheet(rows.map(r => ({
      ID: r.id,
      Nombre: r.nombre,
      Ciudad: r.ciudad,
      Precio: r.precio
    })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, sheet, "Giras");
    const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    saveAs(new Blob([wbout], { type: "application/octet-stream" }), "giras.xlsx");
  };

  return (
    <div className="container py-5">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <h1 className="mb-0">Mis Giras</h1>
        <div className="d-flex gap-2">
          <button className="btn btn-success" onClick={onCreate}>Nueva gira</button>
          <button className="btn btn-outline-primary" onClick={exportExcel}>Exportar a Excel</button>
        </div>
      </div>

      {showForm && (
        <div className="card mb-4">
          <div className="card-body">
            <h5 className="card-title">{editRow ? "Editar" : "Nueva"} gira</h5>
            <GiraForm
              initial={editRow}
              onCancel={() => { setShowForm(false); setEditRow(null); }}
              onSubmit={onSubmit}
            />
          </div>
        </div>
      )}

      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Ciudad</th>
              <th className="text-end">Precio</th>
              <th style={{width: 140}}></th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr><td colSpan="4" className="text-muted">No hay giras aún. Crea la primera.</td></tr>
            )}
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{r.nombre}</td>
                <td>{r.ciudad}</td>
                <td className="text-end">${r.precio.toLocaleString("es-CL")}</td>
                <td className="text-end">
                  <div className="btn-group">
                    <button className="btn btn-sm btn-outline-secondary" onClick={() => onEdit(r)}>Editar</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(r.id)}>Eliminar</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
