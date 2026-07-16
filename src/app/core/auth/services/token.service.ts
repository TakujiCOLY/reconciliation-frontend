import { Injectable } from "@angular/core";
import { StorageService } from "./storage.service";
import { TokenPayload } from "../models/token-payload.model";
import { jwtDecode } from 'jwt-decode';

@Injectable({
    providedIn: 'root'
})
export class TokenService {

    constructor(private storage: StorageService) { }

    getToken(): string | null {
        return this.storage.getAccessToken();
    }

    decodeToken(): TokenPayload | null {
        const token = this.getToken();

        if (!token) {
            return null;
        }

        return jwtDecode<TokenPayload>(token);
    }

    getUsername(): string | null {
        return this.decodeToken()?.sub ?? null;
    }

    getUserId(): number | null {
        return this.decodeToken()?.userId ?? null;
    }

    getPermissions(): string[] {
        return this.decodeToken()?.permissions ?? [];
    }

    getRoles(): string[] | null {
        return this.decodeToken()?.roles ?? null;
    }

    hasRole(role: string): boolean {
        return this.getRoles()!.includes(role);
    }

    hasAnyRole(roles: string[]): boolean {
        return roles.every(
            role => this.hasRole(role)
        );
    }

    hasPermission(permission: string): boolean {
        return this.getPermissions().includes(permission);
    }

    hasAllPermissions(permissions: string[]): boolean {
        return permissions.every(
            permission => this.hasPermission(permission)
        );
    }

    isExpired(): boolean {
        const payload = this.decodeToken();

        if (!payload) {
            return true;
        }

        const currentTime = Math.floor(Date.now() / 1000);

        return payload.exp < currentTime;
    }
}