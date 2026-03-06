import { infrastructureData } from '../controllers/assetController.js';
import { evaluateHealth } from '../utils/healthEvaluator.js';

export const startSimulation = () => {
    console.log(`--- Delhi Infrastructure Simulation Engine Started (1000 Assets, 5s Interval) ---`);

    setInterval(() => {
        infrastructureData.forEach(asset => {
            // Apply realistic fluctuations
            asset.vibration = Math.max(0, Math.min(10, parseFloat((asset.vibration + (Math.random() - 0.5)).toFixed(2))));
            asset.temperature = Math.max(20, Math.min(80, parseFloat((asset.temperature + (Math.random() - 0.5) * 2).toFixed(2))));
            asset.pressure = Math.max(30, Math.min(120, parseFloat((asset.pressure + (Math.random() - 0.5) * 4).toFixed(2))));
            asset.load = Math.max(10, Math.min(100, Math.floor(asset.load + (Math.random() - 0.5) * 4)));

            const health = evaluateHealth(asset.vibration, asset.temperature, asset.pressure);

            asset.healthScore = health.healthScore;
            asset.healthStatus = health.healthStatus;
            asset.anomaly = health.anomaly;
            asset.alert = health.alert;
            asset.timestamp = new Date().toISOString();
        });

        const criticalCount = infrastructureData.filter(a => a.healthStatus === 'critical').length;
        const alertCount = infrastructureData.filter(a => a.alert === true).length;
        console.log(`[SIM] 1000 assets updated. Critical: ${criticalCount}, Active Alerts: ${alertCount}`);
    }, 5000);
};
