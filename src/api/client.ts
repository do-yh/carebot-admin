import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

export interface ApiResponse<T = any> {
    success: boolean;
    data: T;
    message?: string;
    error?: string;
}

class ApiClient {
    private client: AxiosInstance;

    constructor(baseURL: string = process.env.REACT_APP_API_URL || 'http://localhost:3001/api') {
        this.client = axios.create({
            baseURL,
            timeout: 10000,
            headers: {
                'Content-Type': 'application/json',
            },
        });

        this.setupInterceptors();
    }

    private setupInterceptors() {
        this.client.interceptors.request.use(
            (config) => {
                const token = localStorage.getItem('token');
                if (token) {
                    config.headers.Authorization = `Bearer ${token}`;
                }
                return config;
            },
            (error) => {
                return Promise.reject(error);
            }
        );

        this.client.interceptors.response.use(
            (response: AxiosResponse) => {
                return response;
            },
            (error) => {
                if (error.response?.status === 401) {
                    localStorage.removeItem('token');
                    window.location.href = '/login';
                }
                return Promise.reject(error);
            }
        );
    }

    async get<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
        try {
            const response = await this.client.get<ApiResponse<T>>(url, config);
            return response.data;
        } catch (error: any) {
            return this.handleError(error);
        }
    }

    async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
        try {
            const response = await this.client.post<ApiResponse<T>>(url, data, config);
            return response.data;
        } catch (error: any) {
            return this.handleError(error);
        }
    }

    async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
        try {
            const response = await this.client.put<ApiResponse<T>>(url, data, config);
            return response.data;
        } catch (error: any) {
            return this.handleError(error);
        }
    }

    async delete<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
        try {
            const response = await this.client.delete<ApiResponse<T>>(url, config);
            return response.data;
        } catch (error: any) {
            return this.handleError(error);
        }
    }

    private handleError(error: any): ApiResponse {
        if (error.response) {
            return {
                success: false,
                data: null,
                error: error.response.data?.message || '서버 오류가 발생했습니다.',
            };
        } else if (error.request) {
            return {
                success: false,
                data: null,
                error: '네트워크 연결을 확인해주세요.',
            };
        } else {
            return {
                success: false,
                data: null,
                error: '요청 처리 중 오류가 발생했습니다.',
            };
        }
    }
}

export const apiClient = new ApiClient();