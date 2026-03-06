import { v4 as uuidv4 } from 'uuid';
import type { HealthResult } from './healthEvaluator.js';
import { evaluateHealth } from './healthEvaluator.js';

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

        const health = evaluateHealth(vibration, temperature, pressure);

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
            ...health,
            timestamp: new Date().toISOString()
        });
    }
    return assets;
};

export const infrastructureData = generateDelhiInfrastructure(1000);
