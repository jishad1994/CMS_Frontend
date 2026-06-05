import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Observable } from "rxjs";

import { ApiResponse } from "../models/api-response.model";
import { AuthPayload, LoginRequest, RegisterRequest } from "../models/auth.model";
import { API_ENDPOINTS } from "../constants/api.endpoints.constants";

@Injectable({
    providedIn: "root",
})
export class AuthApiService {
    private readonly http = inject(HttpClient);

    register(payload: RegisterRequest): Observable<ApiResponse<AuthPayload>> {
        return this.http.post<ApiResponse<AuthPayload>>(API_ENDPOINTS.AUTH.REGISTER, payload);
    }

    login(payload: LoginRequest): Observable<ApiResponse<AuthPayload>> {
        return this.http.post<ApiResponse<AuthPayload>>(API_ENDPOINTS.AUTH.LOGIN, payload);
    }
    logout(): Observable<ApiResponse<AuthPayload>> {
        return this.http.post<ApiResponse<AuthPayload>>(API_ENDPOINTS.AUTH.LOGOUT, {});
    }

    refresh(): Observable<ApiResponse<AuthPayload>> {
        return this.http.post<ApiResponse<AuthPayload>>(API_ENDPOINTS.AUTH.REFRESH, {});
    }
}
