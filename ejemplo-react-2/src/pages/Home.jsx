// src/pages/Home.jsx
export default function Home() {
  const items = [
    "Gira educativa",
    "Tour guiado temático",
    "Transporte privado para giras",
    "Paquetes grupales con itinerario completo",
  ];

  return (
    <>
      {/* HERO */}
      <section className="hero-section">
        <div className="container h-100 d-flex flex-column flex-lg-row align-items-center justify-content-between">
          <div className="hero-text">
            <span className="badge rounded-pill hero-badge">
              ✈️ On Tour · Giras de Estudio
            </span>

            <h1 className="hero-title mt-3">
              Disfruta de nuestras <span>giras de estudio</span> en cualquier momento.
            </h1>

            <p className="hero-subtitle">
              Organizamos viajes educativos, seguros y entretenidos para colegios.
              Tú te enfocas en aprender y disfrutar, nosotros nos encargamos del resto.
            </p>

            <div className="hero-actions mt-4 d-flex gap-3 flex-wrap">
              <a href="/giras" className="btn btn-primary btn-lg">
                Ver giras disponibles
              </a>
              <a href="/contacto" className="btn btn-outline-light btn-lg">
                Cotizar una gira
              </a>
            </div>

            <div className="hero-meta mt-4 d-flex flex-wrap gap-4">
              <div>
                <strong>+10 años</strong>
                <p className="mb-0 small">de experiencia en turismo escolar</p>
              </div>
              <div>
                <strong>Seguridad</strong>
                <p className="mb-0 small">Buses autorizados y seguros incluidos</p>
              </div>
            </div>
          </div>

          <div className="hero-image d-none d-lg-block">
            <div className="hero-card">
              <p className="hero-card-title">Próxima aventura</p>
              <p className="hero-card-dest">Pucón · 4° Medio</p>
              <p className="hero-card-text">
                Actividades al aire libre, termas, excursiones y más.
              </p>
              <p className="hero-card-foot">👨‍🏫 Profesores acompañados</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="services-section">
        <div className="container">
          <h2 className="section-title text-center mb-4">Servicios</h2>
          <p className="text-center text-muted mb-5">
            Diseñamos experiencias completas para cursos, colegios y grupos educativos.
          </p>

          <div className="row g-4">
            {items.map((t, i) => (
              <div key={i} className="col-12 col-sm-6 col-lg-3">
                <div className="service-card">
                  <div className="service-icon">
                    {i === 0 && "🎓"}
                    {i === 1 && "🗺️"}
                    {i === 2 && "🚌"}
                    {i === 3 && "📦"}
                  </div>
                  <h5>{t}</h5>
                  {i === 0 && (
                    <p>Itinerarios pensados para aprender mientras viajas.</p>
                  )}
                  {i === 1 && (
                    <p>Guías locales especializados en historia, ciencia o cultura.</p>
                  )}
                  {i === 2 && (
                    <p>Buses y vans autorizados, seguros y cómodos para el curso.</p>
                  )}
                  {i === 3 && (
                    <p>Alojamiento, alimentación, actividades y seguros incluidos.</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
