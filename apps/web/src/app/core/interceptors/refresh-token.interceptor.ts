import {
  HttpErrorResponse,
  HttpInterceptorFn,
  HttpContextToken,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@documind-ai/core/services/auth.service';
import { RefreshResponse } from '@documind-ai/shared/models/auth.models';
import {
  catchError,
  finalize,
  Observable,
  shareReplay,
  switchMap,
  throwError,
  tap,
} from 'rxjs';

const authRetryContext = new HttpContextToken<boolean>(() => false);
const excludedAuthEndpoints = [
  '/auth/login',
  '/auth/register',
  '/auth/refresh',
  '/auth/logout',
];

let refreshRequest$: Observable<RefreshResponse> | null = null;

const isExcludedAuthRequest = (url: string): boolean => {
  const path = url.split('?')[0].replace(/\/+$/, '');
  return excludedAuthEndpoints.some((endpoint) => path.endsWith(endpoint));
};

const retryWithToken = (
  request: Parameters<HttpInterceptorFn>[0],
  token: string,
) =>
  request.clone({
    context: request.context.set(authRetryContext, true),
    setHeaders: {
      Authorization: `Bearer ${token}`,
    },
  });

export const refreshTokenInterceptor: HttpInterceptorFn = (request, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return next(request).pipe(
    catchError((error: unknown) => {
      if (
        !(error instanceof HttpErrorResponse) ||
        error.status !== 401 ||
        request.context.get(authRetryContext) ||
        isExcludedAuthRequest(request.url)
      ) {
        return throwError(() => error);
      }

      const currentToken = authService.authToken();
      const requestToken = request.headers
        .get('Authorization')
        ?.replace(/^Bearer\s+/i, '');

      if (currentToken && requestToken !== currentToken) {
        return next(retryWithToken(request, currentToken));
      }

      if (!refreshRequest$) {
        refreshRequest$ = authService.refresh().pipe(
          tap(({ token, user }) => {
            authService.authToken.set(token);
            authService.user.set(user);
          }),
          catchError((refreshError: unknown) => {
            authService.authToken.set(null);
            authService.user.set(null);
            void router.navigate(['/login']);
            return throwError(() => refreshError);
          }),
          finalize(() => {
            refreshRequest$ = null;
          }),
          shareReplay({ bufferSize: 1, refCount: false }),
        );
      }

      return refreshRequest$.pipe(
        switchMap(({ token }) => next(retryWithToken(request, token))),
      );
    }),
  );
};
