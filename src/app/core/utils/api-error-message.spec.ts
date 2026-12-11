import { HttpErrorResponse } from '@angular/common/http';
import { apiErrorMessage } from './api-error-message';

describe('apiErrorMessage', () => {
  it('uses the safe message returned for a conflict', () => {
    const error = new HttpErrorResponse({
      status: 409,
      error: { message: 'No se puede desactivar al último administrador activo.' },
    });

    expect(apiErrorMessage(error, 'Fallback')).toBe(
      'No se puede desactivar al último administrador activo.',
    );
  });

  it('maps session failures to a user-facing message', () => {
    const error = new HttpErrorResponse({ status: 401 });

    expect(apiErrorMessage(error, 'Fallback')).toContain('Inicia sesión de nuevo');
  });

  it.each([
    [400, { message: 'Error de validación' }],
    [404, { message: 'No se encontró el registro.' }],
    [405, { message: 'Los detalles de venta registrados no se pueden eliminar.' }],
  ])('uses the backend message for HTTP %s', (status, body) => {
    const error = new HttpErrorResponse({ status, error: body });

    expect(apiErrorMessage(error, 'Fallback')).toBe(body.message);
  });

  it('does not expose unexpected server details', () => {
    const error = new HttpErrorResponse({
      status: 500,
      error: { message: 'SQLException: private database details' },
    });

    expect(apiErrorMessage(error, 'Fallback')).toBe(
      'Ha ocurrido un error inesperado. Inténtalo de nuevo más tarde.',
    );
  });

  it('preserves the known inventory rejection if the backend includes it', () => {
    const message = 'No se puede modificar o eliminar el abastecimiento porque el stock actual ya fue utilizado.';
    const error = new HttpErrorResponse({ status: 500, error: { message } });

    expect(apiErrorMessage(error, 'Fallback')).toBe(message);
  });
});
