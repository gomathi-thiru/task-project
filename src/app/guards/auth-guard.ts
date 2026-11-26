import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = () => {

  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLogin()) {
    return true; // Logged in → Dashboard is accessible
  }

  return router.createUrlTree(['/login']); //not logged in redirect login page
};