import { useEffect } from 'react';
import { Clock, MapPin, Search, ArrowRight, Database, Zap, AlertTriangle } from 'lucide-react';
import { useStore } from '../store/useStore';

const Alerts = () => {
    const { alerts, fetchAllData } = useStore();

    useEffect(() => {
        if (alerts.length === 0) {
            fetchAllData();
        }
    }, [alerts.length, fetchAllData]);

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Active System Alerts</h2>
                <p className="text-muted-foreground mt-1">High-priority structural risks requiring immediate intervention.</p>
            </div>

            <div className="flex gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <input
                        type="text"
                        placeholder="Search active alerts..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-white"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {alerts.map((alert) => (
                    <div key={alert.id} className={`glass-card p-6 rounded-2xl border-l-4 ${alert.type === 'anomaly' ? 'border-rose-500' : 'border-amber-500'} hover:bg-white/[0.05] transition-all group`}>
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-2 rounded-lg ${alert.type === 'anomaly' ? 'bg-rose-500/10 text-rose-400' : 'bg-amber-500/10 text-amber-400'}`}>
                                {alert.type === 'anomaly' ? <AlertTriangle size={20} /> : <Zap size={20} />}
                            </div>
                            <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded border ${alert.type === 'anomaly' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}`}>
                                {alert.type === 'anomaly' ? 'Critical Risk' : 'Capacity Alert'}
                            </span>
                        </div>

                        <h3 className="text-lg font-bold mb-1 truncate">{alert.assetName}</h3>
                        <p className="text-xs text-muted-foreground mb-4 uppercase tracking-wider">{alert.assetType}</p>

                        <div className="space-y-3 mb-6">
                            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                                <p className="text-xs font-medium text-white/90">{alert.message}</p>
                                {alert.type === 'capacity-overload' ? (
                                    <p className="text-[10px] text-amber-400 mt-1 font-bold">Utilization: {alert.utilization?.toFixed(1)}%</p>
                                ) : (
                                    <p className="text-[10px] text-rose-400 mt-1 font-bold">Health Score: {alert.healthScore}%</p>
                                )}
                            </div>

                            <div className="flex items-center gap-4 text-[10px] text-muted-foreground">
                                <div className="flex items-center gap-1">
                                    <MapPin size={12} />
                                    {alert.latitude.toFixed(3)}, {alert.longitude.toFixed(3)}
                                </div>
                                <div className="flex items-center gap-1">
                                    <Clock size={12} />
                                    {new Date(alert.timestamp).toLocaleTimeString()}
                                </div>
                            </div>
                        </div>

                        <button className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-white/5 hover:bg-primary hover:text-primary-foreground transition-all text-xs font-bold uppercase tracking-widest">
                            Inspect Asset
                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                ))}

                {alerts.length === 0 && (
                    <div className="col-span-full py-20 text-center glass-card rounded-2xl">
                        <Database className="mx-auto mb-4 text-muted-foreground" size={40} />
                        <h4 className="text-lg font-bold">No High-Risk Alerts</h4>
                        <p className="text-sm text-muted-foreground mt-2">All 1000 infrastructure assets are operating within safety margins.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Alerts;
