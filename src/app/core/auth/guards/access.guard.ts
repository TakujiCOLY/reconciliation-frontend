import { CanActivateFn, Router } from '@angular/router';

import { inject } from '@angular/core';
import { TokenService } from '../services/token.service';

export const accessGuard: CanActivateFn = (route) => {

    const router = inject(Router);
    const tokenService = inject(TokenService);

    if (!tokenService.getToken() || tokenService.isExpired()) {
        return router.createUrlTree(['/login']);
    }

    const roles = route.data['roles'] as string[];
    const permissions = route.data['permissions'] as string[];

    if (roles?.length && !tokenService.hasAnyRole(roles)) {
        return router.createUrlTree(['/forbidden']);
    }

    if (permissions?.length && !tokenService.hasAllPermissions(permissions)) {
        return router.createUrlTree(['/forbidden']);
    }

    return true;
};