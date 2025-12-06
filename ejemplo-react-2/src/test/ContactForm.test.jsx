import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import ContactForm from '../components/ContactForm.jsx'

vi.stubGlobal('alert', vi.fn())

describe('ContactForm', () => {
  it('muestra error al enviar vacío', () => {
    render(<ContactForm />)
    fireEvent.click(screen.getByRole('button', { name: /enviar/i }))
    expect(screen.getByText(/El nombre es obligatorio/i)).toBeInTheDocument()
  })
})
