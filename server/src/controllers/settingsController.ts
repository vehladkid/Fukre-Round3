import type { Request, Response } from 'express';
import { currentThresholds, updateThresholds } from '../utils/config.js';
import type { Thresholds } from '../utils/config.js';

export const getSettings = (req: Request, res: Response) => {
    res.json(currentThresholds);
};

export const updateSettings = (req: Request, res: Response) => {
    const { temperature, vibration, pressure } = req.body;

    const updates: Partial<Thresholds> = {};
    if (temperature !== undefined) updates.temperature = Number(temperature);
    if (vibration !== undefined) updates.vibration = Number(vibration);
    if (pressure !== undefined) updates.pressure = Number(pressure);

    const newSettings = updateThresholds(updates);

    res.json({
        message: 'Settings updated successfully',
        thresholds: newSettings
    });
};
