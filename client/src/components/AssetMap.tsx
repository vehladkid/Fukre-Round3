import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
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
        case 'healthy': return '#10b981';
        case 'warning': return '#f59e0b';
        case 'critical': return '#ef4444';
        default: return '#3b82f6';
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
}

const AssetMap = ({ assets }: { assets: Asset[] }) => {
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
                {assets.map((asset) => (
                    <Marker
                        key={asset.id}
                        position={[asset.latitude, asset.longitude]}
                        icon={createCustomIcon(asset.healthStatus)}
                    >
                        <Popup className="custom-popup">
                            <div className="p-4 min-w-[200px] bg-slate-900 text-white rounded-xl border border-white/10 shadow-2xl">
                                <h4 className="font-bold text-sm leading-tight border-b border-white/10 pb-2 mb-3 text-primary uppercase tracking-wider">{asset.name}</h4>
                                <div className="space-y-2 mb-4">
                                    <div className="flex justify-between items-center text-[10px]">
                                        <span className="text-white/50">Type:</span>
                                        <span className="font-bold uppercase">{asset.type.replace('_', ' ')}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-[10px]">
                                        <span className="text-white/50">Telemetry:</span>
                                        <span className="font-mono text-emerald-400">{asset.vibration} Hz | {asset.temperature}°C | {asset.pressure} PSI</span>
                                    </div>
                                    <div className="flex justify-between items-center text-[10px]">
                                        <span className="text-white/50">Health Score:</span>
                                        <span className={`font-bold ${asset.healthScore > 80 ? 'text-emerald-400' : asset.healthScore > 50 ? 'text-amber-400' : 'text-rose-400'}`}>
                                            {asset.healthScore}%
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                                    <div className="flex items-center gap-2 px-2 py-1 rounded bg-white/5 border border-white/10 w-full justify-center">
                                        <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: getStatusColor(asset.healthStatus) }}></span>
                                        <span className="text-[9px] font-black uppercase tracking-widest" style={{ color: getStatusColor(asset.healthStatus) }}>{asset.healthStatus}</span>
                                    </div>
                                </div>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};

export default AssetMap;
