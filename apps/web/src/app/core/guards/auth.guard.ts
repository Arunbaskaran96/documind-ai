import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '@documind-ai/core/services/auth.service';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.authToken() && authService.user()) {
    return true;
  }

  return router.createUrlTree(['/login']);
};
