// src/services/bookings.js

const LS_BOOKINGS = "ontour_bookings";

// Leer todas las reservas
function readBookings() {
  try {
    return JSON.parse(localStorage.getItem(LS_BOOKINGS)) || [];
  } catch {
    return [];
  }
}

// Guardar reservas
function writeBookings(bookings) {
  localStorage.setItem(LS_BOOKINGS, JSON.stringify(bookings));
}

// Agregar reserva (1 por usuario en este ejemplo)
export function addBooking(userId, bookingData) {
  const bookings = readBookings();

  // Si ya tiene una reserva previa, se reemplaza
  const existingIndex = bookings.findIndex(b => b.userId === userId);
  if (existingIndex >= 0) {
    bookings[existingIndex] = { userId, ...bookingData };
  } else {
    bookings.push({ userId, ...bookingData });
  }

  writeBookings(bookings);
}

// Obtener reserva por usuario
export function getBookingByUser(userId) {
  const bookings = readBookings();
  return bookings.find(b => b.userId === userId) || null;
}

// Eliminar reserva por usuario
export function removeBooking(userId) {
  const bookings = readBookings().filter(b => b.userId !== userId);
  writeBookings(bookings);
}
