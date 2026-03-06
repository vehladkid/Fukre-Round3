import { useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

interface Asset {
    id: string;
    name: string;
    type: string;
    latitude: number;
    longitude: number;
    capacity: number;
    currentUsage: number;
    utilization: number;
    utilizationStatus: string;
}

const getUtilizationColor = (status: string) => {
    switch (status) {
        case 'underutilized': return '#3b82f6'; // Blue
        case 'normal': return '#10b981';       // Green
        case 'high-load': return '#f59e0b';    // Yellow
        case 'overload': return '#ef4444';      // Red
        default: return '#10b981';
    }
};

const UtilizationMap = ({ assets }: { assets: Asset[] }) => {
    const DELHI_CENTER: [number, number] = [28.6139, 77.2090];
    const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);

    return (
        <div className="h-[400px] w-full rounded-2xl overflow-hidden glass-card border border-white/10 shadow-2xl relative z-0">
            <MapContainer
                center={DELHI_CENTER}
                zoom={11}
                scrollWheelZoom={false}
                className="h-full w-full"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />

                {assets.map((asset) => (
                    <CircleMarker
                        key={asset.id}
                        center={[asset.latitude, asset.longitude]}
                        radius={6}
                        pathOptions={{
                            color: getUtilizationColor(asset.utilizationStatus),
                            fillColor: getUtilizationColor(asset.utilizationStatus),
                            fillOpacity: 0.8,
                            weight: 2,
                            stroke: true
                        }}
                        eventHandlers={{
                            click: () => {
                                setSelectedAsset({ ...asset });
                            }
                        }}
                    >
                        <Popup
                            className="custom-popup"
                            onClose={() => setSelectedAsset(null)}
                        >
                            {selectedAsset && selectedAsset.id === asset.id ? (
                                <div className="p-4 min-w-[200px] bg-slate-900 text-white rounded-xl border border-white/10">
                                    <h4 className="font-bold text-sm border-b border-white/10 pb-2 mb-3 text-sky-400 uppercase tracking-wider">{selectedAsset.name}</h4>
                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center text-[10px]">
                                            <span className="text-white/50">Type:</span>
                                            <span className="font-bold uppercase">{selectedAsset.type.replace('_', ' ')}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-[10px]">
                                            <span className="text-white/50">Capacity:</span>
                                            <span className="font-mono text-white/90">{selectedAsset.capacity?.toLocaleString()} units</span>
                                        </div>
                                        <div className="flex justify-between items-center text-[10px]">
                                            <span className="text-white/50">Current Usage:</span>
                                            <span className="font-mono text-white/90">{selectedAsset.currentUsage?.toLocaleString()} units</span>
                                        </div>
                                        <div className="flex justify-between items-center text-[10px]">
                                            <span className="text-white/50">Utilization:</span>
                                            <span className={`font-bold ${(selectedAsset.utilization || 0) > 100 ? 'text-rose-400' : (selectedAsset.utilization || 0) > 85 ? 'text-amber-400' : 'text-emerald-400'}`}>
                                                {selectedAsset.utilization?.toFixed(1)}%
                                            </span>
                                        </div>
                                        <div className="pt-2 mt-2 border-t border-white/10 text-center">
                                            <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded bg-white/5 border border-white/10`} style={{ color: getUtilizationColor(selectedAsset.utilizationStatus) }}>
                                                {selectedAsset.utilizationStatus}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ) : null}
                        </Popup>
                    </CircleMarker>
                ))}
            </MapContainer>
        </div>
    );
};

export default UtilizationMap;
