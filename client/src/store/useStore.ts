import { create } from 'zustand';
import type { Asset, Alert, Anomaly, HealthStatus } from '../services/api';
import { fetchAssets, fetchAlerts, fetchAnomalies, fetchHealth } from '../services/api';

interface SystemState {
    assets: Asset[];
    alerts: Alert[];
    anomalies: Anomaly[];
    health: HealthStatus | null;
    loading: boolean;
    error: string | null;
    fetchAllData: () => Promise<void>;
}

export const useStore = create<SystemState>((set) => ({
    assets: [],
    alerts: [],
    anomalies: [],
    health: null,
    loading: false,
    error: null,

    fetchAllData: async () => {
        set({ loading: true, error: null });
        try {
            const [assets, alerts, anomalies, health] = await Promise.all([
                fetchAssets(),
                fetchAlerts(),
                fetchAnomalies(),
                fetchHealth(),
            ]);
            set({ assets, alerts, anomalies, health, loading: false });
        } catch (err) {
            set({ error: (err as Error).message, loading: false });
        }
    },
}));
