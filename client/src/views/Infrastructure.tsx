import { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2, ArrowUpRight } from 'lucide-react';
import { useStore } from '../store/useStore';

const Infrastructure = () => {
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

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Infrastructure</h2>
                    <p className="text-muted-foreground mt-1">Operational view of {assets.length} urban assets.</p>
                </div>
                <button className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-xl font-bold transition-all hover:scale-105 active:scale-95 glow-primary">
                    <Plus size={20} />
                    Register New Asset
                </button>
            </div>

            <div className="flex gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <input
                        type="text"
                        placeholder="Search assets by name or type..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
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
                            <th className="px-6 py-4">Location</th>
                            <th className="px-6 py-4">Health Score</th>
                            <th className="px-6 py-4">Health Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {filteredAssets.slice(0, 50).map((asset) => (
                            <tr key={asset.id} className="hover:bg-white/[0.02] transition-colors group">
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-primary">
                                            <ArrowUpRight size={20} />
                                        </div>
                                        <span className="font-bold text-sm">{asset.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="text-xs text-muted-foreground">{asset.type}</span>
                                </td>
                                <td className="px-6 py-5">
                                    <p className="text-xs font-mono text-muted-foreground">
                                        {asset.latitude.toFixed(3)}, {asset.longitude.toFixed(3)}
                                    </p>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 h-1.5 w-24 bg-white/5 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full ${asset.healthScore > 80 ? 'bg-emerald-500' : asset.healthScore > 50 ? 'bg-amber-500' : 'bg-rose-500'}`}
                                                style={{ width: `${asset.healthScore}%` }}
                                            ></div>
                                        </div>
                                        <span className="text-xs font-bold">{asset.healthScore}%</span>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border shadow-sm ${asset.healthStatus === 'healthy'
                                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                        : asset.healthStatus === 'warning'
                                            ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                                            : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                                        }`}>
                                        {asset.healthStatus}
                                    </span>
                                </td>
                                <td className="px-6 py-5 text-right">
                                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-2 rounded-lg hover:bg-white/10 text-blue-400 transition-colors">
                                            <Edit2 size={16} />
                                        </button>
                                        <button className="p-2 rounded-lg hover:bg-rose-500/10 text-rose-400 transition-colors">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredAssets.length > 50 && (
                    <div className="p-4 text-center border-t border-white/5">
                        <p className="text-xs text-muted-foreground italic">Scroll to load more {filteredAssets.length - 50} assets...</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Infrastructure;
