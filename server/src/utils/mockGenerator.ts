import { v4 as uuidv4 } from 'uuid';
import type { HealthResult } from './healthEvaluator.js';
import { evaluateHealth } from './healthEvaluator.js';
import { evaluateUtilization } from './utilizationEvaluator.js';

const types = ['bridge', 'road_sensor', 'pipeline', 'tunnel', 'streetlight', 'power_station'];

export interface Asset extends HealthResult {
    id: string;
    name: string;
    type: string;
    latitude: number;
    longitude: number;
    vibration: number;
    temperature: number;
    pressure: number;
    load: number;
    capacity: number;
    currentUsage: number;
    utilization: number;
    utilizationStatus: 'underutilized' | 'normal' | 'high-load' | 'overload';
    timestamp: string;
}

export const generateDelhiInfrastructure = (count: number): Asset[] => {
    const assets: Asset[] = [];

    // Delhi Bounding Box
    const latMin = 28.40;
    const latMax = 28.90;
    const lngMin = 76.80;
    const lngMax = 77.50;

    const coordinates = new Set<string>();

    for (let i = 0; i < count; i++) {
        const typeIndex = Math.floor(Math.random() * types.length);
        const type = types[typeIndex] || 'road_sensor';
        const id = `INF-${1000 + i}`;
        const name = `${type.replace('_', ' ').toUpperCase()} - ${1000 + i}`;

        let lat: number, lng: number;
        let coordKey: string;

        do {
            lat = latMin + Math.random() * (latMax - latMin);
            lng = lngMin + Math.random() * (lngMax - lngMin);
            coordKey = `${lat.toFixed(6)}_${lng.toFixed(6)}`;
        } while (coordinates.has(coordKey));

        coordinates.add(coordKey);

        const vibration = Math.random() * 10;
        const temperature = 20 + Math.random() * 60;
        const pressure = 30 + Math.random() * 90;
        const load = 10 + Math.random() * 90;

        // Capacity and Usage logic
        const capacity = 80 + (Math.random() * 120); // 80 to 200 range

        // Realistic Usage Distribution
        const p = Math.random();
        let usageMultiplier = 0.5;

        if (p < 0.20) {
            usageMultiplier = 0.1 + (Math.random() * 0.3);
        } else if (p < 0.65) {
            usageMultiplier = 0.4 + (Math.random() * 0.45);
        } else if (p < 0.85) {
            usageMultiplier = 0.85 + (Math.random() * 0.15);
        } else {
            usageMultiplier = 1.0 + (Math.random() * 0.3);
        }

        const currentUsage = capacity * usageMultiplier;
        const utilizationResult = evaluateUtilization(currentUsage, capacity);
        const utilization = utilizationResult.utilization;
        const utilizationStatus = utilizationResult.utilizationStatus;

        // Realistic Health Score Distribution
        const hp = Math.random();
        let healthScore: number;
        let healthStatus: 'healthy' | 'warning' | 'critical';
        let alert = false;
        let anomaly = false;

        if (hp < 0.40) {
            healthScore = Math.floor(80 + (Math.random() * 21));
            healthStatus = 'healthy';
        } else if (hp < 0.75) {
            healthScore = Math.floor(60 + (Math.random() * 20));
            healthStatus = 'warning';
        } else {
            healthScore = Math.floor(20 + (Math.random() * 41));
            healthStatus = 'critical';
            alert = true;
            anomaly = true;
        }

        assets.push({
            id,
            name,
            type,
            latitude: lat,
            longitude: lng,
            vibration: Number(vibration.toFixed(2)),
            temperature: Number(temperature.toFixed(2)),
            pressure: Number(pressure.toFixed(2)),
            load: Math.floor(load),
            capacity: Math.floor(capacity),
            currentUsage: Math.floor(currentUsage),
            utilization: Number(utilization.toFixed(2)),
            utilizationStatus,
            healthScore,
            healthStatus,
            anomaly,
            alert,
            timestamp: new Date().toISOString()
        });
    }
    return assets;
};

export const infrastructureData = generateDelhiInfrastructure(1000);
