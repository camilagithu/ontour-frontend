import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(form);
      navigate("/");
    } catch (e) {
      setErr(e.message || "Error al iniciar sesión");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">Iniciar sesión</h1>
        <p className="auth-subtitle">
          Ingresa con tu cuenta para administrar tus giras.
        </p>

        {err && <div className="alert alert-danger">{err}</div>}

        <form onSubmit={onSubmit} className="d-grid gap-3 mt-3">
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
          <button className="btn btn-primary w-100">Entrar</button>
        </form>
      </div>
    </div>
  );
}
