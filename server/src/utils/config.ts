export interface Thresholds {
    temperature: number;
    vibration: number;
    pressure: number;
}

export let currentThresholds: Thresholds = {
    temperature: 65,
    vibration: 6,
    pressure: 95
};

export const updateThresholds = (newThresholds: Partial<Thresholds>) => {
    currentThresholds = { ...currentThresholds, ...newThresholds };
    console.log(`[CONFIG] Thresholds updated:`, currentThresholds);
    return currentThresholds;
};
