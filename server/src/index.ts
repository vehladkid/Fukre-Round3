import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { getAssets, getAssetById } from './controllers/assetController.js';
import { getAlerts } from './controllers/alertController.js';
import { getAnomalies, ingestSensorData } from './controllers/analysisController.js';
import { getSettings, updateSettings } from './controllers/settingsController.js';
import { startSimulation } from './services/simulationService.js';

dotenv.config();

// Initialize real-time sensor simulation
startSimulation();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Routes
app.get('/api/health', (req, res) => {
    res.json({
        status: 'Operational',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

app.get('/api/assets', getAssets);
app.get('/api/assets/:id', getAssetById);
app.get('/api/alerts', getAlerts);
app.get('/api/anomalies', getAnomalies);
app.get('/api/settings', getSettings);
app.post('/api/settings', updateSettings);
app.post('/api/ingest', ingestSensorData);

// Basic legacy health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
