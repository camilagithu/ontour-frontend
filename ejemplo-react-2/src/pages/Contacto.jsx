import { useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
const API_BASE = "http://localhost:8080/api/v1";

export default function Contacto() {
  const [values, setValues] = useState({ nombre: "", email: "", mensaje: "" });
  const [touched, setTouched] = useState({
    nombre: false,
    email: false,
    mensaje: false,
  });
  const [submitting, setSubmitting] = useState(false);

  // popup: visible, tipo: "success" | "error", título y texto
  const [popup, setPopup] = useState({
    show: false,
    type: "success",
    title: "",
    text: "",
  });

  const errors = {
    nombre: values.nombre.trim() === "" ? "El nombre es obligatorio" : "",
    email:
      values.email.trim() === ""
        ? "El email es obligatorio"
        : EMAIL_RE.test(values.email)
        ? ""
        : "El email no tiene un formato válido",
    mensaje:
      values.mensaje.trim() === "" ? "El mensaje es obligatorio" : "",
  };

  const isValid = (field) => errors[field] === "";

  const fieldClass = (field) =>
    touched[field] && !isValid(field) ? "field input-error" : "field";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ nombre: true, email: true, mensaje: true });

    if (!isValid("nombre") || !isValid("email") || !isValid("mensaje")) {
      setPopup({
        show: true,
        type: "error",
        title: "Revisa los campos",
        text: "Faltan datos o hay errores en el formulario.",
      });
      return;
    }

    try {
      setSubmitting(true);

      const res = await fetch(`${API_BASE}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombre: values.nombre,
          email: values.email,
          mensaje: values.mensaje,
        }),
      });

      if (!res.ok) {
        throw new Error("Error al enviar el mensaje");
      }

      setPopup({
        show: true,
        type: "success",
        title: "¡Mensaje enviado!",
        text: "Gracias por contactarnos. Te responderemos a la brevedad.",
      });

      setValues({ nombre: "", email: "", mensaje: "" });
      setTouched({ nombre: false, email: false, mensaje: false });
    } catch (err) {
      console.error(err);
      setPopup({
        show: true,
        type: "error",
        title: "Error de envío",
        text: "No pudimos enviar tu mensaje. Intenta nuevamente.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page contact-page">
      {/* CABECERA */}
      <section className="page-header-dark">
        <div className="container">
          <h1 className="page-title">Contacto</h1>
          <p className="page-subtitle">
            Envíanos tu consulta o solicita una cotización para la gira de tu
            curso.
          </p>
        </div>
      </section>

      {/* CUERPO */}
      <section className="page-body">
        <div className="container" style={{ maxWidth: 720 }}>
          <form onSubmit={handleSubmit} noValidate>
            {/* Nombre */}
            <div
              className={fieldClass("nombre")}
              data-error={
                touched.nombre && !isValid("nombre") ? errors.nombre : ""
              }
            >
              <label htmlFor="nombre">Nombre</label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                value={values.nombre}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Tu nombre"
                aria-invalid={touched.nombre && !isValid("nombre")}
                aria-describedby="help-nombre"
              />
              <small id="help-nombre" className="help">
                Escribe tu nombre completo.
              </small>
            </div>

            {/* Email */}
            <div
              className={fieldClass("email")}
              data-error={
                touched.email && !isValid("email") ? errors.email : ""
              }
            >
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="tu@correo.cl"
                aria-invalid={touched.email && !isValid("email")}
                aria-describedby="help-email"
              />
              <small id="help-email" className="help">
                Usaremos este correo para responderte.
              </small>
            </div>

            {/* Mensaje */}
            <div
              className={fieldClass("mensaje")}
              data-error={
                touched.mensaje && !isValid("mensaje") ? errors.mensaje : ""
              }
            >
              <label htmlFor="mensaje">Mensaje</label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows="5"
                value={values.mensaje}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Cuéntanos sobre la gira o consulta…"
                aria-invalid={touched.mensaje && !isValid("mensaje")}
                aria-describedby="help-mensaje"
              />
              <small id="help-mensaje" className="help">
                Detalla la fecha, curso y destino si ya lo tienes.
              </small>
            </div>

            <button className="btn btn-primary" type="submit" disabled={submitting}>
              {submitting ? "Enviando…" : "Enviar"}
            </button>

            <div
              className={`aviso-exito ${
                popup.show && popup.type === "success" ? "mostrar" : ""
              }`}
            >
              ¡Tu mensaje fue enviado!
            </div>
          </form>
        </div>
      </section>

      {/* POPUP */}
      <div
        className={`popup-overlay ${popup.show ? "mostrar" : ""}`}
        role="dialog"
        aria-modal="true"
      >
        <div className={`popup-content ${popup.type}`}>
          <h2>{popup.title}</h2>
          <p>{popup.text}</p>
          <button
            className="popup-close"
            onClick={() => setPopup((p) => ({ ...p, show: false }))}
            autoFocus
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
