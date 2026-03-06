import express from 'express';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// Mock database for simplicity in this demo
let readings: any[] = [];
let anomalies: any[] = [];

// Thresholds for health evaluation
const THRESHOLDS = {
    Vibration: { warning: 0.5, critical: 0.8 },
    Strain: { warning: 100, critical: 250 },
    Temperature: { warning: 45, critical: 60 }
};

router.post('/ingest', (req, res) => {
    const { sensorId, type, value, assetId } = req.body;

    const reading = {
        id: uuidv4(),
        sensorId,
        type,
        value,
        assetId,
        timestamp: new Date().toISOString()
    };

    readings.push(reading);

    // Simple Anomaly Detection Logic (Rule-based)
    const threshold = THRESHOLDS[type as keyof typeof THRESHOLDS];
    if (threshold) {
        if (value >= threshold.critical) {
            const anomaly = {
                id: uuidv4(),
                readingId: reading.id,
                assetId,
                type: 'Critical Threshold Breach',
                confidence: 1.0,
                resolved: false,
                timestamp: reading.timestamp
            };
            anomalies.push(anomaly);
            return res.status(201).json({ reading, anomaly, alert: true });
        } else if (value >= threshold.warning) {
            // Logic for warning...
        }
    }

    res.status(201).json({ reading, alert: false });
});

router.get('/anomalies', (req, res) => {
    res.json(anomalies);
});

export default router;
