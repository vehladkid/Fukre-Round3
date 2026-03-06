import { useState, useEffect } from 'react';
import { Search, Zap } from 'lucide-react';
import { useStore } from '../store/useStore';
import UtilizationMap from '../components/UtilizationMap';

const Utilization = () => {
    const { assets, fetchAllData } = useStore();
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        if (assets.length === 0) {
            fetchAllData();
        }
    }, [assets.length, fetchAllData]);

    const filteredAssets = assets.filter(asset =>
        asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.id.includes(searchTerm)
    );

    const getRowClass = (status?: string) => {
        switch (status) {
            case 'underutilized': return 'bg-blue-500/5 hover:bg-blue-500/10 border-blue-500/10';
            case 'normal': return 'bg-emerald-500/5 hover:bg-emerald-500/10 border-emerald-500/10';
            case 'high-load': return 'bg-amber-500/5 hover:bg-amber-500/10 border-amber-500/10';
            case 'overload': return 'bg-rose-500/5 hover:bg-rose-500/10 border-rose-500/10';
            default: return 'hover:bg-white/[0.02] border-transparent';
        }
    };

    const getStatusBadgeClass = (status?: string) => {
        switch (status) {
            case 'underutilized': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
            case 'normal': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
            case 'high-load': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
            case 'overload': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
            default: return 'bg-white/5 text-white/50 border-white/10';
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Infrastructure Utilization</h2>
                <p className="text-muted-foreground mt-1 text-sm">Real-time capacity analysis and load distribution across assets.</p>
            </div>

            <div className="flex gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <input
                        type="text"
                        placeholder="Search assets..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-white"
                    />
                </div>
            </div>

            <div className="space-y-4">
                <h3 className="text-lg font-bold">Capacity Heatmap</h3>
                <UtilizationMap assets={filteredAssets} />
            </div>

            <div className="glass-card rounded-2xl overflow-hidden overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[900px]">
                    <thead>
                        <tr className="border-b border-white/5 bg-white/5 text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                            <th className="px-6 py-4">Asset Name</th>
                            <th className="px-6 py-4">Type</th>
                            <th className="px-6 py-4">Capacity</th>
                            <th className="px-6 py-4">Usage</th>
                            <th className="px-6 py-4">Utilization %</th>
                            <th className="px-6 py-4">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {filteredAssets.slice(0, 100).map((asset) => (
                            <tr key={asset.id} className={`transition-colors border-l-4 ${getRowClass(asset.utilizationStatus)}`}>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-primary">
                                            <Zap size={16} />
                                        </div>
                                        <span className="font-bold text-sm">{asset.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-xs text-muted-foreground uppercase">{asset.type.replace('_', ' ')}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-xs font-mono text-white/70">{asset.capacity?.toLocaleString()} units</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-xs font-mono text-white/70">{asset.currentUsage?.toLocaleString()} units</span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 h-1 w-20 bg-white/5 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full ${(asset.utilization || 0) > 100 ? 'bg-rose-500' : (asset.utilization || 0) > 85 ? 'bg-amber-500' : (asset.utilization || 0) > 40 ? 'bg-emerald-500' : 'bg-blue-500'}`}
                                                style={{ width: `${Math.min(100, asset.utilization || 0)}%` }}
                                            ></div>
                                        </div>
                                        <span className="text-xs font-bold">{(asset.utilization || 0).toFixed(1)}%</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md border shadow-sm ${getStatusBadgeClass(asset.utilizationStatus)}`}>
                                        {asset.utilizationStatus}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Utilization;
