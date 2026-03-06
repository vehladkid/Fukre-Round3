export type UtilizationStatus = 'underutilized' | 'normal' | 'high-load' | 'overload';

export interface UtilizationResult {
    utilization: number;
    utilizationStatus: UtilizationStatus;
}

export const evaluateUtilization = (currentUsage: number, capacity: number): UtilizationResult => {
    const utilization = (currentUsage / capacity) * 100;

    let utilizationStatus: UtilizationStatus = 'normal';

    if (utilization < 40) {
        utilizationStatus = 'underutilized';
    } else if (utilization < 85) {
        utilizationStatus = 'normal';
    } else if (utilization <= 100) {
        utilizationStatus = 'high-load';
    } else {
        utilizationStatus = 'overload';
    }

    return {
        utilization: Number(utilization.toFixed(2)),
        utilizationStatus
    };
};
