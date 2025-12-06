import { useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

export default function ContactForm() {
  const [values, setValues] = useState({ nombre: "", email: "", mensaje: "" });
  const [touched, setTouched] = useState({ nombre: false, email: false, mensaje: false });
  const [submitted, setSubmitted] = useState(false);

  const errors = {
    nombre: values.nombre.trim() === "" ? "El nombre es obligatorio" : "",
    email:
      values.email.trim() === ""
        ? "El email es obligatorio"
        : !EMAIL_RE.test(values.email)
        ? "Email inválido"
        : "",
    mensaje: values.mensaje.trim() === "" ? "El mensaje es obligatorio" : "",
  };

  const isValid = (field) => !errors[field];

  const fieldClass = (field) => {
    const show = touched[field] || submitted;
    if (!show) return "form-control";
    return isValid(field) ? "form-control is-valid" : "form-control is-invalid";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (isValid("nombre") && isValid("email") && isValid("mensaje")) {
      alert("Mensaje enviado correctamente");
      setValues({ nombre: "", email: "", mensaje: "" });
      setTouched({ nombre: false, email: false, mensaje: false });
      setSubmitted(false);
    }
  };

  return (
    <section id="contact" className="section bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <h2 className="mb-3">Contacto</h2>
            <form onSubmit={handleSubmit} noValidate>
              {/* Nombre */}
              <div className="mb-3">
                <label htmlFor="nombre" className="form-label">Nombre</label>
                <input
                  id="nombre"
                  name="nombre"
                  className={fieldClass("nombre")}
                  value={values.nombre}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {!isValid("nombre") && <div className="invalid-feedback">{errors.nombre}</div>}
              </div>

              {/* Email */}
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email</label>
                <input
                  id="email"
                  name="email"
                  className={fieldClass("email")}
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {!isValid("email") && <div className="invalid-feedback">{errors.email}</div>}
              </div>

              {/* Mensaje */}
              <div className="mb-3">
                <label htmlFor="mensaje" className="form-label">Mensaje</label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows="4"
                  className={fieldClass("mensaje")}
                  value={values.mensaje}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {!isValid("mensaje") && <div className="invalid-feedback">{errors.mensaje}</div>}
              </div>

              <button type="submit" className="btn btn-primary">Enviar</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
