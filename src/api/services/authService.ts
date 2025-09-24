import { apiClient, ApiResponse } from '../client';
import { LoginRequest, LoginResponse, User } from '../types';

export class AuthService {
    static async login(credentials: LoginRequest): Promise<ApiResponse<LoginResponse>> {
        return apiClient.post<LoginResponse>('/auth/login', credentials);
    }

    static async logout(): Promise<ApiResponse<void>> {
        const response = await apiClient.post<void>('/auth/logout');
        localStorage.removeItem('token');
        return response;
    }

    static async getCurrentUser(): Promise<ApiResponse<User>> {
        return apiClient.get<User>('/auth/me');
    }

    static async refreshToken(): Promise<ApiResponse<{ token: string }>> {
        return apiClient.post<{ token: string }>('/auth/refresh');
    }

    static isAuthenticated(): boolean {
        return !!localStorage.getItem('token');
    }

    static getToken(): string | null {
        return localStorage.getItem('token');
    }

    static setToken(token: string): void {
        localStorage.setItem('token', token);
    }

    static removeToken(): void {
        localStorage.removeItem('token');
    }
}