import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from '../../src/App';

describe('integración completa de la aplicación (<App />)', () => {
  it('muestra el encabezado institucional y los cinco campos del formulario', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /Validador de Formularios con AFD/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Matemática Discreta I \| ESPOCH \| Grupo 10/i)).toBeInTheDocument();

    expect(screen.getByLabelText(/1\. Número entero positivo/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/2\. Cédula — formato de 10 dígitos/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/3\. Correo institucional/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/4\. Contraseña/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/5\. Confirmación de contraseña/i)).toBeInTheDocument();
  });

  it('actualiza en tiempo real estados, errores, tabla de recorrido y cambio de autómata', () => {
    render(<App />);

    const numInput = screen.getByLabelText(/1\. Número entero positivo/i);
    fireEvent.change(numInput, { target: { value: '20a6' } });
    expect(screen.getAllByText(/carácter #3 \('a'\)/i).length).toBeGreaterThanOrEqual(1);

    fireEvent.change(numInput, { target: { value: '2026' } });
    expect(screen.getAllByText(/Cadena aceptada/i).length).toBeGreaterThanOrEqual(1);

    // Cambiar al campo cédula y probar dígito verificador experimental
    const cedulaInput = screen.getByLabelText(/2\. Cédula — formato de 10 dígitos/i);
    fireEvent.focus(cedulaInput);
    fireEvent.change(cedulaInput, { target: { value: '1710034065' } });
    expect(screen.getByText(/Dígito verificador válido \(mód\. 10\)/i)).toBeInTheDocument();
    expect(
      screen.getAllByText(/Pendiente de aprobación docente/i).length,
    ).toBeGreaterThanOrEqual(1);

    fireEvent.click(screen.getByRole('button', { name: /Ver cálculo paso a paso/i }));
    expect(screen.getByText(/Suma S = 25/i)).toBeInTheDocument();

    // Correo institucional
    const emailInput = screen.getByLabelText(/3\. Correo institucional/i);
    fireEvent.focus(emailInput);
    fireEvent.change(emailInput, { target: { value: 'leo.concha@espoch.edu.ec' } });
    expect(
      screen.getByRole('heading', { name: /M3: Validador de Correo Institucional/i }),
    ).toBeInTheDocument();

    // Contraseña y confirmación
    const passInput = screen.getByLabelText(/4\. Contraseña/i);
    const confirmInput = screen.getByLabelText(/5\. Confirmación de contraseña/i);
    fireEvent.focus(passInput);
    fireEvent.change(passInput, { target: { value: 'Clave2026' } });
    expect(screen.getByText(/Confirmación vacía/i)).toBeInTheDocument();

    fireEvent.change(confirmInput, { target: { value: 'Clave2026' } });
    expect(screen.getByText(/Contraseñas coinciden/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Todos los campos cumplen con sus respectivos AFD/i),
    ).toBeInTheDocument();
  });

  it('permite cambiar vistas del producto M4 y limpiar el formulario', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('tab', { name: /M4: Contraseña/i }));
    expect(screen.getByRole('button', { name: /Producto M₄ \(36 estados\)/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Producto M₄ \(traza activa\)/i }));

    const numInput = screen.getByLabelText(/1\. Número entero positivo/i) as HTMLInputElement;
    fireEvent.change(numInput, { target: { value: '999' } });
    expect(numInput.value).toBe('999');

    fireEvent.click(screen.getByRole('button', { name: /Limpiar campos/i }));
    expect(numInput.value).toBe('');
  });
});
