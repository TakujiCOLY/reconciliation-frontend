import { inject } from "@angular/core";
import { CanActivateFn } from "@angular/router";
import { TokenService } from "../services/token.service";
import { Router } from "express";

export const authGuard: CanActivateFn = () => {

    const token = inject(TokenService);

    const router = inject(Router);

    if (token.getToken() && !token.isExpired()) {
        return true;
    }

    return router.createUrlTree(['/login']);
};