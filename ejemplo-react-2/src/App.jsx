// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

// Páginas
import Home from "./pages/Home.jsx";
import Giras from "./pages/Giras.jsx";
import Contacto from "./pages/Contacto.jsx";
import TourDetail from "./pages/TourDetail.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";

// Protegida
import RequireAuth from "./components/RequireAuth.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/giras" element={<Giras />} />
          <Route path="/tour/:id" element={<TourDetail />} />
          <Route path="/contacto" element={<Contacto />} />

          {/* Auth */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protegida */}
          <Route
            path="/mi-gira"
            element={
              <RequireAuth>
                <Dashboard />
              </RequireAuth>
            }
          />

          {/* 404 simple */}
          <Route path="*" element={<div className="container py-5"><h2>Página no encontrada</h2></div>} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

