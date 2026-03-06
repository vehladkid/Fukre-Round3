import { currentThresholds } from './config.js';

export interface HealthResult {
    healthScore: number;
    healthStatus: 'healthy' | 'warning' | 'critical';
    anomaly: boolean;
    alert: boolean;
}

export const evaluateHealth = (
    vibration: number,
    temperature: number,
    pressure: number
): HealthResult => {
    const {
        vibration: vibrationThreshold,
        temperature: temperatureThreshold,
        pressure: pressureThreshold
    } = currentThresholds;

    // 1. Health Status Logic
    let healthStatus: 'healthy' | 'warning' | 'critical' = 'healthy';

    if (vibration > vibrationThreshold || temperature > temperatureThreshold || pressure > pressureThreshold) {
        healthStatus = 'critical';
    } else if ((vibration >= 3 && vibration <= vibrationThreshold) || (temperature >= 50 && temperature <= temperatureThreshold)) {
        healthStatus = 'warning';
    } else if (vibration < 3 && temperature < 50 && pressure < 80) {
        healthStatus = 'healthy';
    } else {
        healthStatus = 'warning';
    }

    // 2. Health Score Calculation
    let score = 100 - (vibration * 5) - (temperature * 0.3) - (pressure * 0.2);
    score = Math.max(0, Math.min(100, score));

    // 3. Anomaly Detection (Uses the same dynamic thresholds)
    // The user specifically asked for "anomalyThresholds"
    const anomaly = vibration > vibrationThreshold || pressure > pressureThreshold || temperature > temperatureThreshold;

    // 4. Alert Rules
    const alert = score < 40 || anomaly === true;

    return {
        healthScore: Math.floor(score),
        healthStatus,
        anomaly,
        alert
    };
};
