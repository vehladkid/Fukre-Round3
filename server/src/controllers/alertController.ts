import type { Request, Response } from 'express';
import { infrastructureData } from './assetController.js';

export const getAlerts = (req: Request, res: Response) => {
    // Return all assets where alert is true
    const alerts = infrastructureData.filter(a => a.alert === true);
    res.json(alerts);
};
