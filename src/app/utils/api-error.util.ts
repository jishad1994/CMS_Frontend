import { HttpErrorResponse } from '@angular/common/http';

interface ErrorResponseBody {
  message?: string;
  errors?: unknown;
}

const isErrorResponseBody = (value: unknown): value is ErrorResponseBody => {
  return typeof value === 'object' && value !== null;
};

export const getApiErrorMessage = (
  error: HttpErrorResponse,
  fallback = 'Something went wrong'
): string => {
  const payload: unknown = error.error;

  if (typeof payload === 'string' && payload.trim().length > 0) {
    return payload;
  }

  if (isErrorResponseBody(payload) && typeof payload.message === 'string') {
    return payload.message;
  }

  return fallback;
};
