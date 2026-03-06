import { MapContainer, TileLayer, Marker, Popup, Circle, CircleMarker } from 'react-leaflet';
import L from 'leaflet';

// Fix for default marker icons in Leaflet with React
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
        case 'underutilized': return '#3b82f6'; // Blue
        case 'normal': return '#10b981';       // Green
        case 'high-load': return '#f59e0b';    // Yellow
        case 'overload': return '#ef4444';     // Red
        default: return '#94a3b8';
    }
};

const createCustomIcon = (status: string) => {
    const color = getStatusColor(status);
    return L.divIcon({
        className: 'custom-div-icon',
        html: `<div style="background-color: ${color}; width: 14px; height: 14px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px ${color}88;"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
    });
};

interface Asset {
    id: string;
    name: string;
    type: string;
    latitude: number;
    longitude: number;
    healthStatus: string;
    healthScore: number;
    vibration: number;
    temperature: number;
    pressure: number;
    capacity?: number;
    currentUsage?: number;
    utilization?: number;
    utilizationStatus?: string;
}

const DELHI_ZONES = [
    { name: 'Central Delhi', center: [28.6139, 77.2090] as [number, number], radius: 4000 },
    { name: 'North Delhi', center: [28.7241, 77.1525] as [number, number], radius: 6000 },
    { name: 'South Delhi', center: [28.5072, 77.1866] as [number, number], radius: 7000 },
    { name: 'East Delhi', center: [28.6382, 77.3004] as [number, number], radius: 6000 },
    { name: 'West Delhi', center: [28.6415, 77.0778] as [number, number], radius: 7000 },
];

const getZoneStatus = (utilization: number) => {
    if (utilization > 100) return 'overload';
    if (utilization > 85) return 'high congestion';
    return 'normal usage';
};

const getZoneColor = (status: string) => {
    switch (status) {
        case 'overload': return '#ef4444';     // Red
        case 'high congestion': return '#f59e0b'; // Yellow
        case 'normal usage': return '#10b981';    // Green
        default: return '#10b981';
    }
};

const getHealthColor = (score: number) => {
    if (score > 80) return "#10b981";
    if (score > 60) return "#f59e0b";
    return "#ef4444";
};

const AssetMap = ({ assets, mode = 'health', showZones = false }: { assets: Asset[], mode?: 'health' | 'utilization', showZones?: boolean }) => {
    const DELHI_CENTER: [number, number] = [28.6139, 77.2090];
    const DELHI_BOUNDS: [[number, number], [number, number]] = [
        [28.40, 76.80], // Southwest
        [28.90, 77.50]  // Northeast
    ];

    return (
        <div className="h-full w-full rounded-2xl overflow-hidden glass-card">
            <MapContainer
                center={DELHI_CENTER}
                zoom={11}
                maxBounds={DELHI_BOUNDS}
                style={{ height: '100%', width: '100%' }}
                zoomControl={false}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />

                {showZones && mode === 'utilization' && DELHI_ZONES.map(zone => {
                    const zoneAssets = assets.filter(asset => {
                        const dist = Math.sqrt(
                            Math.pow(asset.latitude - zone.center[0], 2) +
                            Math.pow(asset.longitude - zone.center[1], 2)
                        );
                        // Approximate degree to meter (1 degree ~ 111km)
                        return (dist * 111000) < zone.radius;
                    });

                    const zoneCapacity = zoneAssets.reduce((sum, a) => sum + (a.capacity || 0), 0);
                    const zoneUsage = zoneAssets.reduce((sum, a) => sum + (a.currentUsage || 0), 0);
                    const zoneUtilization = zoneCapacity > 0 ? (zoneUsage / zoneCapacity) * 100 : 0;
                    const status = getZoneStatus(zoneUtilization);
                    const color = getZoneColor(status);

                    return (
                        <Circle
                            key={zone.name}
                            center={zone.center}
                            radius={zone.radius}
                            pathOptions={{
                                fillColor: color,
                                fillOpacity: 0.15,
                                color: color,
                                weight: 2,
                                dashArray: '5, 10'
                            }}
                        >
                            <Popup>
                                <div className="p-3 min-w-[180px] bg-slate-900 text-white rounded-lg">
                                    <h4 className="font-bold text-xs uppercase tracking-wider mb-2 border-b border-white/10 pb-1">{zone.name}</h4>
                                    <div className="space-y-1.5">
                                        <div className="flex justify-between text-[10px]">
                                            <span className="text-white/50">Zone Capacity:</span>
                                            <span className="font-mono">{zoneCapacity.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between text-[10px]">
                                            <span className="text-white/50">Zone Usage:</span>
                                            <span className="font-mono">{zoneUsage.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between text-[10px]">
                                            <span className="text-white/50">Utilization:</span>
                                            <span className={`font-bold ${zoneUtilization > 100 ? 'text-rose-400' : 'text-emerald-400'}`}>
                                                {zoneUtilization.toFixed(1)}%
                                            </span>
                                        </div>
                                        <div className="mt-2 pt-2 border-t border-white/5 flex items-center gap-2 justify-center">
                                            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }}></span>
                                            <span className="text-[9px] font-black uppercase tracking-widest" style={{ color: color }}>{status}</span>
                                        </div>
                                    </div>
                                </div>
                            </Popup>
                        </Circle>
                    );
                })}
                {assets.map((asset) => (
                    <CircleMarker
                        key={asset.id}
                        center={[asset.latitude, asset.longitude]}
                        radius={6}
                        pathOptions={{
                            color: mode === 'health' ? getHealthColor(asset.healthScore) : getStatusColor(asset.utilizationStatus || 'normal'),
                            fillColor: mode === 'health' ? getHealthColor(asset.healthScore) : getStatusColor(asset.utilizationStatus || 'normal'),
                            fillOpacity: 0.8,
                            weight: 2,
                            stroke: true
                        }}
                    >
                        <Popup className="custom-popup">
                            <div className="p-4 min-w-[220px] bg-slate-900 text-white rounded-xl border border-white/10 shadow-2xl">
                                <h4 className="font-bold text-sm leading-tight border-b border-white/10 pb-2 mb-3 text-primary uppercase tracking-wider">{asset.name}</h4>
                                <div className="space-y-2 mb-4">
                                    <div className="flex justify-between items-center text-[10px]">
                                        <span className="text-white/50">Type:</span>
                                        <span className="font-bold uppercase">{asset.type.replace('_', ' ')}</span>
                                    </div>

                                    {mode === 'health' ? (
                                        <>
                                            <div className="flex justify-between items-center text-[10px]">
                                                <span className="text-white/50">Telemetry:</span>
                                                <span className="font-mono text-emerald-400">{asset.vibration} Hz | {asset.temperature}°C | {asset.pressure} PSI</span>
                                            </div>
                                            <div className="flex justify-between items-center text-[10px]">
                                                <span className="text-white/50">Health Score:</span>
                                                <span className={`font-bold ${asset.healthScore > 80 ? 'text-emerald-400' : asset.healthScore > 60 ? 'text-amber-400' : 'text-rose-400'}`}>
                                                    {asset.healthScore}%
                                                </span>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="flex justify-between items-center text-[10px]">
                                                <span className="text-white/50">Capacity:</span>
                                                <span className="font-mono text-sky-400">{asset.capacity?.toLocaleString()} units</span>
                                            </div>
                                            <div className="flex justify-between items-center text-[10px]">
                                                <span className="text-white/50">Usage:</span>
                                                <span className="font-mono text-sky-400">{asset.currentUsage?.toLocaleString()} units</span>
                                            </div>
                                            <div className="flex justify-between items-center text-[10px]">
                                                <span className="text-white/50">Utilization:</span>
                                                <span className={`font-bold ${(asset.utilization || 0) > 100 ? 'text-rose-400' : (asset.utilization || 0) > 85 ? 'text-amber-400' : 'text-emerald-400'}`}>
                                                    {asset.utilization?.toFixed(1)}%
                                                </span>
                                            </div>
                                        </>
                                    )}
                                </div>
                                <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                                    <div className="flex items-center gap-2 px-2 py-1 rounded bg-white/5 border border-white/10 w-full justify-center">
                                        <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: mode === 'health' ? getHealthColor(asset.healthScore) : getStatusColor(asset.utilizationStatus || 'normal') }}></span>
                                        <span className="text-[9px] font-black uppercase tracking-widest" style={{ color: mode === 'health' ? getHealthColor(asset.healthScore) : getStatusColor(asset.utilizationStatus || 'normal') }}>
                                            {mode === 'health' ? asset.healthStatus : asset.utilizationStatus}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Popup>
                    </CircleMarker>
                ))}
            </MapContainer>
        </div>
    );
};

export default AssetMap;
