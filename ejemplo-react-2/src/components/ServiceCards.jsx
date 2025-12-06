// src/components/ServiceCards.jsx
import { Link } from "react-router-dom";

export default function ServiceCards() {
  const items = [
    {
      title: "Gira educativa",
      to: "/giras?tipo=educativa",
      desc: "Visitas a museos, universidades y centros científicos.",
    },
    {
      title: "Tour guiado temático",
      to: "/giras?tipo=tematico",
      desc: "Rutas temáticas por historia, arquitectura o gastronomía.",
    },
    {
      title: "Transporte privado para giras",
      to: "/servicios/transporte",
      desc: "Buses y vans con chofer acreditado y seguro.",
    },
    {
      title: "Paquetes grupales con itinerario completo",
      to: "/servicios/paquetes",
      desc: "Plan completo: hotel, visitas, entradas y coordinación.",
    },
  ];

  return (
    <section className="py-5">
      <div className="container">
        <h2 className="mb-4">Servicios</h2>
        <div className="row g-4">
          {items.map((it) => (
            <div key={it.title} className="col-sm-6 col-md-3">
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{it.title}</h5>
                  <p className="text-muted mb-3">{it.desc}</p>
                  <Link to={it.to} className="btn btn-primary mt-auto">
                    Ver más
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
