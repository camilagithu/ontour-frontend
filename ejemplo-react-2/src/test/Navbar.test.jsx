// src/test/Navbar.test.jsx
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";

// Mock de useAuth para que no sea null
vi.mock("../context/AuthContext.jsx", () => ({
  useAuth: () => ({ user: null, logout: vi.fn() }),
}));

// Mock de useNavigate para evitar side-effects en los tests
vi.mock("react-router-dom", async (orig) => {
  const mod = await orig();
  return {
    ...mod,
    useNavigate: () => vi.fn(),
  };
});

describe("Navbar", () => {
  it("muestra la marca On Tour y el link Giras", () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByText(/On Tour/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Giras/i })).toBeInTheDocument();
  });
});
