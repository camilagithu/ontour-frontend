import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Dashboard from "../pages/Dashboard.jsx";

// --- Mocks de dependencias pesadas / de IO ---
vi.mock("xlsx", () => ({
  default: {},
  utils: { json_to_sheet: vi.fn(() => ({})), book_new: vi.fn(() => ({})), book_append_sheet: vi.fn() },
  write: vi.fn(() => new Uint8Array()),
}));
vi.mock("file-saver", () => ({ saveAs: vi.fn() }));

// Mock del store para no tocar localStorage real
const listGirasMock = vi.fn();
const createGiraMock = vi.fn();
const updateGiraMock = vi.fn();
const deleteGiraMock = vi.fn();

vi.mock("../services/girasStore.js", () => ({
  listGiras: () => listGirasMock(),
  createGira: (...args) => createGiraMock(...args),
  updateGira: (...args) => updateGiraMock(...args),
  deleteGira: (...args) => deleteGiraMock(...args),
}));

beforeEach(() => {
  listGirasMock.mockReset();
  createGiraMock.mockReset();
  updateGiraMock.mockReset();
  deleteGiraMock.mockReset();
  // Arrancamos sin registros
  listGirasMock.mockReturnValue([]);
});

function renderDash() {
  return render(
    <MemoryRouter>
      <Dashboard />
    </MemoryRouter>
  );
}

describe("Dashboard (Mi Gira)", () => {
  it("renderiza los botones principales", () => {
    renderDash();
    expect(screen.getByRole("button", { name: /Nueva gira/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Exportar a Excel/i })).toBeInTheDocument();
  });

  it("abre el formulario al crear y permite guardar una nueva gira", async () => {
    const user = userEvent.setup();
    renderDash();

    // Abrir form
    await user.click(screen.getByRole("button", { name: /Nueva gira/i }));

    // Campos del formulario
    const inputNombre = screen.getByLabelText(/Nombre/i);
    const selectCiudad = screen.getByLabelText(/Ciudad/i);
    const inputPrecio = screen.getByLabelText(/Precio/i);

    // Completar
    await user.type(inputNombre, "City tour + museo");
    await user.selectOptions(selectCiudad, "Concepción"); // opción del select
    await user.clear(inputPrecio);
    await user.type(inputPrecio, "150000");

    // Guardar
    await user.click(screen.getByRole("button", { name: /Guardar/i }));

    // Debe llamar a createGira con los datos del form
    expect(createGiraMock).toHaveBeenCalledTimes(1);
    expect(createGiraMock).toHaveBeenCalledWith({
      nombre: "City tour + museo",
      ciudad: "Concepción",
      precio: 150000,
    });
  });
});
