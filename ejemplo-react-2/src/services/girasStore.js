// src/services/girasStore.js
const KEY = "ontour_giras";

function read() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; }
  catch { return []; }
}
function write(rows) {
  localStorage.setItem(KEY, JSON.stringify(rows));
}

export function listGiras() {
  return read();
}

export function createGira({ nombre, ciudad, precio }) {
  const rows = read();
  const id = crypto.randomUUID();
  rows.push({ id, nombre, ciudad, precio: Number(precio) || 0 });
  write(rows);
  return id;
}

export function updateGira(id, patch) {
  const rows = read();
  const i = rows.findIndex(r => r.id === id);
  if (i !== -1) {
    rows[i] = { ...rows[i], ...patch };
    write(rows);
  }
}

export function deleteGira(id) {
  write(read().filter(r => r.id !== id));
}
