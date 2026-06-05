import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, catchError, filter, switchMap, take, throwError } from 'rxjs';

import { AuthApiService } from '../services/auth-api.service';
import { AuthStateService } from '../services/auth-state.service';
import { NotificationService } from '../services/notification.service';
import { getApiErrorMessage } from '../utils/api-error.util';
import { AuthPayload } from '../models/auth.model';

let isRefreshing = false;
const refreshSubject = new BehaviorSubject<AuthPayload | null>(null);

const shouldSkipRefresh = (url: string): boolean => {
  return (
    url.includes('/auth/login') ||
    url.includes('/auth/logout') ||
    url.includes('/auth/register') ||
    url.includes('/auth/refresh')
  );
};

export const authRefreshInterceptor: HttpInterceptorFn = (request, next) => {
  const authApiService = inject(AuthApiService);
  const authStateService = inject(AuthStateService);
  const notificationService = inject(NotificationService);
  const router = inject(Router);

  return next(request).pipe(
    catchError((error: unknown) => {
      if (!(error instanceof HttpErrorResponse)) {
        return throwError(() => error);
      }

      if (error.status !== 401 || shouldSkipRefresh(request.url)) {
        notificationService.error(getApiErrorMessage(error));
        return throwError(() => error);
      }

      if (isRefreshing) {
        return refreshSubject.pipe(
          filter((payload): payload is AuthPayload => payload !== null),
          take(1),
          switchMap(() => next(request))
        );
      }

      isRefreshing = true;
      refreshSubject.next(null);

      return authApiService.refresh().pipe(
        switchMap((response) => {
          isRefreshing = false;

          if (!response.data) {
            authStateService.setAuthUser(null);
            void router.navigate(['/login']);
            return throwError(() => error);
          }

          authStateService.setAuthUser(response.data.user);
          refreshSubject.next(response.data);

          return next(request);
        }),
        catchError((refreshError: unknown) => {
          isRefreshing = false;
          refreshSubject.next(null);
          authStateService.setAuthUser(null);

          void router.navigate(['/login']);

          if (refreshError instanceof HttpErrorResponse) {
            notificationService.error(getApiErrorMessage(refreshError));
          } else {
            notificationService.error('Session expired. Please login again.');
          }

          return throwError(() => refreshError);
        })
      );
    })
  );
};
