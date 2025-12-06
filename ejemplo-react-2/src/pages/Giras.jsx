import { useEffect, useState } from "react";
import TourCard from "../components/TourCard.jsx";

const API_BASE = "http://localhost:8080/api";

export default function Giras() {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_BASE}/v1/tours`)
      .then(res => res.json())
      .then(data => {
        setTours(data);
        setLoading(false);
      })
      .catch(() => {
        setError("No se pudieron cargar las giras");
        setLoading(false);
      });
  }, []);

  return (
    <>
      {/* 🔵 HEADER BONITO */}
      <section className="page-header-dark">
        <div className="container">
          <h1 className="page-title">Giras de Estudio disponibles</h1>
          <p className="page-subtitle">
            Explora nuestras rutas educativas, culturales y de aventura.
          </p>
        </div>
      </section>

      {/* CONTENIDO */}
      <div className="container py-5">
        {loading && <p>Cargando giras…</p>}
        {error && <p className="text-danger">{error}</p>}

        <div className="row g-4">
          {tours.map((t) => (
            <div className="col-12 col-sm-6 col-lg-3" key={t.id}>
              <TourCard tour={t} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
