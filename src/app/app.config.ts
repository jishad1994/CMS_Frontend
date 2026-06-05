import { ApplicationConfig, inject, provideAppInitializer, provideZoneChangeDetection } from "@angular/core";
import { provideRouter } from "@angular/router";
import { provideAnimations } from "@angular/platform-browser/animations";
import { routes } from "./app.routes";
import { provideHttpClient, withInterceptors } from "@angular/common/http";
import { credentialsInterceptor } from "./interceptors/credentials.interceptor";
import { authRefreshInterceptor } from "./interceptors/auth-refresh.interceptor";
import { AuthStateService } from "./services/auth-state.service";

export const appConfig: ApplicationConfig = {
    providers: [
        provideZoneChangeDetection({ eventCoalescing: true }),
        provideRouter(routes),
        provideHttpClient(withInterceptors([credentialsInterceptor, authRefreshInterceptor])),
        provideAnimations(),
        provideAppInitializer(() => {
            const authStateService = inject(AuthStateService);
            return authStateService.restoreSession();
        }),
    ],
};
