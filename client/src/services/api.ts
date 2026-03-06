import axios from 'axios';

const API_BASE_URL = 'http://localhost:5001/api';

export const api = axios.create({
    baseURL: API_BASE_URL,
});

export interface Asset {
    id: string;
    name: string;
    type: string;
    latitude: number;
    longitude: number;
    vibration: number;
    temperature: number;
    pressure: number;
    load: number;
    healthScore: number;
    healthStatus: 'healthy' | 'warning' | 'critical';
    anomaly: boolean;
    alert: boolean;
    timestamp: string;
}

export type Alert = Asset;
export type Anomaly = Asset;

export interface HealthStatus {
    status: string;
    timestamp: string;
    version: string;
}

export interface ThresholdSettings {
    temperature: number;
    vibration: number;
    pressure: number;
}

export const fetchAssets = () => api.get<Asset[]>('/assets').then(res => res.data);
export const fetchHealth = () => api.get<HealthStatus>('/health').then(res => res.data);
export const fetchAnomalies = () => api.get<Anomaly[]>('/anomalies').then(res => res.data);
export const fetchAlerts = () => api.get<Alert[]>('/alerts').then(res => res.data);
export const fetchSettings = () => api.get<ThresholdSettings>('/settings').then(res => res.data);
export const updateSettings = (settings: ThresholdSettings) => api.post('/settings', settings).then(res => res.data);
