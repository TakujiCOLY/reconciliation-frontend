import { HttpInterceptorFn } from "@angular/common/http";
import { AuthService } from "../services/auth.service";
import { inject } from "@angular/core";
import { StorageService } from "../services/storage.service";
import { catchError, switchMap, throwError } from "rxjs";

export const refreshTokenInterceptor: HttpInterceptorFn = (req, next) => {

    const auth = inject(AuthService);

    const storage = inject(StorageService);

    return next(req).pipe(
        catchError(error => {

            if (error.status !== 401) {
                return throwError(() => error);
            }

            return auth.refreshToken().pipe(
                switchMap(response => {
                    storage.setAccessToken(response.accessToken);
                    storage.setRefreshToken(response.refreshToken);

                    const retryRequest = req.clone({
                        setHeaders: {
                            Authorization: `Bearer ${response.accessToken}`
                        }
                    });

                    return next(retryRequest);
                })
            );
        })
    );
};