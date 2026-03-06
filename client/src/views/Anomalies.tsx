import { useEffect } from 'react';
import { AlertCircle, Clock, Database, Search, MapPin } from 'lucide-react';
import { useStore } from '../store/useStore';

const Anomalies = () => {
    const { assets, fetchAllData } = useStore();

    useEffect(() => {
        if (assets.length === 0) {
            fetchAllData();
        }
    }, [assets.length, fetchAllData]);

    const anomalies = assets.filter(a => a.anomaly);

    // Helper to determine which metric triggered the anomaly
    const getTriggerMetric = (asset: any) => {
        if (asset.vibration > 6) return { name: 'Vibration', value: `${asset.vibration} Hz` };
        if (asset.pressure > 95) return { name: 'Pressure', value: `${asset.pressure} PSI` };
        if (asset.temperature > 70) return { name: 'Temperature', value: `${asset.temperature} °C` };
        return { name: 'Structural', value: `${asset.healthScore}%` };
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Detected Anomalies</h2>
                <p className="text-muted-foreground mt-1">Real-time monitoring of structural irregularities in Delhi (1000 Assets).</p>
            </div>

            <div className="flex gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <input
                        type="text"
                        placeholder="Search anomalies by asset name..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-white"
                    />
                </div>
            </div>

            <div className="glass-card rounded-2xl overflow-hidden overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[800px]">
                    <thead>
                        <tr className="border-b border-white/5 bg-white/5 text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                            <th className="px-6 py-4">Asset Name</th>
                            <th className="px-6 py-4">Type</th>
                            <th className="px-6 py-4">Metric Triggered</th>
                            <th className="px-6 py-4">Severity</th>
                            <th className="px-6 py-4">Coordinates</th>
                            <th className="px-6 py-4 text-right">Time</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {anomalies.slice(0, 50).map((asset) => {
                            const trigger = getTriggerMetric(asset);
                            return (
                                <tr key={asset.id} className="hover:bg-white/[0.02] transition-colors group">
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center text-rose-400">
                                                <AlertCircle size={16} />
                                            </div>
                                            <span className="font-bold text-sm tracking-tight">{asset.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className="text-xs text-muted-foreground uppercase tracking-wider">{asset.type}</span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-2">
                                            <Database size={14} className="text-primary" />
                                            <span className="text-xs font-bold text-white">{trigger.name}: {trigger.value}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border ${asset.healthStatus === 'critical'
                                                ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                                                : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                                            }`}>
                                            {asset.healthStatus === 'critical' ? 'High' : 'Medium'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <MapPin size={12} />
                                            <span className="text-[10px] font-mono">{asset.latitude.toFixed(4)}, {asset.longitude.toFixed(4)}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-right">
                                        <div className="flex items-center justify-end gap-2 text-muted-foreground">
                                            <Clock size={12} />
                                            <span className="text-[10px]">{new Date(asset.timestamp).toLocaleTimeString()}</span>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                        {anomalies.length === 0 && (
                            <tr>
                                <td colSpan={6} className="px-6 py-20 text-center text-muted-foreground">
                                    No structural anomalies detected in Delhi region.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
                {anomalies.length > 50 && (
                    <div className="p-4 text-center border-t border-white/5 bg-white/5">
                        <p className="text-xs text-muted-foreground italic">Displaying first 50 of {anomalies.length} active anomalies...</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Anomalies;
