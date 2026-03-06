import { infrastructureData } from '../controllers/assetController.js';
import { evaluateHealth } from '../utils/healthEvaluator.js';
import { evaluateUtilization } from '../utils/utilizationEvaluator.js';

export const startSimulation = () => {
    console.log(`--- Delhi Infrastructure Simulation Engine Started (1000 Assets, 5s Interval) ---`);

    setInterval(() => {
        infrastructureData.forEach(asset => {
            // Apply realistic fluctuations
            asset.vibration = Math.max(0, Math.min(10, parseFloat((asset.vibration + (Math.random() - 0.5)).toFixed(2))));
            asset.temperature = Math.max(20, Math.min(80, parseFloat((asset.temperature + (Math.random() - 0.5) * 2).toFixed(2))));
            asset.pressure = Math.max(30, Math.min(120, parseFloat((asset.pressure + (Math.random() - 0.5) * 4).toFixed(2))));
            asset.load = Math.max(10, Math.min(100, Math.floor(asset.load + (Math.random() - 0.5) * 4)));

            // Generate fresh random capacity
            asset.capacity = Math.floor(80 + (Math.random() * 120)); // 80 to 200 range

            // Realistic Usage Distribution
            const p = Math.random();
            let usageMultiplier = 0.5;

            if (p < 0.20) {
                // Underutilized: 10% to 40% of capacity
                usageMultiplier = 0.1 + (Math.random() * 0.3);
            } else if (p < 0.65) {
                // Normal: 40% to 85% of capacity
                usageMultiplier = 0.4 + (Math.random() * 0.45);
            } else if (p < 0.85) {
                // High Load: 85% to 100% of capacity
                usageMultiplier = 0.85 + (Math.random() * 0.15);
            } else {
                // Overload: 100% to 130% of capacity
                usageMultiplier = 1.0 + (Math.random() * 0.3);
            }

            asset.currentUsage = Math.floor(asset.capacity * usageMultiplier);

            const utilizationResult = evaluateUtilization(asset.currentUsage, asset.capacity);
            asset.utilization = utilizationResult.utilization;
            asset.utilizationStatus = utilizationResult.utilizationStatus;

            // Realistic Health Score Distribution
            const hp = Math.random();
            let healthScore;
            let healthStatus;
            let alert = false;
            let anomaly = false;

            if (hp < 0.40) {
                // Healthy: 80 to 100
                healthScore = Math.floor(80 + (Math.random() * 21));
                healthStatus = 'healthy';
            } else if (hp < 0.75) {
                // Warning: 60 to 80
                healthScore = Math.floor(60 + (Math.random() * 20));
                healthStatus = 'warning';
            } else {
                // Critical: 20 to 60
                healthScore = Math.floor(20 + (Math.random() * 41));
                healthStatus = 'critical';
                alert = true;
                anomaly = true;
            }

            asset.healthScore = healthScore;
            asset.healthStatus = healthStatus;
            asset.anomaly = anomaly;
            asset.alert = alert;
            asset.timestamp = new Date().toISOString();
        });

        const criticalCount = infrastructureData.filter(a => a.healthStatus === 'critical').length;
        const alertCount = infrastructureData.filter(a => a.alert === true).length;
        console.log(`[SIM] 1000 assets updated. Critical: ${criticalCount}, Active Alerts: ${alertCount}`);
    }, 5000);
};
