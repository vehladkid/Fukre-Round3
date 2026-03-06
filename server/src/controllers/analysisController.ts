import type { Request, Response } from 'express';
import { infrastructureData } from './assetController.js';

export const getAnomalies = (req: Request, res: Response) => {
    // Return all assets where anomaly is true
    const anomalies = infrastructureData.filter(a => a.anomaly === true);
    res.json(anomalies);
};

// If needed for manual ingestion tests
export const ingestSensorData = (req: Request, res: Response) => {
    res.status(200).json({ message: 'Simulation engine handles ingestion automatically.' });
};
