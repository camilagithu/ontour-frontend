import { useAuth } from "../context/AuthContext.jsx";
import { getBookingByUser, removeBooking } from "../services/bookings.js";
import { useState, useEffect } from "react";

export default function MiGira() {
  const { user } = useAuth();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    if (user) {
      setBooking(getBookingByUser(user.id));
    }
  }, [user]);

  const handleCancel = () => {
    removeBooking(user.id);
    setBooking(null);
  };

  if (!user) {
    return (
      <div className="page page-migira">
        <section className="page-header page-header-light">
          <div className="container">
            <h1 className="page-title">Mi gira</h1>
            <p className="page-subtitle">
              Inicia sesión para revisar el detalle de tu gira reservada.
            </p>
          </div>
        </section>

        <section className="page-body">
          <div className="container py-4">
            <div className="alert alert-danger">Debes iniciar sesión.</div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page page-migira">
      <section className="page-header page-header-light">
        <div className="container">
          <h1 className="page-title">Mi gira reservada</h1>
          <p className="page-subtitle">
            Aquí puedes ver el destino reservado, precio y gestionar la
            cancelación si es necesario.
          </p>
        </div>
      </section>

      <section className="page-body">
        <div className="container">
          {!booking ? (
            <div className="alert alert-secondary">
              No tienes reservas aún.
            </div>
          ) : (
            <div className="card shadow-sm">
              <img
                src={booking.img}
                className="card-img-top"
                style={{ height: 250, objectFit: "cover" }}
                alt={booking.name}
              />
              <div className="card-body">
                <h3>{booking.name}</h3>
                <p className="text-muted">
                  Precio: $
                  {booking.price.toLocaleString("es-CL")}
                </p>
                <button className="btn btn-danger" onClick={handleCancel}>
                  Cancelar reserva
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
