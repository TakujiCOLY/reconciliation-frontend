import { inject } from "@angular/core";
import { CanActivateFn } from "@angular/router";
import { TokenService } from "../services/token.service";

export const permissionGuard: CanActivateFn = (route) => {

    const token = inject(TokenService);
    const userPermissions = token.getPermissions();
    const required = route.data['permissions'];

    return required.every(
        (permission: string) => userPermissions.includes(permission));
};