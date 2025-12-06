// src/components/TourCard.jsx
import { Link } from "react-router-dom";

export default function TourCard({ tour }) {
  const { id, nombre, descripcion, precio, imagen } = tour;

  return (
    <div className="card h-100 shadow-sm">
      {imagen && (
        <img
          src={imagen}
          alt={nombre}
          className="card-img-top"
          style={{ height: 200, objectFit: "cover" }}
        />
      )}

      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{nombre}</h5>
        {descripcion && <p className="card-text">{descripcion}</p>}
        <p className="fw-bold mt-auto">
          ${Number(precio).toLocaleString("es-CL")}
        </p>
        <Link to={`/tour/${id}`} className="btn btn-primary mt-2">
          Ver detalle
        </Link>
      </div>
    </div>
  );
}
