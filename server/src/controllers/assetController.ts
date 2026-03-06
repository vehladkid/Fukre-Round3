import type { Request, Response } from 'express';
import { infrastructureData as generatedAssets } from '../utils/mockGenerator.js';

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
    capacity: number;
    currentUsage: number;
    utilization: number;
    utilizationStatus: "underutilized" | "normal" | "high-load" | "overload";
    healthScore: number;
    healthStatus: "healthy" | "warning" | "critical";
    anomaly: boolean;
    alert: boolean;
    timestamp: string;
}

export const infrastructureData: Asset[] = generatedAssets as Asset[];

// For backward compatibility with existing code that might imports 'mockAssets'
export const mockAssets = infrastructureData;

export const getAssets = (req: Request, res: Response) => {
    res.json(infrastructureData);
};

export const getAssetById = (req: Request, res: Response) => {
    const asset = infrastructureData.find(a => a.id === req.params.id);
    if (asset) {
        res.json(asset);
    } else {
        res.status(404).json({ message: 'Asset not found' });
    }
};
