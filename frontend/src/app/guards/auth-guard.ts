import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Api } from '../services/api';

export const authGuard: CanActivateFn = (route, state) => {
  const apiService = inject(Api);
  const router = inject(Router);

  if (apiService.obtenerUsuarioActual()) {
    return true;
  }
  router.navigate(['/login']);
  return false;
};