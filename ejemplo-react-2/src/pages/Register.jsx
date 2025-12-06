import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      navigate("/");
    } catch (e) {
      setErr(e.message || "Error al registrar");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">Crear cuenta</h1>
        <p className="auth-subtitle">
          Regístrate para cotizar y gestionar giras de estudio.
        </p>

        {err && <div className="alert alert-danger">{err}</div>}

        <form onSubmit={onSubmit} className="d-grid gap-3 mt-3">
          <input
            className="form-control"
            placeholder="Nombre"
            name="name"
            value={form.name}
            onChange={onChange}
          />
          <input
            className="form-control"
            placeholder="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={onChange}
          />
          <input
            className="form-control"
            placeholder="Contraseña"
            name="password"
            type="password"
            value={form.password}
            onChange={onChange}
          />
          <button className="btn btn-primary w-100">Crear cuenta</button>
        </form>
      </div>
    </div>
  );
}
