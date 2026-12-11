import { HttpErrorResponse } from '@angular/common/http';

const SAFE_SERVER_MESSAGES = new Set([
  'Ha ocurrido un error inesperado',
  'No se puede modificar o eliminar el abastecimiento porque el stock actual ya fue utilizado.',
]);

function serverMessage(error: HttpErrorResponse): string | null {
  const body: unknown = error.error;
  if (typeof body !== 'object' || body === null || !('message' in body)) return null;

  const message = body.message;
  return typeof message === 'string' && message.trim() ? message.trim() : null;
}

export function apiErrorMessage(error: unknown, fallback: string): string {
  if (!(error instanceof HttpErrorResponse)) return fallback;

  const message = serverMessage(error);
  switch (error.status) {
    case 0:
      return 'No se pudo conectar con el servidor. Verifica tu conexión e inténtalo de nuevo.';
    case 400:
      return message ?? 'Los datos enviados no son válidos.';
    case 401:
      return 'Tu sesión ya no está activa. Inicia sesión de nuevo.';
    case 403:
      return message ?? 'No tienes permiso para realizar esta acción.';
    case 404:
      return message ?? 'No se encontró el registro solicitado.';
    case 405:
      return message ?? 'Esta operación no está permitida.';
    case 409:
      return message ?? 'El registro tiene un estado o relaciones que impiden esta operación.';
    case 500:
      return message && SAFE_SERVER_MESSAGES.has(message)
        ? message
        : 'Ha ocurrido un error inesperado. Inténtalo de nuevo más tarde.';
    default:
      return fallback;
  }
}
