import type { Request, Response } from 'express';
import { infrastructureData } from './assetController.js';

export const getAlerts = (req: Request, res: Response) => {
    const alerts: any[] = [];

    infrastructureData.forEach(asset => {
        // 1. Health Anomaly Alerts (Critical Health or Alert flag)
        if (asset.alert || asset.healthStatus === 'critical') {
            alerts.push({
                id: `ALERT-H-${asset.id}`,
                type: 'anomaly',
                assetId: asset.id,
                assetName: asset.name,
                message: asset.healthStatus === 'critical' ? 'Critical structural risk detected' : 'Sensor anomaly detected',
                healthStatus: asset.healthStatus,
                healthScore: asset.healthScore,
                timestamp: asset.timestamp,
                latitude: asset.latitude,
                longitude: asset.longitude,
                assetType: asset.type
            });
        }

        // 2. Capacity Overload Alerts
        if (asset.utilizationStatus === 'overload' || asset.utilization > 100) {
            alerts.push({
                id: `ALERT-C-${asset.id}`,
                type: 'capacity-overload',
                assetId: asset.id,
                assetName: asset.name,
                message: 'Infrastructure capacity exceeded',
                utilization: asset.utilization,
                timestamp: asset.timestamp,
                latitude: asset.latitude,
                longitude: asset.longitude,
                assetType: asset.type
            });
        }
    });

    // Sort by timestamp or severity (here by type priority)
    alerts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    res.json(alerts);
};
