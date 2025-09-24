import { apiClient, ApiResponse } from '../client';
import { DashboardStats, ChartData } from '../types';

export class DashboardService {
    static async getDashboardStats(): Promise<ApiResponse<DashboardStats>> {
        return apiClient.get<DashboardStats>('/dashboard/stats');
    }

    static async getChartData(period: 'week' | 'month' | 'year' = 'week'): Promise<ApiResponse<ChartData[]>> {
        return apiClient.get<ChartData[]>(`/dashboard/chart-data?period=${period}`);
    }

    static async getSystemHealth(): Promise<ApiResponse<{
        serverStatus: number;
        memoryUsage: number;
        responseTime: number;
    }>> {
        return apiClient.get('/dashboard/system-health');
    }
}