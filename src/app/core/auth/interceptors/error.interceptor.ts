import { HttpInterceptorFn } from "@angular/common/http";
import { inject } from "@angular/core";
import { Router } from "@angular/router";
import { catchError, throwError } from "rxjs";

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

    const router = inject(Router);

    return next(req).pipe(
        catchError(error => {
            switch (error.status) {
                case 401:
                    break;

                case 403:
                    router.navigate(['/forbidden']);
                    break;

                case 500:
                    console.error('Erreur serveur');
                    break;
            }

            return throwError(() => error);
        })
    );
};