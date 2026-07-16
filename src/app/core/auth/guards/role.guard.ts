import { inject } from "@angular/core";
import { CanActivateFn } from "@angular/router";
import { TokenService } from "../services/token.service";

export const roleGuard: CanActivateFn = (route) => {

        const token = inject(TokenService);
        const role = token.getRoles();
        const allowedRoles = route.data['roles'];

        return allowedRoles.includes(role);
    };