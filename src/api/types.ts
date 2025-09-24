export interface User {
    id: string;
    name: string;
    email: string;
    status: 'active' | 'inactive';
    lastLogin: string;
    consultations: number;
    createdAt?: string;
    updatedAt?: string;
}

export interface Consultation {
    id: string;
    patientName: string;
    topic: string;
    status: 'pending' | 'completed' | 'in-progress';
    date: string;
    duration: string;
    description?: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface ChartData {
    name: string;
    consultations: number;
    users: number;
    date?: string;
}

export interface DashboardStats {
    totalUsers: number;
    todayConsultations: number;
    completedConsultations: number;
    satisfactionRate: number;
}

export interface CreateUserRequest {
    name: string;
    email: string;
    password: string;
}

export interface UpdateUserRequest {
    name?: string;
    email?: string;
    status?: 'active' | 'inactive';
}

export interface CreateConsultationRequest {
    patientName: string;
    topic: string;
    description?: string;
}

export interface UpdateConsultationRequest {
    status?: 'pending' | 'completed' | 'in-progress';
    duration?: string;
    description?: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    token: string;
    user: User;
}

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export interface QueryParams {
    page?: number;
    limit?: number;
    search?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}

export interface Device {
    id: string;
    name: string;
    type: 'smartphone' | 'tablet' | 'smartwatch' | 'smart_speaker' | 'tv' | 'computer';
    status: 'online' | 'offline' | 'disconnected';
    lastSeen: string;
    userId: string;
    batteryLevel?: number;
    location?: string;
    model?: string;
    osVersion?: string;
    appVersion?: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface DeviceControl {
    deviceId: string;
    action: 'lock' | 'unlock' | 'locate' | 'wipe' | 'restart' | 'notification';
    message?: string;
    timestamp: string;
    status: 'pending' | 'completed' | 'failed';
}

export interface CreateDeviceRequest {
    name: string;
    type: 'smartphone' | 'tablet' | 'smartwatch' | 'smart_speaker' | 'tv' | 'computer';
    userId: string;
    model?: string;
    osVersion?: string;
}

export interface UpdateDeviceRequest {
    name?: string;
    status?: 'online' | 'offline' | 'disconnected';
    batteryLevel?: number;
    location?: string;
    osVersion?: string;
    appVersion?: string;
}