import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const linkCls = ({ isActive }) => "nav-link" + (isActive ? " active" : "");

  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-ontour fixed-top">
      <div className="container">
        <Link className="navbar-brand" to="/">On Tour</Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink to="/" end className={linkCls}>Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/giras" className={linkCls}>Giras</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/contacto" className={linkCls}>Contacto</NavLink>
            </li>
            {user && (
              <li className="nav-item">
                <NavLink to="/mi-gira" className={linkCls}>Mi Gira</NavLink>
              </li>
            )}
          </ul>

          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            {!user ? (
              <>
                <li className="nav-item">
                  <NavLink to="/login" className={linkCls}>Login</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/register" className={linkCls}>Registro</NavLink>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item d-flex align-items-center me-2 text-light">
                  <span className="small opacity-75">
                    {user.name || user.email}
                  </span>
                </li>
                <li className="nav-item">
                  <button
                    className="btn btn-outline-light btn-sm"
                    onClick={handleLogout}
                  >
                    Cerrar sesión
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
