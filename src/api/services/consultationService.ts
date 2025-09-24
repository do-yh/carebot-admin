import { apiClient, ApiResponse } from '../client';
import { Consultation, CreateConsultationRequest, UpdateConsultationRequest, PaginatedResponse, QueryParams } from '../types';

export class ConsultationService {
    static async getConsultations(params?: QueryParams): Promise<ApiResponse<PaginatedResponse<Consultation>>> {
        const queryString = params ? new URLSearchParams(params as any).toString() : '';
        return apiClient.get<PaginatedResponse<Consultation>>(`/consultations?${queryString}`);
    }

    static async getConsultationById(id: string): Promise<ApiResponse<Consultation>> {
        return apiClient.get<Consultation>(`/consultations/${id}`);
    }

    static async createConsultation(consultationData: CreateConsultationRequest): Promise<ApiResponse<Consultation>> {
        return apiClient.post<Consultation>('/consultations', consultationData);
    }

    static async updateConsultation(id: string, consultationData: UpdateConsultationRequest): Promise<ApiResponse<Consultation>> {
        return apiClient.put<Consultation>(`/consultations/${id}`, consultationData);
    }

    static async deleteConsultation(id: string): Promise<ApiResponse<void>> {
        return apiClient.delete<void>(`/consultations/${id}`);
    }

    static async getConsultationStats(): Promise<ApiResponse<{
        total: number;
        pending: number;
        completed: number;
        inProgress: number;
    }>> {
        return apiClient.get('/consultations/stats');
    }

    static async getRecentConsultations(limit: number = 5): Promise<ApiResponse<Consultation[]>> {
        return apiClient.get<Consultation[]>(`/consultations/recent?limit=${limit}`);
    }
}