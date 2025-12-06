// src/context/AuthContext.jsx
import { createContext, useContext, useEffect, useState } from "react";
import { getCurrentUser, signIn, signUp, signOut } from "../services/auth.js";

const AuthContext = createContext(null);

function bookingsKey(userId) {
  return `ontour_bookings_${userId}`;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]); // reservas del usuario activo

  // Cargar sesión al iniciar la app
  useEffect(() => {
    const u = getCurrentUser();
    if (u) setUser(u);
  }, []);

  // Cargar reservas cada vez que cambia el usuario
  useEffect(() => {
    if (!user) {
      setBookings([]);
      return;
    }
    try {
      const raw = localStorage.getItem(bookingsKey(user.id));
      setBookings(raw ? JSON.parse(raw) : []);
    } catch {
      setBookings([]);
    }
  }, [user]);

  // Persistir reservas cuando cambien
  useEffect(() => {
    if (!user) return;
    localStorage.setItem(bookingsKey(user.id), JSON.stringify(bookings));
  }, [bookings, user]);

  // === Auth API ===
  const login = async (creds) => {
    const u = await signIn(creds);   // ahora espera a la API
    setUser(u);
    return u;
  };

  const register = async (data) => {
    const u = await signUp(data);    // ahora espera a la API
    setUser(u);
    return u;
  };

  const logout = () => {
    signOut();
    setUser(null);
    setBookings([]);
  };

  // === Bookings API (solo front, sigue igual) ===
  const addBooking = (
    tour,
    { qty = 1, date = new Date().toISOString().slice(0, 10) } = {}
  ) => {
    if (!user) throw new Error("Debe iniciar sesión.");
    const b = {
      id: crypto.randomUUID(),
      tourId: tour.id ?? tour.slug ?? String(Math.random()),
      tourName: tour.name,
      price: tour.price ?? 0,
      qty,
      date,
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [b, ...prev]);
    return b;
  };

  const removeBooking = (bookingId) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  };

  const clearBookings = () => setBookings([]);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        bookings,
        addBooking,
        removeBooking,
        clearBookings,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
  