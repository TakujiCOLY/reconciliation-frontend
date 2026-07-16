import { inject, Injectable } from "@angular/core";
import { AuthService } from "./auth.service";
import { TokenService } from "./token.service";
import { SessionService } from "./session.service";
import { firstValueFrom, map, Observable, of, tap } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class AuthInitializerService {

    private auth = inject(AuthService);
    private token = inject(TokenService);
    private session = inject(SessionService);

    initialize(): Promise<void> {

        if (!this.token.getToken() || this.token.isExpired()) {
            return Promise.resolve();
        }

        return firstValueFrom(
            this.auth.loadCurrentUser().pipe(
                tap(user => this.session.setCurrentUser(user)),
                map(() => void 0)
            )
        );
    }
}