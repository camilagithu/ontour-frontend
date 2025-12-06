// src/services/auth.js

const API_BASE = "http://localhost:8080/api/v1";
const LS_SESSION = "ontour_session";

// === Sesión actual en localStorage ===
export function getCurrentUser() {
  try {
    const raw = localStorage.getItem(LS_SESSION);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function updateCurrentUser(newData) {
  localStorage.setItem(LS_SESSION, JSON.stringify(newData));
}

export function signOut() {
  localStorage.removeItem(LS_SESSION);
}

// === REGISTRO: guarda en la API (tabla users) ===
export async function signUp({ name, email, password }) {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Error al registrar");
  }

  const data = await res.json(); // { id, name, email }

  const sessionUser = {
    id: data.id,
    name: data.name,
    email: data.email,
  };

  updateCurrentUser(sessionUser);
  return sessionUser;
}

// === LOGIN: valida contra la API (tabla users) ===
export async function signIn({ email, password }) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Usuario o contraseña incorrectos");
  }

  const data = await res.json(); // { id, name, email }

  const sessionUser = {
    id: data.id,
    name: data.name,
    email: data.email,
  };

  updateCurrentUser(sessionUser);
  return sessionUser;
}
