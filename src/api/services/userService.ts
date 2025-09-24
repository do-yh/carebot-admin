import { apiClient, ApiResponse } from '../client';
import { User, CreateUserRequest, UpdateUserRequest, PaginatedResponse, QueryParams } from '../types';

export class UserService {
    static async getUsers(params?: QueryParams): Promise<ApiResponse<PaginatedResponse<User>>> {
        const queryString = params ? new URLSearchParams(params as any).toString() : '';
        return apiClient.get<PaginatedResponse<User>>(`/users?${queryString}`);
    }

    static async getUserById(id: string): Promise<ApiResponse<User>> {
        return apiClient.get<User>(`/users/${id}`);
    }

    static async createUser(userData: CreateUserRequest): Promise<ApiResponse<User>> {
        return apiClient.post<User>('/users', userData);
    }

    static async updateUser(id: string, userData: UpdateUserRequest): Promise<ApiResponse<User>> {
        return apiClient.put<User>(`/users/${id}`, userData);
    }

    static async deleteUser(id: string): Promise<ApiResponse<void>> {
        return apiClient.delete<void>(`/users/${id}`);
    }

    static async getUserStats(): Promise<ApiResponse<{ totalUsers: number; activeUsers: number; }>> {
        return apiClient.get<{ totalUsers: number; activeUsers: number; }>('/users/stats');
    }
}