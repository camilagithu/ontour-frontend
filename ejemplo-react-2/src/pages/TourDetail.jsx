// src/pages/TourDetail.jsx
import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

const API_BASE = "http://localhost:8080/api/v1";

export default function TourDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_BASE}/tours/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("No se pudo cargar la gira");
        }
        return res.json();
      })
      .then((data) => {
        if (!data || !data.id) {
          setError("Gira no encontrada");
        } else {
          setTour(data);
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Error al cargar la gira");
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="container py-5">
        Cargando gira...
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning mb-3">{error}</div>
        <Link to="/giras" className="btn btn-outline-secondary">
          Volver a Giras
        </Link>
      </div>
    );
  }

  if (!tour) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning mb-3">Gira no encontrada.</div>
        <Link to="/giras" className="btn btn-outline-secondary">
          Volver a Giras
        </Link>
      </div>
    );
  }

  // Desestructurar según lo que entrega tu backend
  const { nombre, descripcion, precio, imagen } = tour;

  return (
    <div className="container py-5">
      <div className="row g-4">
        
        {/* IMAGEN */}
        <div className="col-12 col-lg-6">
          {imagen && (
            <img
              src={imagen}
              alt={nombre}
              className="img-fluid rounded shadow-sm"
            />
          )}
        </div>

        {/* INFO */}
        <div className="col-12 col-lg-6">
          <h1 className="mb-3">{nombre}</h1>

          <p className="text-muted">{descripcion}</p>

          <h4 className="mt-3">
            Precio: ${Number(precio).toLocaleString("es-CL")}
          </h4>

          <div className="d-flex gap-2 mt-4">
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => navigate(-1)}
            >
              Volver
            </button>

            <Link to="/contacto" className="btn btn-primary">
              Cotizar / Contacto
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
