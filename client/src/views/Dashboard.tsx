import { useState } from 'react';
import { Activity, AlertCircle, Database, ShieldCheck, Zap, Gauge, ArrowUpCircle, ArrowDownCircle, Info } from 'lucide-react';
import { Area, AreaChart, ResponsiveContainer, Tooltip } from 'recharts';
import AssetMap from '../components/AssetMap';
import { useStore } from '../store/useStore';

const StatCard = ({ title, value, change, icon: Icon, trend }: any) => (
    <div className="glass-card p-6 rounded-2xl flex flex-col gap-2 transition-all hover:scale-[1.02] hover:bg-white/[0.05]">
        <div className="flex justify-between items-start">
            <div className="p-2 rounded-xl bg-white/5 text-primary">
                <Icon size={20} />
            </div>
            {change && (
                <span className={`text-xs font-bold ${trend === 'up' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {change}
                </span>
            )}
        </div>
        <div className="mt-2">
            <p className="text-sm text-muted-foreground font-medium">{title}</p>
            <h3 className="text-2xl font-bold tracking-tight">{value}</h3>
        </div>
    </div>
);

const sensorData = [
    { time: '10:00', value: 2.1 },
    { time: '10:05', value: 2.4 },
    { time: '10:10', value: 5.8 },
    { time: '10:15', value: 3.2 },
    { time: '10:20', value: 4.1 },
    { time: '10:25', value: 2.9 },
    { time: '10:30', value: 3.5 },
];

const Dashboard = () => {
    const { assets } = useStore();
    const [mapViewMode, setMapViewMode] = useState<'health' | 'utilization'>('health');
    const [showZones, setShowZones] = useState(false);

    const activeAnomalies = assets.filter(a => a.anomaly).length;
    const criticalAlerts = assets.filter(a => a.alert).length;

    const avgHealth = assets.length > 0
        ? (assets.reduce((sum, a) => sum + a.healthScore, 0) / assets.length).toFixed(1)
        : 0;

    const totalCapacity = assets.reduce((sum, a) => sum + (a.capacity || 0), 0);
    const avgUtilization = assets.length > 0
        ? (assets.reduce((sum, a) => sum + (a.utilization || 0), 0) / assets.length).toFixed(1)
        : 0;
    const overloadedAssets = assets.filter(a => a.utilizationStatus === 'overload').length;
    const underutilizedAssets = assets.filter(a => a.utilizationStatus === 'underutilized').length;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">System Overview</h2>
                    <p className="text-muted-foreground mt-1 text-sm">Real-time telemetry and structural health analysis.</p>
                </div>
                <div className="flex flex-col items-end gap-3">
                    <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                        <button
                            onClick={() => setMapViewMode('health')}
                            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${mapViewMode === 'health' ? 'bg-primary text-white shadow-lg' : 'text-white/40 hover:text-white/70'}`}
                        >
                            Structural Health
                        </button>
                        <button
                            onClick={() => setMapViewMode('utilization')}
                            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${mapViewMode === 'utilization' ? 'bg-primary text-white shadow-lg' : 'text-white/40 hover:text-white/70'}`}
                        >
                            Infrastructure Capacity
                        </button>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-widest">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        Live System Normal
                    </div>
                </div>
            </div>

            {/* Statistics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Assets" value={assets.length.toLocaleString()} change="+5%" icon={Database} trend="up" />
                <StatCard title="System Health" value={`${avgHealth}%`} change="+0.2%" icon={ShieldCheck} trend="up" />
                <StatCard title="Active Anomalies" value={activeAnomalies} change="-1" icon={Activity} trend="down" />
                <StatCard title="Critical Alerts" value={criticalAlerts} icon={AlertCircle} trend="up" />
            </div>

            {/* Capacity Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Capacity" value={totalCapacity.toLocaleString()} icon={Zap} trend="up" />
                <StatCard title="Avg Utilization" value={`${avgUtilization}%`} icon={Gauge} trend="up" />
                <StatCard title="Overloaded Assets" value={overloadedAssets} icon={ArrowUpCircle} trend="down" />
                <StatCard title="Underutilized Assets" value={underutilizedAssets} icon={ArrowDownCircle} trend="up" />
            </div>

            {/* Map and Chart Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 min-h-[500px] relative">
                    <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2 items-end">
                        <div className="glass-card px-3 py-2 rounded-lg border border-white/10 flex items-center gap-2">
                            <Info size={14} className="text-primary" />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-white">
                                Viewing: {mapViewMode === 'health' ? 'Asset Health' : 'Capacity Utilization'}
                            </span>
                        </div>
                        {mapViewMode === 'utilization' && (
                            <button
                                onClick={() => setShowZones(!showZones)}
                                className={`glass-card px-3 py-2 rounded-lg border transition-all text-[10px] font-bold uppercase tracking-wider ${showZones ? 'border-primary text-primary bg-primary/10' : 'border-white/10 text-white/50'}`}
                            >
                                {showZones ? 'Hide Zone Highlights' : 'Show Zone Highlights'}
                            </button>
                        )}
                    </div>
                    <AssetMap assets={assets} mode={mapViewMode} showZones={showZones} />
                </div>
                <div className="glass-card p-6 rounded-2xl flex flex-col">
                    <h3 className="text-lg font-bold mb-6">Recent Alerts</h3>
                    <div className="space-y-4 overflow-y-auto max-h-[320px] pr-2 custom-scrollbar">
                        {assets.filter(a => a.alert).length > 0 ? assets.filter(a => a.alert).slice(0, 50).map((asset) => (
                            <div key={asset.id} className="flex items-center gap-4 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer border border-transparent hover:border-white/10">
                                <div className={`w-2 h-10 rounded-full ${asset.healthStatus === 'critical' ? 'bg-rose-500' : 'bg-amber-500'}`}></div>
                                <div className="flex-1 overflow-hidden">
                                    <h4 className="text-sm font-bold truncate">{asset.name}</h4>
                                    <p className="text-[10px] text-muted-foreground uppercase">{asset.type} • {asset.healthStatus} • {new Date(asset.timestamp).toLocaleTimeString()}</p>
                                </div>
                            </div>
                        )) : (
                            <div className="text-center py-10 text-muted-foreground">
                                <p className="text-xs">No active alerts detected</p>
                            </div>
                        )}
                    </div>

                    <div className="mt-auto pt-6 border-t border-white/5">
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-4">Network Load</h4>
                        <div className="h-24 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={sensorData}>
                                    <defs>
                                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <Tooltip
                                        contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                        itemStyle={{ fontSize: '10px' }}
                                    />
                                    <Area type="monotone" dataKey="value" stroke="#3b82f6" fillOpacity={1} fill="url(#colorValue)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
