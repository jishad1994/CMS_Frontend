import { Injectable, inject } from "@angular/core";
import { Router } from "@angular/router";
import { BehaviorSubject, Observable, catchError, firstValueFrom, map, of, tap } from "rxjs";

import { AuthApiService } from "./auth-api.service";
import { NotificationService } from "./notification.service";
import { AuthPayload, AuthUser, LoginRequest, RegisterRequest } from "../models/auth.model";

@Injectable({
    providedIn: "root",
})
export class AuthStateService {
    private readonly authApiService = inject(AuthApiService);
    private readonly router = inject(Router);
    private readonly notificationService = inject(NotificationService);

    private readonly userSubject = new BehaviorSubject<AuthUser | null>(null);
    readonly user$: Observable<AuthUser | null> = this.userSubject.asObservable();

    readonly isAuthenticated$: Observable<boolean> = this.user$.pipe(map((user) => user !== null));

    get currentUser(): AuthUser | null {
        return this.userSubject.value;
    }

    setAuthUser(user: AuthUser | null): void {
        this.userSubject.next(user);
    }

    register(payload: RegisterRequest): Observable<AuthPayload> {
        return this.authApiService.register(payload).pipe(
            map((response) => {
                if (!response.data) {
                    throw new Error(response.message ?? "Registration failed");
                }

                return response.data;
            }),
            tap((payloadData) => {
                this.setAuthUser(payloadData.user);
            }),
        );
    }

    login(payload: LoginRequest): Observable<AuthPayload> {
        return this.authApiService.login(payload).pipe(
            map((response) => {
                if (!response.data) {
                    throw new Error(response.message ?? "Login failed");
                }

                return response.data;
            }),
            tap((payloadData) => {
                this.setAuthUser(payloadData.user);
            }),
        );
    }

    refreshSession(): Observable<AuthPayload | null> {
        return this.authApiService.refresh().pipe(
            map((response) => response.data),
            tap((payloadData) => {
                this.setAuthUser(payloadData?.user ?? null);
            }),
            catchError(() => {
                this.setAuthUser(null);
                return of(null);
            }),
        );
    }

    async restoreSession(): Promise<void> {
        await firstValueFrom(this.refreshSession());
    }

    logout(): void {
        this.authApiService
            .logout()
            .pipe(
                tap(() => {
                    this.setAuthUser(null);
                    this.notificationService.info("Logged out successfully");
                    void this.router.navigate(["/login"]);
                }),
                catchError(() => {
                    // Still clear local state even if API call fails
                    this.setAuthUser(null);
                    void this.router.navigate(["/login"]);
                    return of(null);
                }),
            )
            .subscribe();
    }
}
