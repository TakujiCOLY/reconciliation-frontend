import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { StorageService } from "./storage.service";
import { SessionService } from "./session.service";
import { LoginRequest } from "../models/login-request.model";
import { LoginResponse } from "../models/login-response.model";
import { User } from "../models/user.model";

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    constructor(
        private http: HttpClient,
        private storage: StorageService,
        private session: SessionService
    ) { }

    login(request: LoginRequest) {
        return this.http.post<LoginResponse>('/api/auth/login', request);
    }

    logout(): void {
        this.storage.clear();
        this.session.clear();
    }

    loadCurrentUser() {
        return this.http.get<User>('/api/auth/me');
    }

    refreshToken() {
        return this.http.post<LoginResponse>('/api/auth/refresh',
            { refreshToken: this.storage.getRefreshToken() }
        );
    }
}