import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideToastr } from '@openng/ngx-toastr';
import { appRoutes } from './app.routes';
import { AuthService } from '@documind-ai/core/services/auth.service';
import { authInterceptor } from '@documind-ai/core/interceptors/auth.interceptor';
import { refreshTokenInterceptor } from '@documind-ai/core/interceptors/refresh-token.interceptor';
import { catchError, of, tap } from 'rxjs';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(appRoutes),
    provideHttpClient(
      withInterceptors([authInterceptor, refreshTokenInterceptor]),
    ),
    provideToastr({
      positionClass: 'toast-top-right',
      timeOut: 3000,
      closeButton: true,
      preventDuplicates: true,
    }),
    provideAppInitializer(() => {
      const authService = inject(AuthService);

      return authService.refresh().pipe(
        tap(({ token, user }) => {
          authService.authToken.set(token);
          authService.user.set(user);
        }),
        catchError(() => {
          authService.authToken.set(null);
          authService.user.set(null);
          return of(null);
        }),
      );
    }),
  ],
};
